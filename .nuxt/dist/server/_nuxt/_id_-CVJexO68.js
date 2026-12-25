import { _ as _sfc_main$3 } from "./BreadcrumbNav-y61Ct5QH.js";
import { _ as _sfc_main$4 } from "./VImage-Dqq33nCs.js";
import { _ as _sfc_main$5 } from "./VRating-jg26BAuy.js";
import { a as _sfc_main$6, _ as _sfc_main$8 } from "./ProductGrid-C1YI7Qgb.js";
import { defineComponent, mergeProps, useSSRContext, computed, ref, withAsyncContext, unref, isRef, withCtx, createTextVNode, toDisplayString } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { u as useRoute, _ as _sfc_main$7 } from "../server.mjs";
import { u as useProducts } from "./useProducts-BsC3WdIX.js";
import { u as useCart } from "./useCart-DmcYX31V.js";
import { u as useSeoMeta } from "./v3-CE_5UHGJ.js";
import "./nuxt-link-mVHzFAsh.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "./VPrice-Cs9boD1X.js";
import "./favorites-D_sdnamA.js";
import "firebase/firestore";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import "./useToast-BXdiueCd.js";
import "firebase/auth";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "./catalog-qNH8fvcg.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "VariantSelector",
  __ssrInlineRender: true,
  props: {
    variants: {},
    selectedId: {}
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m-variants" }, _attrs))}><!--[-->`);
      ssrRenderList(__props.variants, (v) => {
        _push(`<button type="button" class="${ssrRenderClass({ "is-selected": v.id === __props.selectedId })}">${ssrInterpolate(v.label)}</button>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/VariantSelector.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "QuantitySelector",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    max: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m-qty" }, _attrs))}><button type="button">-</button><span>${ssrInterpolate(__props.modelValue)}</span><button type="button">+</button></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/QuantitySelector.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const productsApi = useProducts();
    const cart = useCart();
    const id = computed(() => String(route.params.id || ""));
    const product = ref(([__temp, __restore] = withAsyncContext(() => productsApi.getProductByIdOrSlug(id.value)), __temp = await __temp, __restore(), __temp));
    const related = ref(product.value ? ([__temp, __restore] = withAsyncContext(() => productsApi.getRelatedProducts(product.value.id)), __temp = await __temp, __restore(), __temp) : []);
    const selectedVariant = ref(product.value?.variants[0]);
    const qty = ref(1);
    useSeoMeta({ title: product.value?.title ?? "Ürün Detay" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesBreadcrumbNav = _sfc_main$3;
      const _component_AtomsVImage = _sfc_main$4;
      const _component_AtomsVRating = _sfc_main$5;
      const _component_MoleculesProductPriceBox = _sfc_main$6;
      const _component_MoleculesVariantSelector = _sfc_main$2;
      const _component_MoleculesQuantitySelector = _sfc_main$1;
      const _component_AtomsVButton = _sfc_main$7;
      const _component_OrganismsProductGrid = _sfc_main$8;
      if (unref(product)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}>`);
        _push(ssrRenderComponent(_component_MoleculesBreadcrumbNav, {
          items: [
            { label: "Ana Sayfa", to: "/" },
            { label: unref(product).categorySlug, to: `/kategori/${unref(product).categorySlug}` },
            { label: unref(product).title }
          ]
        }, null, _parent));
        _push(`<div class="vtn-pdp">`);
        _push(ssrRenderComponent(_component_AtomsVImage, {
          src: unref(product).images[0] ?? "/images/products/placeholder.svg",
          alt: unref(product).title
        }, null, _parent));
        _push(`<div><h1>${ssrInterpolate(unref(product).title)}</h1>`);
        _push(ssrRenderComponent(_component_AtomsVRating, {
          value: unref(product).rating,
          count: unref(product).reviewCount
        }, null, _parent));
        _push(ssrRenderComponent(_component_MoleculesProductPriceBox, {
          price: unref(product).price,
          "old-price": unref(product).oldPrice,
          "discount-percent": unref(product).discountPercent
        }, null, _parent));
        _push(ssrRenderComponent(_component_MoleculesVariantSelector, {
          variants: unref(product).variants,
          "selected-id": unref(selectedVariant)?.id,
          onSelect: (v) => selectedVariant.value = v
        }, null, _parent));
        _push(ssrRenderComponent(_component_MoleculesQuantitySelector, {
          modelValue: unref(qty),
          "onUpdate:modelValue": ($event) => isRef(qty) ? qty.value = $event : null,
          max: Math.max(1, unref(product).stock)
        }, null, _parent));
        _push(ssrRenderComponent(_component_AtomsVButton, {
          disabled: unref(product).stock === 0,
          onClick: ($event) => unref(cart).addProduct(unref(product), unref(selectedVariant), unref(qty))
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(product).stock === 0 ? "Stokta Yok" : "Sepete Ekle")}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(product).stock === 0 ? "Stokta Yok" : "Sepete Ekle"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<dl class="vtn-specs"><!--[-->`);
        ssrRenderList(unref(product).specs, (val, key) => {
          _push(`<!--[--><dt>${ssrInterpolate(key)}</dt><dd>${ssrInterpolate(val)}</dd><!--]-->`);
        });
        _push(`<!--]--></dl></div></div><section class="vtn-section"><h2>Benzer Ürünler</h2>`);
        _push(ssrRenderComponent(_component_OrganismsProductGrid, { products: unref(related) }, null, _parent));
        _push(`</section></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/urun/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=_id_-CVJexO68.js.map
