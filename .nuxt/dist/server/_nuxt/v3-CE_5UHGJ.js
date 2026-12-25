import { hasInjectionContext, inject } from "vue";
import { useSeoMeta as useSeoMeta$1, headSymbol } from "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
import { t as tryUseNuxtApp } from "../server.mjs";
function injectHead(nuxtApp) {
  const nuxt = nuxtApp || tryUseNuxtApp();
  return nuxt?.ssrContext?.head || nuxt?.runWithContext(() => {
    if (hasInjectionContext()) {
      return inject(headSymbol);
    }
  });
}
function useSeoMeta(input, options = {}) {
  const head = injectHead(options.nuxt);
  if (head) {
    return useSeoMeta$1(input, { head, ...options });
  }
}
export {
  useSeoMeta as u
};
//# sourceMappingURL=v3-CE_5UHGJ.js.map
