import { _ as _sfc_main$1 } from "./ProductGrid-C1YI7Qgb.js";
import { _ as _sfc_main$2 } from "./PaginationBar-C4vDhu0B.js";
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { u as useRoute } from "../server.mjs";
import { u as useProducts } from "./useProducts-BsC3WdIX.js";
import { u as useAsyncData } from "./asyncData-CjMKh6Hx.js";
import { u as useSeoMeta } from "./v3-CE_5UHGJ.js";
import "./nuxt-link-mVHzFAsh.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "./VImage-Dqq33nCs.js";
import "./VRating-jg26BAuy.js";
import "./VPrice-Cs9boD1X.js";
import "./useCart-DmcYX31V.js";
import "./useToast-BXdiueCd.js";
import "firebase/firestore";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import "firebase/auth";
import "./favorites-D_sdnamA.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "./catalog-qNH8fvcg.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/perfect-debounce/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "arama",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const productsApi = useProducts();
    const q = computed(() => String(route.query.q || ""));
    const page = ref(1);
    const { data, pending } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      "search-results",
      () => productsApi.searchProducts(q.value, page.value, 12),
      { watch: [q, page] }
    )), __temp = await __temp, __restore(), __temp);
    useSeoMeta({ title: `Arama: ${q.value || "Tüm Ürünler"}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_OrganismsProductGrid = _sfc_main$1;
      const _component_MoleculesPaginationBar = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}><h1>Arama Sonuçları: &quot;${ssrInterpolate(unref(q))}&quot;</h1>`);
      _push(ssrRenderComponent(_component_OrganismsProductGrid, {
        products: unref(data)?.data ?? [],
        loading: unref(pending)
      }, null, _parent));
      _push(ssrRenderComponent(_component_MoleculesPaginationBar, {
        page: unref(page),
        total: unref(data)?.total ?? 0,
        "page-size": 12,
        onChange: (p) => page.value = p
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/arama.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=arama-C-fZFL2J.js.map
