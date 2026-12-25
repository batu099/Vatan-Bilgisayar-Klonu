import { _ as _sfc_main$1 } from "./FormField-BH9UJFnw.js";
import { _ as _sfc_main$2 } from "./VInput-BL3L4nwJ.js";
import { _ as _sfc_main$3 } from "../server.mjs";
import { defineComponent, ref, reactive, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { deleteDoc, doc } from "firebase/firestore";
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
import "firebase/auth";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "adreslerim",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    const toast = useToast();
    const addresses = ref([]);
    const errors = ref({});
    const form = reactive({
      title: "",
      fullName: "",
      phone: "",
      city: "Bursa",
      district: "",
      streetLine: ""
    });
    function getDb() {
      return null;
    }
    async function removeAddress(id) {
      const db = getDb();
      if (!db) return;
      await deleteDoc(doc(db, "addresses", id));
      addresses.value = addresses.value.filter((a) => a.id !== id);
      toast.show("Adres silindi.");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesFormField = _sfc_main$1;
      const _component_AtomsVInput = _sfc_main$2;
      const _component_AtomsVButton = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Adreslerim</h1><form class="vtn-form-grid">`);
      _push(ssrRenderComponent(_component_MoleculesFormField, {
        label: "Başlık",
        error: unref(errors).title
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(form).title,
              "onUpdate:modelValue": ($event) => unref(form).title = $event
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(form).title,
                "onUpdate:modelValue": ($event) => unref(form).title = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, {
        label: "Ad Soyad",
        error: unref(errors).fullName
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(form).fullName,
              "onUpdate:modelValue": ($event) => unref(form).fullName = $event
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(form).fullName,
                "onUpdate:modelValue": ($event) => unref(form).fullName = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, {
        label: "Telefon",
        error: unref(errors).phone
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(form).phone,
              "onUpdate:modelValue": ($event) => unref(form).phone = $event,
              type: "tel"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(form).phone,
                "onUpdate:modelValue": ($event) => unref(form).phone = $event,
                type: "tel"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, {
        label: "İl",
        error: unref(errors).city
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(form).city,
              "onUpdate:modelValue": ($event) => unref(form).city = $event
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(form).city,
                "onUpdate:modelValue": ($event) => unref(form).city = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, {
        label: "İlçe",
        error: unref(errors).district
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(form).district,
              "onUpdate:modelValue": ($event) => unref(form).district = $event
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(form).district,
                "onUpdate:modelValue": ($event) => unref(form).district = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, {
        label: "Açık Adres",
        error: unref(errors).streetLine
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(form).streetLine,
              "onUpdate:modelValue": ($event) => unref(form).streetLine = $event
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(form).streetLine,
                "onUpdate:modelValue": ($event) => unref(form).streetLine = $event
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AtomsVButton, { type: "submit" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Adres Ekle`);
          } else {
            return [
              createTextVNode("Adres Ekle")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</form><div class="vtn-list"><!--[-->`);
      ssrRenderList(unref(addresses), (addr) => {
        _push(`<article class="vtn-card-row"><div><strong>${ssrInterpolate(addr.title)}</strong> — ${ssrInterpolate(addr.fullName)} (${ssrInterpolate(addr.phone)}) <p>${ssrInterpolate(addr.streetLine)}, ${ssrInterpolate(addr.district)} / ${ssrInterpolate(addr.city)}</p></div>`);
        _push(ssrRenderComponent(_component_AtomsVButton, {
          variant: "danger",
          onClick: ($event) => removeAddress(addr.id)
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
          _: 2
        }, _parent));
        _push(`</article>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/hesabim/adreslerim.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=adreslerim-DBZcxPcw.js.map
