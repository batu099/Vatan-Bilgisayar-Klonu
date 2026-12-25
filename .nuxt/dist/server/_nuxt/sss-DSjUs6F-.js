import { defineComponent, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
import { u as useSeoMeta } from "./v3-CE_5UHGJ.js";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@unhead/vue/dist/index.mjs";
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
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "sss",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({ title: "SSS / Yardım", description: "Sık sorulan sorular ve simülasyon notları." });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-container" }, _attrs))}><h1>Sık Sorulan Sorular</h1><h3>Ödeme ve kargo gerçek mi?</h3><p>Hayır; ödeme, kargo ve stok adımları eğitim gereksinimleri doğrultusunda simüle edilmiştir.</p></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/sss.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=sss-DSjUs6F-.js.map
