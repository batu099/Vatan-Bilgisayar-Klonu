import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { u as useRoute } from './server.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "siparis-onay",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const orderId = computed(() => String(route.query.orderId || "ORD-DEMO"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-checkout-box" }, _attrs))}><h1>Sipari\u015Finiz Al\u0131nd\u0131</h1><p>Sipari\u015F Numaras\u0131: <strong>${ssrInterpolate(unref(orderId))}</strong></p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/hesabim/siparisler",
        class: "v-btn v-btn--primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Sipari\u015Flerime Git`);
          } else {
            return [
              createTextVNode("Sipari\u015Flerime Git")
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

export { _sfc_main as default };
//# sourceMappingURL=siparis-onay-B-5PEeJ2.mjs.map
