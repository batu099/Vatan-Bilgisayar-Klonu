import { _ as _sfc_main$1 } from './VImage-Dqq33nCs.mjs';
import { _ as _sfc_main$2 } from './VPrice-Cs9boD1X.mjs';
import { _ as _sfc_main$2$1 } from './server.mjs';
import { defineComponent, resolveComponent, mergeProps, withCtx, createTextVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CartItemRow",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  emits: ["changeQty", "remove"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVImage = _sfc_main$1;
      const _component_AtomsVPrice = _sfc_main$2;
      const _component_QuantitySelector = resolveComponent("QuantitySelector");
      const _component_AtomsVButton = _sfc_main$2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m-cart-row" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AtomsVImage, {
        src: __props.item.image,
        alt: __props.item.title,
        aspect: "1 / 1"
      }, null, _parent));
      _push(`<div><p>${ssrInterpolate(__props.item.title)}</p>`);
      _push(ssrRenderComponent(_component_AtomsVPrice, {
        amount: __props.item.unitPrice
      }, null, _parent));
      _push(ssrRenderComponent(_component_QuantitySelector, {
        "model-value": __props.item.quantity,
        "onUpdate:modelValue": ($event) => emit("changeQty", $event)
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_AtomsVButton, {
        variant: "ghost",
        onClick: ($event) => emit("remove")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Sil`);
          } else {
            return [
              createTextVNode("Sil")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/CartItemRow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=CartItemRow-BBJ0lBUI.mjs.map
