import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { _ as _sfc_main$3 } from './VInput-BL3L4nwJ.mjs';
import { g as useRouter, a as _export_sfc, _ as _sfc_main$2$1 } from './server.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, isRef, unref, toDisplayString, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { b as useCartStore, c as useAuthStore, a as useUiStore } from './useToast-BXdiueCd.mjs';
import { u as useCatalogStore } from './catalog-qNH8fvcg.mjs';

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SearchBar",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue", "submit"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_AtomsVInput = _sfc_main$3;
      const _component_AtomsVButton = _sfc_main$2$1;
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "m-search" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AtomsVInput, {
        "model-value": __props.modelValue,
        placeholder: (_a = __props.placeholder) != null ? _a : "\xDCr\xFCn, kategori veya SKU ara...",
        "onUpdate:modelValue": ($event) => emit("update:modelValue", $event)
      }, null, _parent));
      _push(ssrRenderComponent(_component_AtomsVButton, { type: "submit" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Ara`);
          } else {
            return [
              createTextVNode("Ara")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</form>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/SearchBar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SiteHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const query = ref("");
    const router = useRouter();
    const cart = useCartStore();
    const auth = useAuthStore();
    useUiStore();
    const catalog = useCatalogStore();
    function goSearch(q) {
      if (!q) return;
      void router.push({ path: "/arama", query: { q } });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_MoleculesSearchBar = _sfc_main$2;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "o-header" }, _attrs))}><div class="o-header__top">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "vtn-brand"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`VATAN B\u0130LG\u0130SAYAR`);
          } else {
            return [
              createTextVNode("VATAN B\u0130LG\u0130SAYAR")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesSearchBar, {
        modelValue: unref(query),
        "onUpdate:modelValue": ($event) => isRef(query) ? query.value = $event : null,
        onSubmit: goSearch
      }, null, _parent));
      _push(`<div class="o-header__actions">`);
      if (unref(auth).isAuthenticated) {
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/hesabim" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Hesab\u0131m`);
            } else {
              return [
                createTextVNode("Hesab\u0131m")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/giris" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Giri\u015F Yap`);
            } else {
              return [
                createTextVNode("Giri\u015F Yap")
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`<button type="button">Sepet (${ssrInterpolate(unref(cart).totalCount)})</button><button type="button" class="mobile-only">Men\xFC</button></div></div><nav class="o-header__nav"><!--[-->`);
      ssrRenderList(unref(catalog).categories.slice(0, 8), (cat) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: cat.id,
          to: `/kategori/${cat.slug}`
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
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/kampanyalar" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Kampanyalar`);
          } else {
            return [
              createTextVNode("Kampanyalar")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav></header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/SiteHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_NuxtLink = __nuxt_component_0;
  _push(`<footer${ssrRenderAttrs(mergeProps({ class: "o-footer" }, _attrs))}><div class="o-footer__cols"><div><h4>Kurumsal</h4>`);
  _push(ssrRenderComponent(_component_NuxtLink, { to: "/hakkimizda" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Hakk\u0131m\u0131zda`);
      } else {
        return [
          createTextVNode("Hakk\u0131m\u0131zda")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, { to: "/iletisim" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`\u0130leti\u015Fim`);
      } else {
        return [
          createTextVNode("\u0130leti\u015Fim")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, { to: "/sss" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`SSS / Yard\u0131m`);
      } else {
        return [
          createTextVNode("SSS / Yard\u0131m")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div><div><h4>Politikalar</h4>`);
  _push(ssrRenderComponent(_component_NuxtLink, { to: "/gizlilik-politikasi" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Gizlilik Politikas\u0131`);
      } else {
        return [
          createTextVNode("Gizlilik Politikas\u0131")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, { to: "/iade-kosullari" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`\u0130ade ve De\u011Fi\u015Fim`);
      } else {
        return [
          createTextVNode("\u0130ade ve De\u011Fi\u015Fim")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, { to: "/kullanim-kosullari" }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Kullan\u0131m Ko\u015Fullar\u0131`);
      } else {
        return [
          createTextVNode("Kullan\u0131m Ko\u015Fullar\u0131")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div></footer>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/SiteFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { _sfc_main$1 as _, __nuxt_component_1 as a };
//# sourceMappingURL=SiteFooter-B-zWZyOD.mjs.map
