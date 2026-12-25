import { defineComponent, mergeProps, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "VImage",
  __ssrInlineRender: true,
  props: {
    src: {},
    alt: {},
    aspect: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<img${ssrRenderAttrs(mergeProps({
        src: __props.src,
        alt: __props.alt,
        class: "v-image",
        style: { aspectRatio: (_a = __props.aspect) != null ? _a : "4 / 3" },
        loading: "lazy"
      }, _attrs))}>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/atoms/VImage.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=VImage-Dqq33nCs.mjs.map
