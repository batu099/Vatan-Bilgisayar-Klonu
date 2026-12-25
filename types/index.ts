export interface ApiResponse<T> {
  data: T
  total?: number
  page?: number
  pageSize?: number
  message?: string
}

export interface Category {
  id: string
  slug: string
  name: string
  parentSlug?: string
  icon?: string
  productCount: number
}

export interface Brand {
  id: string
  slug: string
  name: string
  logoUrl: string
  featured: boolean
}

export interface ProductVariant {
  id: string
  label: string
  color?: string
  priceDelta: number
  stock: number
}

export interface Product {
  id: string
  slug: string
  sku: string
  title: string
  brandSlug: string
  categorySlug: string
  price: number
  oldPrice?: number
  discountPercent?: number
  rating: number
  reviewCount: number
  stock: number
  images: string[]
  specs: Record<string, string>
  variants: ProductVariant[]
  isFeatured?: boolean
  isCampaign?: boolean
  createdAt: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  badgeText: string
  imageUrl: string
  endsAt: string
  categorySlug?: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
  imageUrl: string
  order: number
}

export interface CartItem {
  productId: string
  variantId?: string
  title: string
  image: string
  unitPrice: number
  quantity: number
  brandSlug: string
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  neighborhood: string
  streetLine: string
  postalCode?: string
  isDefault: boolean
}

export interface OrderItem {
  productId: string
  title: string
  image: string
  quantity: number
  unitPrice: number
}

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim_edildi' | 'iptal'

export interface Order {
  id: string
  userId: string
  createdAt: string
  status: OrderStatus
  items: OrderItem[]
  shippingAddress: Address
  shippingMethod: 'standart' | 'hizli' | 'magaza_teslim'
  paymentMasked: string
  subtotal: number
  shippingFee: number
  total: number
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  createdAt: string
}

export interface SearchSuggestion {
  query: string
  categorySlug?: string
  productId?: string
}
