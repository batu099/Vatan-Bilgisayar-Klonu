import { _ as __nuxt_component_0 } from "./nuxt-link-mVHzFAsh.js";
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { u as useRoute } from "../server.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "siparis-onay",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const orderId = computed(() => String(route.query.orderId || "ORD-DEMO"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-checkout-box" }, _attrs))}><h1>Siparişiniz Alındı</h1><p>Sipariş Numarası: <strong>${ssrInterpolate(unref(orderId))}</strong></p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/hesabim/siparisler",
        class: "v-btn v-btn--primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Siparişlerime Git`);
          } else {
            return [
              createTextVNode("Siparişlerime Git")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/siparis-onay.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=siparis-onay-B-5PEeJ2.js.map
