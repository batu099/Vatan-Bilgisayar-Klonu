import fs from 'node:fs'
import path from 'node:path'
import cors from 'cors'
import express from 'express'

const app = express()
const port = Number(process.env.API_PORT || 3001)
const dataDir = path.resolve('server-api/data')

app.use(cors())
app.use(express.json())

function readJson(fileName) {
  const fullPath = path.join(dataDir, fileName)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Veri dosyası bulunamadı: ${fileName}`)
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'))
}

function paginate(items, pageRaw, pageSizeRaw) {
  const page = Math.max(1, Number.parseInt(String(pageRaw || '1'), 10) || 1)
  const pageSize = Math.min(60, Math.max(1, Number.parseInt(String(pageSizeRaw || '12'), 10) || 12))
  const total = items.length
  const start = (page - 1) * pageSize
  return {
    data: items.slice(start, start + pageSize),
    total,
    page,
    pageSize
  }
}

function sortProducts(items, sortBy) {
  const list = [...items]
  switch (sortBy) {
    case 'price_asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price_desc':
      return list.sort((a, b) => b.price - a.price)
    case 'rating_desc':
      return list.sort((a, b) => b.rating - a.rating)
    case 'newest':
      return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    default:
      return list
  }
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  res.json({ data: { status: 'ok', timestamp: new Date().toISOString() } })
})

// 2. Ürün listesi (filtre + sıralama + sayfalama)
app.get('/api/products', (req, res) => {
  try {
    const products = readJson('products.json')
    const { category, brand, minPrice, maxPrice, inStock, campaign, sort, page, pageSize } = req.query

    let filtered = products
    if (category) filtered = filtered.filter((p) => p.categorySlug === String(category))
    if (brand) {
      const brandList = String(brand).split(',').map((s) => s.trim()).filter(Boolean)
      filtered = filtered.filter((p) => brandList.includes(p.brandSlug))
    }
    if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice))
    if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice))
    if (inStock === 'true') filtered = filtered.filter((p) => p.stock > 0)
    if (campaign === 'true') filtered = filtered.filter((p) => p.isCampaign)

    const sorted = sortProducts(filtered, String(sort || ''))
    res.json(paginate(sorted, req.query.page, req.query.pageSize))
  } catch (err) {
    res.status(500).json({ message: err instanceof Error ? err.message : 'Sunucu hatası' })
  }
})

// 3. Tekil ürün (id veya slug)
app.get('/api/products/:idOrSlug', (req, res) => {
  const products = readJson('products.json')
  const key = String(req.params.idOrSlug)
  const product = products.find((p) => p.id === key || p.slug === key)
  if (!product) return res.status(404).json({ message: 'Ürün bulunamadı' })
  return res.json({ data: product })
})

// 4. Benzer ürünler
app.get('/api/products/:id/related', (req, res) => {
  const products = readJson('products.json')
  const current = products.find((p) => p.id === req.params.id)
  if (!current) return res.status(404).json({ message: 'Ürün bulunamadı' })
  const related = products
    .filter((p) => p.id !== current.id && p.categorySlug === current.categorySlug)
    .slice(0, 6)
  return res.json({ data: related })
})

// 5. Öne çıkan ürünler
app.get('/api/products-featured', (_req, res) => {
  const products = readJson('products.json')
  res.json({ data: products.filter((p) => p.isFeatured).slice(0, 12) })
})

// 6. Arama (filtre + sıralama + sayfalama)
app.get('/api/search', (req, res) => {
  const products = readJson('products.json')
  const q = String(req.query.q || '').trim().toLowerCase()
  const matched = q
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brandSlug.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q)
      )
    : products
  const sorted = sortProducts(matched, String(req.query.sort || ''))
  res.json(paginate(sorted, req.query.page, req.query.pageSize))
})

// 7. Arama önerileri
app.get('/api/search/suggestions', (req, res) => {
  const products = readJson('products.json')
  const q = String(req.query.q || '').trim().toLowerCase()
  const suggestions = products
    .filter((p) => !q || p.title.toLowerCase().includes(q))
    .slice(0, 8)
    .map((p) => ({ query: p.title, categorySlug: p.categorySlug, productId: p.id }))
  res.json({ data: suggestions })
})

// 8. Kategoriler
app.get('/api/categories', (_req, res) => {
  res.json({ data: readJson('categories.json') })
})

// 9. Kategori detayı
app.get('/api/categories/:slug', (req, res) => {
  const categories = readJson('categories.json')
  const cat = categories.find((c) => c.slug === req.params.slug)
  if (!cat) return res.status(404).json({ message: 'Kategori bulunamadı' })
  return res.json({ data: cat })
})

// 10. Markalar
app.get('/api/brands', (_req, res) => {
  res.json({ data: readJson('brands.json') })
})

// 11. Marka detayı + ürünleri
app.get('/api/brands/:slug', (req, res) => {
  const brands = readJson('brands.json')
  const products = readJson('products.json')
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) return res.status(404).json({ message: 'Marka bulunamadı' })
  return res.json({
    data: {
      brand,
      products: products.filter((p) => p.brandSlug === brand.slug).slice(0, 24)
    }
  })
})

// 12. Kampanyalar
app.get('/api/campaigns', (_req, res) => {
  res.json({ data: readJson('campaigns.json') })
})

// 13. Bannerlar
app.get('/api/banners', (_req, res) => {
  const banners = readJson('banners.json')
  res.json({ data: [...banners].sort((a, b) => a.order - b.order) })
})

// 14. Fiyat aralığı özeti
app.get('/api/meta/price-range', (_req, res) => {
  const products = readJson('products.json')
  const prices = products.map((p) => p.price)
  res.json({
    data: {
      min: Math.min(...prices),
      max: Math.max(...prices),
      totalProducts: products.length
    }
  })
})

app.listen(port, () => {
  console.log(`Express katalog API çalışıyor: http://localhost:${port}/api`)
})
