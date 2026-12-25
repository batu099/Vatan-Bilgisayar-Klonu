import { _ as _sfc_main$1 } from './ProductGrid-C1YI7Qgb.mjs';
import { _ as _sfc_main$2 } from './PaginationBar-C4vDhu0B.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { u as useRoute } from './server.mjs';
import { u as useProducts } from './useProducts-BsC3WdIX.mjs';
import { u as useAsyncData } from './asyncData-CjMKh6Hx.mjs';
import { u as useSeoMeta } from './v3-CE_5UHGJ.mjs';
import './nuxt-link-mVHzFAsh.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
import './VImage-Dqq33nCs.mjs';
import './VRating-jg26BAuy.mjs';
import './VPrice-Cs9boD1X.mjs';
import './useCart-DmcYX31V.mjs';
import './useToast-BXdiueCd.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';
import './favorites-D_sdnamA.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/destr/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/node-mock-http/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unstorage/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unstorage/drivers/fs.mjs';
import 'file:///C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ohash/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/scule/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/pathe/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unhead/dist/server.mjs';
import 'node:async_hooks';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/devalue/index.js';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unhead/dist/plugins.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unhead/dist/utils.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue-router/vue-router.node.mjs';
import './catalog-qNH8fvcg.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/perfect-debounce/dist/index.mjs';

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
    useSeoMeta({ title: `Arama: ${q.value || "T\xFCm \xDCr\xFCnler"}` });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_OrganismsProductGrid = _sfc_main$1;
      const _component_MoleculesPaginationBar = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}><h1>Arama Sonu\xE7lar\u0131: &quot;${ssrInterpolate(unref(q))}&quot;</h1>`);
      _push(ssrRenderComponent(_component_OrganismsProductGrid, {
        products: (_b = (_a = unref(data)) == null ? void 0 : _a.data) != null ? _b : [],
        loading: unref(pending)
      }, null, _parent));
      _push(ssrRenderComponent(_component_MoleculesPaginationBar, {
        page: unref(page),
        total: (_d = (_c = unref(data)) == null ? void 0 : _c.total) != null ? _d : 0,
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

export { _sfc_main as default };
//# sourceMappingURL=arama-C-fZFL2J.mjs.map
