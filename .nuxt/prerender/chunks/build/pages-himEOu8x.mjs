import { _ as _sfc_main$7 } from './VImage-Dqq33nCs.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, ref, computed, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderSlot } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { _ as _sfc_main$6 } from './ProductGrid-C1YI7Qgb.mjs';
import { n as navigateTo, a as _export_sfc } from './server.mjs';
import { u as useSeoMeta } from './v3-CE_5UHGJ.mjs';
import { u as useCatalogStore } from './catalog-qNH8fvcg.mjs';
import { u as useAsyncData } from './asyncData-CjMKh6Hx.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
import './VRating-jg26BAuy.mjs';
import './VPrice-Cs9boD1X.mjs';
import './useCart-DmcYX31V.mjs';
import './useToast-BXdiueCd.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';
import './favorites-D_sdnamA.mjs';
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
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/perfect-debounce/dist/index.mjs';

const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "HeroCarousel",
  __ssrInlineRender: true,
  props: {
    banners: {}
  },
  setup(__props) {
    const props = __props;
    const activeIndex = ref(0);
    const current = computed(() => props.banners[activeIndex.value]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVImage = _sfc_main$7;
      const _component_NuxtLink = __nuxt_component_0;
      if (unref(current)) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "o-hero" }, _attrs))}>`);
        _push(ssrRenderComponent(_component_AtomsVImage, {
          src: unref(current).imageUrl,
          alt: unref(current).title,
          aspect: "16 / 5"
        }, null, _parent));
        _push(`<div class="o-hero__overlay"><h1>${ssrInterpolate(unref(current).title)}</h1><p>${ssrInterpolate(unref(current).subtitle)}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(current).ctaHref,
          class: "v-btn v-btn--primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(current).ctaLabel)}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(current).ctaLabel), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/HeroCarousel.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "VIcon",
  __ssrInlineRender: true,
  props: {
    name: {},
    size: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: "v-icon",
        style: { fontSize: `${(_a = __props.size) != null ? _a : 18}px` },
        "aria-hidden": "true"
      }, _attrs))}>${ssrInterpolate(__props.name)}</span>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VIcon.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "CategoryPill",
  __ssrInlineRender: true,
  props: {
    category: {},
    active: { type: Boolean }
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_AtomsVIcon = _sfc_main$4;
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: ["m-pill", { "is-active": __props.active }]
      }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AtomsVIcon, {
        name: (_a = __props.category.icon) != null ? _a : "tag",
        size: 14
      }, null, _parent));
      _push(`<span>${ssrInterpolate(__props.category.name)}</span></button>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/CategoryPill.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<span${ssrRenderAttrs(mergeProps({ class: "v-tag" }, _attrs))}>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</span>`);
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VTag.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BrandTile",
  __ssrInlineRender: true,
  props: {
    brand: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_AtomsVTag = __nuxt_component_1;
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
        to: `/markalar/${__props.brand.slug}`,
        class: "m-brand-tile"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVTag, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(__props.brand.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(__props.brand.name), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVTag, null, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(__props.brand.name), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/BrandTile.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useSeoMeta({
      title: "Ana Sayfa",
      description: "Vatan Bilgisayar \xF6n y\xFCz klonu: bilgisayar, donan\u0131m ve kampanyalar.",
      ogTitle: "Vatan Bilgisayar Klonu"
    });
    const catalog = useCatalogStore();
    [__temp, __restore] = withAsyncContext(async () => useAsyncData("home-catalog", async () => {
      if (catalog.categories.length === 0) await catalog.fetchMeta();
      await catalog.fetchProducts({ page: 1, pageSize: 12 });
      return true;
    })), await __temp, __restore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_OrganismsHeroCarousel = _sfc_main$5;
      const _component_MoleculesCategoryPill = _sfc_main$3;
      const _component_OrganismsProductGrid = _sfc_main$6;
      const _component_MoleculesBrandTile = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_OrganismsHeroCarousel, {
        banners: unref(catalog).banners
      }, null, _parent));
      _push(`<section class="vtn-section"><h2>\xD6ne \xC7\u0131kan Kategoriler</h2><div class="vtn-chip-row"><!--[-->`);
      ssrRenderList(unref(catalog).categories, (cat) => {
        _push(ssrRenderComponent(_component_MoleculesCategoryPill, {
          key: cat.id,
          category: cat,
          onSelect: (slug) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(`/kategori/${slug}`)
        }, null, _parent));
      });
      _push(`<!--]--></div></section><section class="vtn-section"><h2>Vitrin \xDCr\xFCnleri</h2>`);
      _push(ssrRenderComponent(_component_OrganismsProductGrid, {
        products: unref(catalog).products,
        loading: unref(catalog).loading
      }, null, _parent));
      _push(`</section><section class="vtn-section"><h2>Markalar</h2><div class="vtn-brand-row"><!--[-->`);
      ssrRenderList(unref(catalog).brands, (brand) => {
        _push(ssrRenderComponent(_component_MoleculesBrandTile, {
          key: brand.id,
          brand
        }, null, _parent));
      });
      _push(`<!--]--></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=pages-himEOu8x.mjs.map
