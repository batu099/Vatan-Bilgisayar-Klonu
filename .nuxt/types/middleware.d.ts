import type { NavigationGuard } from 'vue-router'
export type MiddlewareKey = "auth" | "cart-not-empty" | "guest"
declare module 'nuxt/app' {
  interface PageMeta {
    middleware?: MiddlewareKey | NavigationGuard | Array<MiddlewareKey | NavigationGuard>
  }
}