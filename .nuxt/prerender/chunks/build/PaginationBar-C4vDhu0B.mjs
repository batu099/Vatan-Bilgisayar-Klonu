import { _ as _sfc_main$2 } from './server.mjs';
import { defineComponent, computed, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PaginationBar",
  __ssrInlineRender: true,
  props: {
    page: {},
    total: {},
    pageSize: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVButton = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m-pagination" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AtomsVButton, {
        variant: "secondary",
        disabled: __props.page <= 1,
        onClick: ($event) => emit("change", __props.page - 1)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\xD6nceki`);
          } else {
            return [
              createTextVNode("\xD6nceki")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>${ssrInterpolate(__props.page)} / ${ssrInterpolate(unref(totalPages))}</span>`);
      _push(ssrRenderComponent(_component_AtomsVButton, {
        variant: "secondary",
        disabled: __props.page >= unref(totalPages),
        onClick: ($event) => emit("change", __props.page + 1)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Sonraki`);
          } else {
            return [
              createTextVNode("Sonraki")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/PaginationBar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=PaginationBar-C4vDhu0B.mjs.map
