import fs from 'node:fs'
import path from 'node:path'

const dataDir = path.resolve('server-api/data')
fs.mkdirSync(dataDir, { recursive: true })

const categories = [
  { id: 'cat-1', slug: 'dizustu-bilgisayar', name: 'Dizüstü Bilgisayar', icon: 'laptop', productCount: 0 },
  { id: 'cat-2', slug: 'masaustu-pc', name: 'Masaüstü PC', icon: 'pc', productCount: 0 },
  { id: 'cat-3', slug: 'ekran-karti', name: 'Ekran Kartı', icon: 'gpu', productCount: 0 },
  { id: 'cat-4', slug: 'islemci', name: 'İşlemci', icon: 'cpu', productCount: 0 },
  { id: 'cat-5', slug: 'anakart', name: 'Anakart', icon: 'board', productCount: 0 },
  { id: 'cat-6', slug: 'monitor', name: 'Monitör', icon: 'monitor', productCount: 0 },
  { id: 'cat-7', slug: 'klavye-mouse', name: 'Klavye & Mouse', icon: 'mouse', productCount: 0 },
  { id: 'cat-8', slug: 'kulaklik', name: 'Oyuncu Kulaklığı', icon: 'headset', productCount: 0 },
  { id: 'cat-9', slug: 'depolama-ssd', name: 'SSD & Depolama', icon: 'ssd', productCount: 0 },
  { id: 'cat-10', slug: 'telefon-tablet', name: 'Telefon & Tablet', icon: 'phone', productCount: 0 },
  { id: 'cat-11', slug: 'ag-urunleri', name: 'Ağ Ürünleri', icon: 'router', productCount: 0 },
  { id: 'cat-12', slug: 'guc-kaynagi-kasa', name: 'Kasa & Güç Kaynağı', icon: 'case', productCount: 0 }
]

const brands = [
  { id: 'br-1', slug: 'asus', name: 'ASUS', logoUrl: '/images/brands/asus.svg', featured: true },
  { id: 'br-2', slug: 'msi', name: 'MSI', logoUrl: '/images/brands/msi.svg', featured: true },
  { id: 'br-3', slug: 'lenovo', name: 'Lenovo', logoUrl: '/images/brands/lenovo.svg', featured: true },
  { id: 'br-4', slug: 'hp', name: 'HP', logoUrl: '/images/brands/hp.svg', featured: true },
  { id: 'br-5', slug: 'apple', name: 'Apple', logoUrl: '/images/brands/apple.svg', featured: true },
  { id: 'br-6', slug: 'logitech', name: 'Logitech G', logoUrl: '/images/brands/logitech.svg', featured: true },
  { id: 'br-7', slug: 'samsung', name: 'Samsung', logoUrl: '/images/brands/samsung.svg', featured: true },
  { id: 'br-8', slug: 'gigabyte', name: 'Gigabyte', logoUrl: '/images/brands/gigabyte.svg', featured: true },
  { id: 'br-9', slug: 'corsair', name: 'Corsair', logoUrl: '/images/brands/corsair.svg', featured: false },
  { id: 'br-10', slug: 'kingston', name: 'Kingston', logoUrl: '/images/brands/kingston.svg', featured: false }
]

