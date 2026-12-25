import { _ as _sfc_main$3 } from './BreadcrumbNav-y61Ct5QH.mjs';
import { _ as _sfc_main$4 } from './VImage-Dqq33nCs.mjs';
import { _ as _sfc_main$5 } from './VRating-jg26BAuy.mjs';
import { a as _sfc_main$1$1, _ as _sfc_main$6 } from './ProductGrid-C1YI7Qgb.mjs';
import { defineComponent, computed, ref, withAsyncContext, unref, mergeProps, isRef, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { u as useRoute, _ as _sfc_main$2$1 } from './server.mjs';
import { u as useProducts } from './useProducts-BsC3WdIX.mjs';
import { u as useCart } from './useCart-DmcYX31V.mjs';
import { u as useSeoMeta } from './v3-CE_5UHGJ.mjs';
import './nuxt-link-mVHzFAsh.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
import './VPrice-Cs9boD1X.mjs';
import './favorites-D_sdnamA.mjs';
import './useToast-BXdiueCd.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';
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
    var _a, _b, _c;
    let __temp, __restore;
    const route = useRoute();
    const productsApi = useProducts();
    const cart = useCart();
    const id = computed(() => String(route.params.id || ""));
    const product = ref(([__temp, __restore] = withAsyncContext(() => productsApi.getProductByIdOrSlug(id.value)), __temp = await __temp, __restore(), __temp));
    const related = ref(product.value ? ([__temp, __restore] = withAsyncContext(() => productsApi.getRelatedProducts(product.value.id)), __temp = await __temp, __restore(), __temp) : []);
    const selectedVariant = ref((_a = product.value) == null ? void 0 : _a.variants[0]);
    const qty = ref(1);
    useSeoMeta({ title: (_c = (_b = product.value) == null ? void 0 : _b.title) != null ? _c : "\xDCr\xFCn Detay" });
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b2;
      const _component_MoleculesBreadcrumbNav = _sfc_main$3;
      const _component_AtomsVImage = _sfc_main$4;
      const _component_AtomsVRating = _sfc_main$5;
      const _component_MoleculesProductPriceBox = _sfc_main$1$1;
      const _component_MoleculesVariantSelector = _sfc_main$2;
      const _component_MoleculesQuantitySelector = _sfc_main$1;
      const _component_AtomsVButton = _sfc_main$2$1;
      const _component_OrganismsProductGrid = _sfc_main$6;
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
          src: (_a2 = unref(product).images[0]) != null ? _a2 : "/images/products/placeholder.svg",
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
          "selected-id": (_b2 = unref(selectedVariant)) == null ? void 0 : _b2.id,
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
        _push(`<!--]--></dl></div></div><section class="vtn-section"><h2>Benzer \xDCr\xFCnler</h2>`);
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

export { _sfc_main as default };
//# sourceMappingURL=_id_-CVJexO68.mjs.map
