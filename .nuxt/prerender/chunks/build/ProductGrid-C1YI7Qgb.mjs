import { defineComponent, mergeProps, withCtx, createVNode, toDisplayString, unref, createTextVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { _ as _sfc_main$4 } from './VImage-Dqq33nCs.mjs';
import { _ as _sfc_main$5 } from './VRating-jg26BAuy.mjs';
import { _ as _sfc_main$6 } from './VPrice-Cs9boD1X.mjs';
import { _ as _sfc_main$2$1 } from './server.mjs';
import { u as useCart } from './useCart-DmcYX31V.mjs';
import { u as useFavoritesStore } from './favorites-D_sdnamA.mjs';
import { a as useUiStore } from './useToast-BXdiueCd.mjs';

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "VSkeleton",
  __ssrInlineRender: true,
  props: {
    height: {},
    width: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "v-skeleton",
        style: { height: (_a = __props.height) != null ? _a : "180px", width: (_b = __props.width) != null ? _b : "100%" }
      }, _attrs))}></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VSkeleton.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "VBadge",
  __ssrInlineRender: true,
  props: {
    tone: { default: "red" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: ["v-badge", `v-badge--${__props.tone}`]
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</span>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VBadge.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ProductPriceBox",
  __ssrInlineRender: true,
  props: {
    price: {},
    oldPrice: {},
    discountPercent: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVBadge = _sfc_main$2;
      const _component_AtomsVPrice = _sfc_main$6;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m-price-box" }, _attrs))}>`);
      if (__props.discountPercent) {
        _push(ssrRenderComponent(_component_AtomsVBadge, { tone: "red" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`%${ssrInterpolate(__props.discountPercent)} \u0130ndirim`);
            } else {
              return [
                createTextVNode("%" + toDisplayString(__props.discountPercent) + " \u0130ndirim", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_AtomsVPrice, {
        amount: __props.price,
        "old-amount": __props.oldPrice
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/ProductPriceBox.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ProductGrid",
  __ssrInlineRender: true,
  props: {
    products: {},
    loading: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const cart = useCart();
    const favorites = useFavoritesStore();
    const ui = useUiStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVSkeleton = _sfc_main$3;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_AtomsVImage = _sfc_main$4;
      const _component_AtomsVRating = _sfc_main$5;
      const _component_MoleculesProductPriceBox = _sfc_main$1;
      const _component_AtomsVButton = _sfc_main$2$1;
      if (props.loading) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "o-grid" }, _attrs))}><!--[-->`);
        ssrRenderList(8, (n) => {
          _push(ssrRenderComponent(_component_AtomsVSkeleton, {
            key: n,
            height: "280px"
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "o-grid" }, _attrs))}><!--[-->`);
        ssrRenderList(__props.products, (p) => {
          _push(`<article class="o-card">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/urun/${p.id}`
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              var _a, _b;
              if (_push2) {
                _push2(ssrRenderComponent(_component_AtomsVImage, {
                  src: (_a = p.images[0]) != null ? _a : "/images/products/placeholder.svg",
                  alt: p.title
                }, null, _parent2, _scopeId));
                _push2(`<h3${_scopeId}>${ssrInterpolate(p.title)}</h3>`);
              } else {
                return [
                  createVNode(_component_AtomsVImage, {
                    src: (_b = p.images[0]) != null ? _b : "/images/products/placeholder.svg",
                    alt: p.title
                  }, null, 8, ["src", "alt"]),
                  createVNode("h3", null, toDisplayString(p.title), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_AtomsVRating, {
            value: p.rating,
            count: p.reviewCount
          }, null, _parent));
          _push(ssrRenderComponent(_component_MoleculesProductPriceBox, {
            price: p.price,
            "old-price": p.oldPrice,
            "discount-percent": p.discountPercent
          }, null, _parent));
          _push(`<div class="o-card__actions">`);
          _push(ssrRenderComponent(_component_AtomsVButton, {
            onClick: ($event) => unref(cart).addProduct(p)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Sepete Ekle`);
              } else {
                return [
                  createTextVNode("Sepete Ekle")
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_AtomsVButton, {
            variant: "ghost",
            onClick: ($event) => unref(favorites).toggleFavorite(p.id)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(favorites).isFavorite(p.id) ? "Favoride" : "Favori")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(favorites).isFavorite(p.id) ? "Favoride" : "Favori"), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_AtomsVButton, {
            variant: "ghost",
            onClick: ($event) => unref(ui).openQuickView(p.id)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`\xD6nizle`);
              } else {
                return [
                  createTextVNode("\xD6nizle")
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div></article>`);
        });
        _push(`<!--]--></div>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/ProductGrid.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _, _sfc_main$1 as a, _sfc_main$2 as b };
//# sourceMappingURL=ProductGrid-C1YI7Qgb.mjs.map
