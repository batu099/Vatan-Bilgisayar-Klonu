import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "VRating",
  __ssrInlineRender: true,
  props: {
    value: {},
    count: {}
  },
  setup(__props) {
    const props = __props;
    const stars = computed(() => Math.round(Math.min(5, Math.max(0, props.value))));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({ class: "v-rating" }, _attrs))}><span>${ssrInterpolate("\u2605".repeat(unref(stars)) + "\u2606".repeat(5 - unref(stars)))}</span>`);
      if (typeof __props.count === "number") {
        _push(`<small>(${ssrInterpolate(__props.count)})</small>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VRating.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=VRating-jg26BAuy.mjs.map
