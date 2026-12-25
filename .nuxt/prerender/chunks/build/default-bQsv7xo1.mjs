import { _ as _sfc_main$1$1, a as __nuxt_component_1 } from './SiteFooter-B-zWZyOD.mjs';
import { _ as _sfc_main$4 } from './CartItemRow-BBJ0lBUI.mjs';
import { _ as _sfc_main$5 } from './VPrice-Cs9boD1X.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, ref, watch, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { a as useUiStore } from './useToast-BXdiueCd.mjs';
import { u as useCart } from './useCart-DmcYX31V.mjs';
import { u as useCatalogStore } from './catalog-qNH8fvcg.mjs';
import { _ as _sfc_main$2$1 } from './server.mjs';
import { u as useProducts } from './useProducts-BsC3WdIX.mjs';
import { u as useAuth } from './useAuth-C-4IBHe_.mjs';
import './VInput-BL3L4nwJ.mjs';
import './VImage-Dqq33nCs.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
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
import './favorites-D_sdnamA.mjs';

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "MiniCartDrawer",
  __ssrInlineRender: true,
  setup(__props) {
    const ui = useUiStore();
    const cart = useCart();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesCartItemRow = _sfc_main$4;
      const _component_AtomsVPrice = _sfc_main$5;
      const _component_NuxtLink = __nuxt_component_0;
      if (unref(ui).isMiniCartOpen) {
        _push(`<aside${ssrRenderAttrs(mergeProps({ class: "o-drawer" }, _attrs))}><div class="o-drawer__head"><h3>Sepetim (${ssrInterpolate(unref(cart).totalCount.value)})</h3><button type="button">\xD7</button></div>`);
        if (unref(cart).items.value.length === 0) {
          _push(`<div>Sepetiniz bo\u015F.</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--[-->`);
        ssrRenderList(unref(cart).items.value, (item) => {
          var _a;
          _push(ssrRenderComponent(_component_MoleculesCartItemRow, {
            key: `${item.productId}-${(_a = item.variantId) != null ? _a : ""}`,
            item,
            onChangeQty: ($event) => unref(cart).updateQuantity(item.productId, $event, item.variantId),
            onRemove: ($event) => unref(cart).removeItem(item.productId, item.variantId)
          }, null, _parent));
        });
        _push(`<!--]--><div class="o-drawer__foot">`);
        _push(ssrRenderComponent(_component_AtomsVPrice, {
          amount: unref(cart).subtotal.value
        }, null, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/sepet",
          class: "v-btn v-btn--primary",
          onClick: ($event) => unref(ui).closeMiniCart()
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Sepete Git`);
            } else {
              return [
                createTextVNode("Sepete Git")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></aside>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/MiniCartDrawer.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "MobileMenuDrawer",
  __ssrInlineRender: true,
  setup(__props) {
    const ui = useUiStore();
    const catalog = useCatalogStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      if (unref(ui).isMobileMenuOpen) {
        _push(`<aside${ssrRenderAttrs(mergeProps({ class: "o-drawer" }, _attrs))}><div class="o-drawer__head"><h3>Kategoriler</h3><button type="button">\xD7</button></div><!--[-->`);
        ssrRenderList(unref(catalog).categories, (cat) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: cat.id,
            to: `/kategori/${cat.slug}`,
            onClick: ($event) => unref(ui).toggleMobileMenu()
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(cat.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(cat.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></aside>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/MobileMenuDrawer.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "QuickViewModal",
  __ssrInlineRender: true,
  setup(__props) {
    const ui = useUiStore();
    const productsApi = useProducts();
    const cart = useCart();
    const product = ref(null);
    watch(
      () => ui.quickViewProductId,
      async (id) => {
        product.value = id ? await productsApi.getProductByIdOrSlug(id) : null;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVPrice = _sfc_main$5;
      const _component_AtomsVButton = _sfc_main$2$1;
      if (unref(ui).quickViewProductId && unref(product)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "o-modal" }, _attrs))}><div class="o-modal__body"><button type="button">Kapat</button><h2>${ssrInterpolate(unref(product).title)}</h2>`);
        _push(ssrRenderComponent(_component_AtomsVPrice, {
          amount: unref(product).price,
          "old-amount": unref(product).oldPrice
        }, null, _parent));
        _push(ssrRenderComponent(_component_AtomsVButton, {
          onClick: ($event) => {
            unref(cart).addProduct(unref(product));
            unref(ui).closeQuickView();
          }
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
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/QuickViewModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    const ui = useUiStore();
    useCatalogStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_OrganismsSiteHeader = _sfc_main$1$1;
      const _component_OrganismsSiteFooter = __nuxt_component_1;
      const _component_OrganismsMiniCartDrawer = _sfc_main$3;
      const _component_OrganismsMobileMenuDrawer = _sfc_main$2;
      const _component_OrganismsQuickViewModal = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-shell" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_OrganismsSiteHeader, null, null, _parent));
      _push(`<main class="vtn-main">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      _push(ssrRenderComponent(_component_OrganismsSiteFooter, null, null, _parent));
      _push(ssrRenderComponent(_component_OrganismsMiniCartDrawer, null, null, _parent));
      _push(ssrRenderComponent(_component_OrganismsMobileMenuDrawer, null, null, _parent));
      _push(ssrRenderComponent(_component_OrganismsQuickViewModal, null, null, _parent));
      _push(`<div class="vtn-toast-stack" aria-live="polite"><!--[-->`);
      ssrRenderList(unref(ui).toasts, (toast) => {
        _push(`<div class="${ssrRenderClass([`is-${toast.variant}`, "vtn-toast"])}"><span>${ssrInterpolate(toast.text)}</span><button type="button">\xD7</button></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-bQsv7xo1.mjs.map
