import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "VPrice",
  __ssrInlineRender: true,
  props: {
    amount: {},
    oldAmount: {}
  },
  setup(__props) {
    const props = __props;
    const formatted = computed(
      () => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(props.amount)
    );
    const formattedOld = computed(
      () => props.oldAmount ? new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(props.oldAmount) : ""
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({ class: "v-price" }, _attrs))}><strong>${ssrInterpolate(unref(formatted))}</strong>`);
      if (__props.oldAmount && __props.oldAmount > __props.amount) {
        _push(`<s>${ssrInterpolate(unref(formattedOld))}</s>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VPrice.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=VPrice-Cs9boD1X.mjs.map