const products = Array.from({ length: 120 }, (_, i) => {
  const num = i + 1
  const cat = categories[i % categories.length]
  const brand = brands[i % brands.length]
  const basePrice = 1499 + ((i * 1370) % 98000)
  const hasDiscount = i % 3 === 0
  const discountPercent = hasDiscount ? 10 + (i % 25) : 0
  const oldPrice = hasDiscount ? Math.round(basePrice * (100 / (100 - discountPercent))) : undefined

  cat.productCount += 1

  return {
    id: `prd-${num}`,
    slug: `${brand.slug}-${cat.slug}-model-${num}`,
    sku: `VTN-${String(100000 + num)}`,
    title: `${brand.name} ${cat.name} Pro Seri ${num}`,
    brandSlug: brand.slug,
    categorySlug: cat.slug,
    price: basePrice,
    oldPrice,
    discountPercent: hasDiscount ? discountPercent : undefined,
    rating: Number((3.6 + ((i * 3) % 14) / 10).toFixed(1)),
    reviewCount: 4 + ((i * 7) % 340),
    stock: i % 15 === 0 ? 0 : 3 + (i % 45),
    images: [
      `/images/products/p-${(i % 12) + 1}-a.svg`,
      `/images/products/p-${(i % 12) + 1}-b.svg`
    ],
    specs: {
      Garanti: '24 Ay Resmi Distribütör',
      Kategori: cat.name,
      Marka: brand.name,
      StokDurumu: i % 15 === 0 ? 'Tükendi' : 'Stokta'
    },
    variants: [
      { id: `var-${num}-1`, label: 'Standart Paket', color: 'Siyah', priceDelta: 0, stock: 12 },
      { id: `var-${num}-2`, label: 'Plus Paket', color: 'Grafit', priceDelta: 1500, stock: 6 }
    ],
    isFeatured: i % 4 === 0,
    isCampaign: hasDiscount,
    createdAt: new Date(Date.now() - i * 86400000).toISOString()
  }
})

const campaigns = [
  {
    id: 'cmp-1',
    slug: 'hafta-sonu-donanim-gunleri',
    title: 'Hafta Sonu Donanım Günleri',
    subtitle: 'Seçili ekran kartı, SSD ve monitörlerde %25’e varan indirim',
    badgeText: 'FIRSAT',
    imageUrl: '/images/campaigns/cmp-1.svg',
    endsAt: '2026-12-31T23:59:59Z',
    categorySlug: 'ekran-karti'
  },
  {
    id: 'cmp-2',
    slug: 'ogrenci-dizustu-kampanyasi',
    title: 'Mühendislik & Öğrenci Dizüstü Fırsatları',
    subtitle: 'Hafif kasa, uzun pil ömrü ve peşin fiyatına taksit',
    badgeText: 'KAMPANYA',
    imageUrl: '/images/campaigns/cmp-2.svg',
    endsAt: '2026-12-31T23:59:59Z',
    categorySlug: 'dizustu-bilgisayar'
  },
  {
    id: 'cmp-3',
    slug: 'espor-cevre-birimleri',
    title: 'E-Spor Çevre Birimleri Haftası',
    subtitle: 'Düşük gecikmeli mouse, mekanik klavye ve kulaklıklar',
    badgeText: 'YENİ',
    imageUrl: '/images/campaigns/cmp-3.svg',
    endsAt: '2026-12-31T23:59:59Z',
    categorySlug: 'klavye-mouse'
  }
]

const banners = [
  {
    id: 'bnr-1',
    title: 'Yeni Nesil Sistemler Vatan’da',
    subtitle: 'Yüksek FPS ve sessiz soğutma odaklı hazır kasalar',
    ctaLabel: 'Ürünleri İncele',
    ctaHref: '/kategori/masaustu-pc',
    imageUrl: '/images/banners/banner-1.svg',
    order: 1
  },
  {
    id: 'bnr-2',
    title: 'Profesyonel Monitör Seçkisi',
    subtitle: 'Yüksek tazeleme hızı ve renk doğruluğu bir arada',
    ctaLabel: 'Monitörlere Git',
    ctaHref: '/kategori/monitor',
    imageUrl: '/images/banners/banner-2.svg',
    order: 2
  },
  {
    id: 'bnr-3',
    title: 'Hızlı Depolama Yükseltmesi',
    subtitle: 'NVMe SSD modellerinde stokta hemen teslim',
    ctaLabel: 'SSD’leri Gör',
    ctaHref: '/kategori/depolama-ssd',
    imageUrl: '/images/banners/banner-3.svg',
    order: 3
  }
]

fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2))
fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2))
fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify(brands, null, 2))
fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2))
fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2))

console.log(`Üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka.`)
