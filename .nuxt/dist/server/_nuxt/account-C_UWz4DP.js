import { _ as _sfc_main$1, a as __nuxt_component_1 } from "./SiteFooter-B-zWZyOD.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-mVHzFAsh.js";
import { defineComponent, mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { u as useAuth } from "./useAuth-C-4IBHe_.js";
import "./VInput-BL3L4nwJ.js";
import "../server.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "./useToast-BXdiueCd.js";
import "firebase/firestore";
import "firebase/auth";
import "./catalog-qNH8fvcg.js";
import "./favorites-D_sdnamA.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "account",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_OrganismsSiteHeader = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_OrganismsSiteFooter = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-shell" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_OrganismsSiteHeader, null, null, _parent));
      _push(`<div class="vtn-account-grid"><aside class="vtn-account-nav">`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/hesabim" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Profilim`);
          } else {
            return [
              createTextVNode("Profilim")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/hesabim/siparisler" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Siparişlerim`);
          } else {
            return [
              createTextVNode("Siparişlerim")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/hesabim/adreslerim" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Adreslerim`);
          } else {
            return [
              createTextVNode("Adreslerim")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/hesabim/favorilerim" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Favorilerim`);
          } else {
            return [
              createTextVNode("Favorilerim")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/hesabim/yorumlarim" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Yorumlarım`);
          } else {
            return [
              createTextVNode("Yorumlarım")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button">Çıkış Yap</button></aside><main class="vtn-account-content">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main></div>`);
      _push(ssrRenderComponent(_component_OrganismsSiteFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/account.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=account-C_UWz4DP.js.map
