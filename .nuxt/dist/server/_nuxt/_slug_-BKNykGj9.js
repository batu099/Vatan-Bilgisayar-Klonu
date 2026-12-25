import { _ as _sfc_main$4 } from "./BreadcrumbNav-y61Ct5QH.js";
import { defineComponent, mergeProps, useSSRContext, computed, ref, withAsyncContext, unref, withCtx, createTextVNode, createVNode } from "vue";
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderComponent, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$5 } from "./EmptyState-Bsvc2XAg.js";
import { u as useRoute, b as useRuntimeConfig, _ as _sfc_main$6 } from "../server.mjs";
import { _ as _sfc_main$7 } from "./ProductGrid-C1YI7Qgb.js";
import { _ as _sfc_main$8 } from "./PaginationBar-C4vDhu0B.js";
import { u as useCatalogStore } from "./catalog-qNH8fvcg.js";
import { u as useAsyncData } from "./asyncData-CjMKh6Hx.js";
import { u as useSeoMeta } from "./v3-CE_5UHGJ.js";
import "./nuxt-link-mVHzFAsh.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "./VImage-Dqq33nCs.js";
import "./VRating-jg26BAuy.js";
import "./VPrice-Cs9boD1X.js";
import "./useCart-DmcYX31V.js";
import "./useToast-BXdiueCd.js";
import "firebase/firestore";
import "firebase/auth";
import "./favorites-D_sdnamA.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/perfect-debounce/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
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
        label: "Yalnızca stoktakiler",
        "onUpdate:modelValue": ($event) => emit("toggleInStock", $event)
      }, null, _parent));
      _push(ssrRenderComponent(_component_AtomsVSelect, {
        "model-value": __props.sort,
        options: [
          { label: "Önerilen Sıralama", value: "" },
          { label: "Fiyat: Düşükten Yükseğe", value: "price_asc" },
          { label: "Fiyat: Yüksekten Düşüğe", value: "price_desc" },
          { label: "Puan: Yüksekten Düşüğe", value: "rating_desc" }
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
      title: categoryRes.value?.data.name ?? "Kategori",
      description: `${categoryRes.value?.data.name ?? "Kategori"} ürünleri, filtreleme ve karşılaştırma.`
    });
    function toggleBrand(brandSlug) {
      selectedBrands.value = selectedBrands.value.includes(brandSlug) ? selectedBrands.value.filter((s) => s !== brandSlug) : [...selectedBrands.value, brandSlug];
      page.value = 1;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesBreadcrumbNav = _sfc_main$4;
      const _component_OrganismsFilterSidebar = _sfc_main$1;
      const _component_MoleculesEmptyState = _sfc_main$5;
      const _component_AtomsVButton = _sfc_main$6;
      const _component_OrganismsProductGrid = _sfc_main$7;
      const _component_MoleculesPaginationBar = _sfc_main$8;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_MoleculesBreadcrumbNav, {
        items: [{ label: "Ana Sayfa", to: "/" }, { label: unref(categoryRes)?.data.name ?? unref(slug) }]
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
      _push(`<div><h1>${ssrInterpolate(unref(categoryRes)?.data.name ?? "Kategori")}</h1>`);
      if (!unref(pending) && (unref(productsRes)?.data.length ?? 0) === 0) {
        _push(ssrRenderComponent(_component_MoleculesEmptyState, {
          title: "Ürün bulunamadı",
          description: "Seçili filtrelerle eşleşen ürün yok."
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
                    _push3(`Filtreleri Sıfırla`);
                  } else {
                    return [
                      createTextVNode("Filtreleri Sıfırla")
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
                    createTextVNode("Filtreleri Sıfırla")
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
          products: unref(productsRes)?.data ?? [],
          loading: unref(pending)
        }, null, _parent));
      }
      _push(ssrRenderComponent(_component_MoleculesPaginationBar, {
        page: unref(page),
        total: unref(productsRes)?.total ?? 0,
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
export {
  _sfc_main as default
};
//# sourceMappingURL=_slug_-BKNykGj9.js.map
