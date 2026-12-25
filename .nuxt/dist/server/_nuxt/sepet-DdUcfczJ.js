import { _ as _sfc_main$1 } from "./EmptyState-Bsvc2XAg.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-mVHzFAsh.js";
import { _ as _sfc_main$2 } from "./CartItemRow-BBJ0lBUI.js";
import { _ as _sfc_main$3 } from "./VPrice-Cs9boD1X.js";
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { u as useCart } from "./useCart-DmcYX31V.js";
import { u as useSeoMeta } from "./v3-CE_5UHGJ.js";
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
import "./useToast-BXdiueCd.js";
import "firebase/firestore";
import "firebase/auth";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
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
          title: "Sepetiniz boş",
          description: "Alışverişe devam etmek için kategorilere göz atın."
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: "/",
                class: "v-btn v-btn--primary"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Alışverişe Başla`);
                  } else {
                    return [
                      createTextVNode("Alışverişe Başla")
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
                    createTextVNode("Alışverişe Başla")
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
          _push(ssrRenderComponent(_component_MoleculesCartItemRow, {
            key: `${item.productId}-${item.variantId ?? ""}`,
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
              _push2(`Ödemeye Geç`);
            } else {
              return [
                createTextVNode("Ödemeye Geç")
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
export {
  _sfc_main as default
};
//# sourceMappingURL=sepet-DdUcfczJ.js.map
