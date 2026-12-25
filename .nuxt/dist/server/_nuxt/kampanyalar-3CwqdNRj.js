import { b as _sfc_main$1, _ as _sfc_main$2 } from "./ProductGrid-C1YI7Qgb.js";
import { defineComponent, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { u as useCatalogStore } from "./catalog-qNH8fvcg.js";
import { u as useAsyncData } from "./asyncData-CjMKh6Hx.js";
import { u as useSeoMeta } from "./v3-CE_5UHGJ.js";
import "./nuxt-link-mVHzFAsh.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "../server.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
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
import "./favorites-D_sdnamA.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/perfect-debounce/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "kampanyalar",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const catalog = useCatalogStore();
    [__temp, __restore] = withAsyncContext(async () => useAsyncData("campaigns-page", async () => {
      if (catalog.campaigns.length === 0) await catalog.fetchMeta();
      await catalog.fetchProducts({ campaign: true, page: 1, pageSize: 12 });
      return true;
    })), await __temp, __restore();
    useSeoMeta({ title: "Kampanyalar" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVBadge = _sfc_main$1;
      const _component_OrganismsProductGrid = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}><h1>Güncel Kampanyalar</h1><div class="vtn-campaign-grid"><!--[-->`);
      ssrRenderList(unref(catalog).campaigns, (cmp) => {
        _push(`<article class="vtn-campaign-card">`);
        _push(ssrRenderComponent(_component_AtomsVBadge, { tone: "red" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(cmp.badgeText)}`);
            } else {
              return [
                createTextVNode(toDisplayString(cmp.badgeText), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`<h3>${ssrInterpolate(cmp.title)}</h3><p>${ssrInterpolate(cmp.subtitle)}</p></article>`);
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_OrganismsProductGrid, {
        products: unref(catalog).products
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/kampanyalar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=kampanyalar-3CwqdNRj.js.map
