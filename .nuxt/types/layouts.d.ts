import type { ComputedRef, MaybeRef } from 'vue'

type ComponentProps<T> = T extends new(...args: any) => { $props: infer P } ? NonNullable<P>
  : T extends (props: infer P, ...args: any) => any ? P
  : {}

declare module 'nuxt/app' {
  interface NuxtLayouts {
    account: ComponentProps<typeof import("C:/Users/batu/Desktop/vatan-bilgisayar-clone/layouts/account.vue").default>,
    auth: ComponentProps<typeof import("C:/Users/batu/Desktop/vatan-bilgisayar-clone/layouts/auth.vue").default>,
    checkout: ComponentProps<typeof import("C:/Users/batu/Desktop/vatan-bilgisayar-clone/layouts/checkout.vue").default>,
    default: ComponentProps<typeof import("C:/Users/batu/Desktop/vatan-bilgisayar-clone/layouts/default.vue").default>,
}
  export type LayoutKey = keyof NuxtLayouts extends never ? string : keyof NuxtLayouts
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}