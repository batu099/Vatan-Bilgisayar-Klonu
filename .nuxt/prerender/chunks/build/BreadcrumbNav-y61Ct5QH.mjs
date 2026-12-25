import { _ as __nuxt_component_0 } from './nuxt-link-mVHzFAsh.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BreadcrumbNav",
  __ssrInlineRender: true,
  props: {
    items: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        "aria-label": "Breadcrumb",
        class: "m-crumb"
      }, _attrs))}><!--[-->`);
      ssrRenderList(__props.items, (item, idx) => {
        _push(`<!--[-->`);
        if (item.to) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: item.to
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<span>${ssrInterpolate(item.label)}</span>`);
        }
        if (idx < __props.items.length - 1) {
          _push(`<span>/</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></nav>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/BreadcrumbNav.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=BreadcrumbNav-y61Ct5QH.mjs.map
