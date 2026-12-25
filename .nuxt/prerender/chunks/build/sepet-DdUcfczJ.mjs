import { _ as _sfc_main$1 } from './EmptyState-Bsvc2XAg.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { _ as _sfc_main$2 } from './CartItemRow-BBJ0lBUI.mjs';
import { _ as _sfc_main$3 } from './VPrice-Cs9boD1X.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, createVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { u as useCart } from './useCart-DmcYX31V.mjs';
import { u as useSeoMeta } from './v3-CE_5UHGJ.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
import './server.mjs';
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
import './VImage-Dqq33nCs.mjs';
import './useToast-BXdiueCd.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "sepet",
  __ssrInlineRender: true,
  setup(__props) {
    const cart = useCart();
    useSeoMeta({ title: "Sepetim" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesEmptyState = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_MoleculesCartItemRow = _sfc_main$2;
      const _component_AtomsVPrice = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}><h1>Sepetim</h1>`);
      if (unref(cart).items.value.length === 0) {
        _push(ssrRenderComponent(_component_MoleculesEmptyState, {
          title: "Sepetiniz bo\u015F",
          description: "Al\u0131\u015Fveri\u015Fe devam etmek i\xE7in kategorilere g\xF6z at\u0131n."
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: "/",
                class: "v-btn v-btn--primary"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Al\u0131\u015Fveri\u015Fe Ba\u015Fla`);
                  } else {
                    return [
                      createTextVNode("Al\u0131\u015Fveri\u015Fe Ba\u015Fla")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_NuxtLink, {
                  to: "/",
                  class: "v-btn v-btn--primary"
                }, {
                  default: withCtx(() => [
                    createTextVNode("Al\u0131\u015Fveri\u015Fe Ba\u015Fla")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!--[--><!--[-->`);
        ssrRenderList(unref(cart).items.value, (item) => {
          var _a;
          _push(ssrRenderComponent(_component_MoleculesCartItemRow, {
            key: `${item.productId}-${(_a = item.variantId) != null ? _a : ""}`,
            item,
            onChangeQty: ($event) => unref(cart).updateQuantity(item.productId, $event, item.variantId),
            onRemove: ($event) => unref(cart).removeItem(item.productId, item.variantId)
          }, null, _parent));
        });
        _push(`<!--]--><aside class="vtn-summary"><p>Ara Toplam: `);
        _push(ssrRenderComponent(_component_AtomsVPrice, {
          amount: unref(cart).subtotal.value
        }, null, _parent));
        _push(`</p><p>Kargo: `);
        _push(ssrRenderComponent(_component_AtomsVPrice, {
          amount: unref(cart).shippingFee.value
        }, null, _parent));
        _push(`</p><p>Genel Toplam: `);
        _push(ssrRenderComponent(_component_AtomsVPrice, {
          amount: unref(cart).total.value
        }, null, _parent));
        _push(`</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/odeme",
          class: "v-btn v-btn--primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\xD6demeye Ge\xE7`);
            } else {
              return [
                createTextVNode("\xD6demeye Ge\xE7")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</aside><!--]-->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/sepet.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=sepet-DdUcfczJ.mjs.map
