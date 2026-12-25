import { _ as _sfc_main$1 } from "./FormField-BH9UJFnw.js";
import { _ as _sfc_main$2 } from "./VInput-BL3L4nwJ.js";
import { _ as _sfc_main$3 } from "../server.mjs";
import { defineComponent, ref, withCtx, isRef, unref, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { u as useAuth } from "./useAuth-C-4IBHe_.js";
import { u as useToast } from "./useToast-BXdiueCd.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs";
import "vue-router";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs";
import "./favorites-D_sdnamA.js";
import "firebase/firestore";
import "firebase/auth";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "sifremi-unuttum",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    useToast();
    const email = ref("");
    const sent = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesFormField = _sfc_main$1;
      const _component_AtomsVInput = _sfc_main$2;
      const _component_AtomsVButton = _sfc_main$3;
      _push(`<form${ssrRenderAttrs(_attrs)}><h1>Şifre Sıfırlama</h1>`);
      _push(ssrRenderComponent(_component_MoleculesFormField, { label: "E-posta" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(email),
              "onUpdate:modelValue": ($event) => isRef(email) ? email.value = $event : null,
              type: "email"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(email),
                "onUpdate:modelValue": ($event) => isRef(email) ? email.value = $event : null,
                type: "email"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AtomsVButton, { type: "submit" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Bağlantı Gönder`);
          } else {
            return [
              createTextVNode("Bağlantı Gönder")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(sent)) {
        _push(`<p>E-posta kutunuzu kontrol edin.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/sifremi-unuttum.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=sifremi-unuttum-Ct3lRxp6.js.map
