import { _ as _sfc_main$1 } from "./EmptyState-Bsvc2XAg.js";
import { _ as _sfc_main$2 } from "./ProductGrid-C1YI7Qgb.js";
import { defineComponent, computed, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { u as useFavoritesStore } from "./favorites-D_sdnamA.js";
import { u as useCatalogStore } from "./catalog-qNH8fvcg.js";
import "./nuxt-link-mVHzFAsh.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "../server.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "./VImage-Dqq33nCs.js";
import "./VRating-jg26BAuy.js";
import "./VPrice-Cs9boD1X.js";
import "./useCart-DmcYX31V.js";
import "./useToast-BXdiueCd.js";
import "firebase/firestore";
import "firebase/auth";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "favorilerim",
  __ssrInlineRender: true,
  setup(__props) {
    const favorites = useFavoritesStore();
    const catalog = useCatalogStore();
    const favProducts = computed(
      () => catalog.products.filter((p) => favorites.productIds.includes(p.id))
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesEmptyState = _sfc_main$1;
      const _component_OrganismsProductGrid = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Favorilerim</h1>`);
      if (unref(favProducts).length === 0) {
        _push(ssrRenderComponent(_component_MoleculesEmptyState, {
          title: "Favori listeniz boş",
          description: "Beğendiğiniz ürünleri favorilere ekleyin."
        }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_OrganismsProductGrid, { products: unref(favProducts) }, null, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/hesabim/favorilerim.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=favorilerim-CQVyFM0G.js.map
