import { _ as _sfc_main$4 } from './BreadcrumbNav-y61Ct5QH.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, createVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrRenderAttr } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { _ as _sfc_main$5 } from './EmptyState-Bsvc2XAg.mjs';
import { u as useRoute, b as useRuntimeConfig, _ as _sfc_main$2$1 } from './server.mjs';
import { _ as _sfc_main$6 } from './ProductGrid-C1YI7Qgb.mjs';
import { _ as _sfc_main$7 } from './PaginationBar-C4vDhu0B.mjs';
import { u as useCatalogStore } from './catalog-qNH8fvcg.mjs';
import { u as useAsyncData } from './asyncData-CjMKh6Hx.mjs';
import { u as useSeoMeta } from './v3-CE_5UHGJ.mjs';
import './nuxt-link-mVHzFAsh.mjs';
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
import './VImage-Dqq33nCs.mjs';
import './VRating-jg26BAuy.mjs';
import './VPrice-Cs9boD1X.mjs';
import './useCart-DmcYX31V.mjs';
import './useToast-BXdiueCd.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';
import './favorites-D_sdnamA.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/perfect-debounce/dist/index.mjs';

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "VCheckbox",
  __ssrInlineRender: true,
  props: {
    modelValue: { type: Boolean },
    label: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<label${ssrRenderAttrs(mergeProps({ class: "v-checkbox" }, _attrs))}><input type="checkbox"${ssrIncludeBooleanAttr(__props.modelValue) ? " checked" : ""}><span>${ssrInterpolate(__props.label)}</span></label>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VCheckbox.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "VSelect",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    options: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<select${ssrRenderAttrs(mergeProps({
        class: "v-select",
        value: __props.modelValue
      }, _attrs))}><!--[-->`);
      ssrRenderList(__props.options, (opt) => {
        _push(`<option${ssrRenderAttr("value", opt.value)}>${ssrInterpolate(opt.label)}</option>`);
      });
      _push(`<!--]--></select>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VSelect.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "FilterSidebar",
  __ssrInlineRender: true,
  props: {
    brands: {},
    selectedBrands: {},
    inStockOnly: { type: Boolean },
    sort: {}
  },
  emits: ["toggleBrand", "toggleInStock", "changeSort"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVCheckbox = _sfc_main$3;
      const _component_AtomsVSelect = _sfc_main$2;
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: "o-filter" }, _attrs))}><h3>Filtrele</h3>`);
      _push(ssrRenderComponent(_component_AtomsVCheckbox, {
        "model-value": __props.inStockOnly,
        label: "Yaln\u0131zca stoktakiler",
        "onUpdate:modelValue": ($event) => emit("toggleInStock", $event)
      }, null, _parent));
      _push(ssrRenderComponent(_component_AtomsVSelect, {
        "model-value": __props.sort,
        options: [
          { label: "\xD6nerilen S\u0131ralama", value: "" },
          { label: "Fiyat: D\xFC\u015F\xFCkten Y\xFCkse\u011Fe", value: "price_asc" },
          { label: "Fiyat: Y\xFCksekten D\xFC\u015F\xFC\u011Fe", value: "price_desc" },
          { label: "Puan: Y\xFCksekten D\xFC\u015F\xFC\u011Fe", value: "rating_desc" }
        ],
        "onUpdate:modelValue": ($event) => emit("changeSort", $event)
      }, null, _parent));
      _push(`<div class="o-filter__brands"><!--[-->`);
      ssrRenderList(props.brands, (b) => {
        _push(`<button type="button" class="${ssrRenderClass({ "is-active": __props.selectedBrands.includes(b.slug) })}">${ssrInterpolate(b.name)}</button>`);
      });
      _push(`<!--]--></div></aside>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/organisms/FilterSidebar.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    var _a, _b, _c, _d;
    let __temp, __restore;
    const route = useRoute();
    const slug = computed(() => String(route.params.slug || ""));
    const config = useRuntimeConfig().public;
    const catalog = useCatalogStore();
    const selectedBrands = ref([]);
    const inStockOnly = ref(false);
    const sort = ref("");
    const page = ref(1);
    const { data: categoryRes } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      `cat-${slug.value}`,
      () => $fetch(`${config.apiBaseUrl}/categories/${slug.value}`)
    )), __temp = await __temp, __restore(), __temp);
    const { data: productsRes, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      `cat-products-${slug.value}`,
      () => {
        const params = new URLSearchParams({
          category: slug.value,
          page: String(page.value),
          pageSize: "12"
        });
        if (selectedBrands.value.length) params.set("brand", selectedBrands.value.join(","));
        if (inStockOnly.value) params.set("inStock", "true");
        if (sort.value) params.set("sort", sort.value);
        return $fetch(`${config.apiBaseUrl}/products?${params.toString()}`);
      },
      { watch: [slug, selectedBrands, inStockOnly, sort, page] }
    )), __temp = await __temp, __restore(), __temp);
    useSeoMeta({
      title: (_b = (_a = categoryRes.value) == null ? void 0 : _a.data.name) != null ? _b : "Kategori",
      description: `${(_d = (_c = categoryRes.value) == null ? void 0 : _c.data.name) != null ? _d : "Kategori"} \xFCr\xFCnleri, filtreleme ve kar\u015F\u0131la\u015Ft\u0131rma.`
    });
    function toggleBrand(brandSlug) {
      selectedBrands.value = selectedBrands.value.includes(brandSlug) ? selectedBrands.value.filter((s) => s !== brandSlug) : [...selectedBrands.value, brandSlug];
      page.value = 1;
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b2, _c2, _d2, _e, _f, _g, _h, _i, _j;
      const _component_MoleculesBreadcrumbNav = _sfc_main$4;
      const _component_OrganismsFilterSidebar = _sfc_main$1;
      const _component_MoleculesEmptyState = _sfc_main$5;
      const _component_AtomsVButton = _sfc_main$2$1;
      const _component_OrganismsProductGrid = _sfc_main$6;
      const _component_MoleculesPaginationBar = _sfc_main$7;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_MoleculesBreadcrumbNav, {
        items: [{ label: "Ana Sayfa", to: "/" }, { label: (_b2 = (_a2 = unref(categoryRes)) == null ? void 0 : _a2.data.name) != null ? _b2 : unref(slug) }]
      }, null, _parent));
      _push(`<div class="vtn-catalog-layout">`);
      _push(ssrRenderComponent(_component_OrganismsFilterSidebar, {
        brands: unref(catalog).brands,
        "selected-brands": unref(selectedBrands),
        "in-stock-only": unref(inStockOnly),
        sort: unref(sort),
        onToggleBrand: toggleBrand,
        onToggleInStock: (v) => {
          inStockOnly.value = v;
          page.value = 1;
        },
        onChangeSort: (v) => {
          sort.value = v;
          page.value = 1;
        }
      }, null, _parent));
      _push(`<div><h1>${ssrInterpolate((_d2 = (_c2 = unref(categoryRes)) == null ? void 0 : _c2.data.name) != null ? _d2 : "Kategori")}</h1>`);
      if (!unref(pending) && ((_f = (_e = unref(productsRes)) == null ? void 0 : _e.data.length) != null ? _f : 0) === 0) {
        _push(ssrRenderComponent(_component_MoleculesEmptyState, {
          title: "\xDCr\xFCn bulunamad\u0131",
          description: "Se\xE7ili filtrelerle e\u015Fle\u015Fen \xFCr\xFCn yok."
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVButton, {
                onClick: ($event) => {
                  selectedBrands.value = [];
                  inStockOnly.value = false;
                  unref(refresh)();
                }
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Filtreleri S\u0131f\u0131rla`);
                  } else {
                    return [
                      createTextVNode("Filtreleri S\u0131f\u0131rla")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVButton, {
                  onClick: ($event) => {
                    selectedBrands.value = [];
                    inStockOnly.value = false;
                    unref(refresh)();
                  }
                }, {
                  default: withCtx(() => [
                    createTextVNode("Filtreleri S\u0131f\u0131rla")
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(ssrRenderComponent(_component_OrganismsProductGrid, {
          products: (_h = (_g = unref(productsRes)) == null ? void 0 : _g.data) != null ? _h : [],
          loading: unref(pending)
        }, null, _parent));
      }
      _push(ssrRenderComponent(_component_MoleculesPaginationBar, {
        page: unref(page),
        total: (_j = (_i = unref(productsRes)) == null ? void 0 : _i.total) != null ? _j : 0,
        "page-size": 12,
        onChange: (p) => page.value = p
      }, null, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/kategori/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-BKNykGj9.mjs.map
