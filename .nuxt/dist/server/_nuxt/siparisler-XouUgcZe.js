import { _ as _sfc_main$1 } from "./EmptyState-Bsvc2XAg.js";
import { _ as _sfc_main$2 } from "./VPrice-Cs9boD1X.js";
import { defineComponent, ref, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import "firebase/firestore";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { u as useAuth } from "./useAuth-C-4IBHe_.js";
import "./useToast-BXdiueCd.js";
import "../server.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "firebase/auth";
import "./favorites-D_sdnamA.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "siparisler",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    const orders = ref([]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesEmptyState = _sfc_main$1;
      const _component_AtomsVPrice = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Siparişlerim</h1>`);
      if (unref(orders).length === 0) {
        _push(ssrRenderComponent(_component_MoleculesEmptyState, {
          title: "Henüz sipariş yok",
          description: "Tamamlanan siparişleriniz burada görünür."
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(unref(orders), (o) => {
        _push(`<article class="vtn-order-card"><strong>${ssrInterpolate(o.id)}</strong> — <span>${ssrInterpolate(o.status)}</span> — `);
        _push(ssrRenderComponent(_component_AtomsVPrice, {
          amount: o.total
        }, null, _parent));
        _push(`</article>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/hesabim/siparisler.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=siparisler-XouUgcZe.js.map
