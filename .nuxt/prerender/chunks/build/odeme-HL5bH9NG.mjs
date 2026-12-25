import { _ as _sfc_main$1 } from './FormField-BH9UJFnw.mjs';
import { _ as _sfc_main$2 } from './VInput-BL3L4nwJ.mjs';
import { _ as _sfc_main$2$1 } from './server.mjs';
import { defineComponent, ref, reactive, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseEqual } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/server-renderer/index.mjs';
import { u as useCart } from './useCart-DmcYX31V.mjs';
import { u as useAuth } from './useAuth-C-4IBHe_.mjs';
import { u as useToast } from './useToast-BXdiueCd.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/h3/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ufo/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/destr/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/node-mock-http/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unstorage/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unstorage/drivers/fs.mjs';
import 'file:///C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/ohash/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/klona/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/defu/dist/defu.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/scule/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/pathe/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unhead/dist/server.mjs';
import 'node:async_hooks';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/devalue/index.js';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unhead/dist/plugins.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unhead/dist/utils.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/unctx/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue-router/vue-router.node.mjs';
import './favorites-D_sdnamA.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';

function useFormValidation() {
  function validateAuth(input, isRegister = false) {
    const errors = {};
    if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      errors.email = "Ge\xE7erli bir e-posta adresi girin.";
    }
    if (input.password.length < 6) {
      errors.password = "\u015Eifre en az 6 karakter olmal\u0131d\u0131r.";
    }
    if (isRegister && (!input.displayName || input.displayName.trim().length < 2)) {
      errors.displayName = "Ad soyad en az 2 karakter olmal\u0131d\u0131r.";
    }
    return errors;
  }
  function validateAddress(input) {
    const errors = {};
    if (!input.title.trim()) errors.title = "Adres ba\u015Fl\u0131\u011F\u0131 zorunludur.";
    if (!input.fullName.trim()) errors.fullName = "Ad soyad zorunludur.";
    if (!/^[0-9+\s()-]{10,15}$/.test(input.phone.trim())) {
      errors.phone = "Ge\xE7erli bir telefon numaras\u0131 girin.";
    }
    if (!input.city.trim()) errors.city = "\u0130l se\xE7in.";
    if (!input.district.trim()) errors.district = "\u0130l\xE7e girin.";
    if (input.streetLine.trim().length < 5) errors.streetLine = "A\xE7\u0131k adres en az 5 karakter olmal\u0131d\u0131r.";
    return errors;
  }
  function validatePayment(input) {
    const errors = {};
    const digits = input.cardNumber.replace(/\s+/g, "");
    if (input.cardHolder.trim().length < 3) errors.cardHolder = "Kart \xFCzerindeki ad zorunludur.";
    if (!/^\d{16}$/.test(digits)) errors.cardNumber = "Kart numaras\u0131 16 haneli olmal\u0131d\u0131r.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(input.expiry.trim())) {
      errors.expiry = "SKT AA/YY format\u0131nda olmal\u0131d\u0131r.";
    }
    if (!/^\d{3,4}$/.test(input.cvv.trim())) errors.cvv = "CVV 3 veya 4 haneli olmal\u0131d\u0131r.";
    return errors;
  }
  return {
    validateAuth,
    validateAddress,
    validatePayment
  };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "odeme",
  __ssrInlineRender: true,
  setup(__props) {
    useCart();
    useAuth();
    useToast();
    const validator = useFormValidation();
    const step = ref(1);
    const errors = ref({});
    const address = reactive({
      title: "Ev",
      fullName: "",
      phone: "",
      city: "Bursa",
      district: "Nil\xFCfer",
      streetLine: ""
    });
    const shippingMethod = ref("standart");
    const payment = reactive({
      cardHolder: "",
      cardNumber: "",
      expiry: "",
      cvv: ""
    });
    function nextStep() {
      if (step.value === 1) {
        errors.value = validator.validateAddress(address);
        if (Object.keys(errors.value).length === 0) step.value = 2;
        return;
      }
      if (step.value === 2) {
        step.value = 3;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesFormField = _sfc_main$1;
      const _component_AtomsVInput = _sfc_main$2;
      const _component_AtomsVButton = _sfc_main$2$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-checkout-box" }, _attrs))}>`);
      if (unref(step) === 1) {
        _push(`<form><h2>Adres Bilgileri</h2>`);
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "Adres Ba\u015Fl\u0131\u011F\u0131",
          error: unref(errors).title
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(address).title,
                "onUpdate:modelValue": ($event) => unref(address).title = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(address).title,
                  "onUpdate:modelValue": ($event) => unref(address).title = $event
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
                modelValue: unref(address).fullName,
                "onUpdate:modelValue": ($event) => unref(address).fullName = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(address).fullName,
                  "onUpdate:modelValue": ($event) => unref(address).fullName = $event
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
                modelValue: unref(address).phone,
                "onUpdate:modelValue": ($event) => unref(address).phone = $event,
                type: "tel"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(address).phone,
                  "onUpdate:modelValue": ($event) => unref(address).phone = $event,
                  type: "tel"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "\u0130l",
          error: unref(errors).city
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(address).city,
                "onUpdate:modelValue": ($event) => unref(address).city = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(address).city,
                  "onUpdate:modelValue": ($event) => unref(address).city = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "\u0130l\xE7e",
          error: unref(errors).district
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(address).district,
                "onUpdate:modelValue": ($event) => unref(address).district = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(address).district,
                  "onUpdate:modelValue": ($event) => unref(address).district = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "A\xE7\u0131k Adres",
          error: unref(errors).streetLine
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(address).streetLine,
                "onUpdate:modelValue": ($event) => unref(address).streetLine = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(address).streetLine,
                  "onUpdate:modelValue": ($event) => unref(address).streetLine = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_AtomsVButton, { type: "submit" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Kargo Ad\u0131m\u0131na Ge\xE7`);
            } else {
              return [
                createTextVNode("Kargo Ad\u0131m\u0131na Ge\xE7")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</form>`);
      } else if (unref(step) === 2) {
        _push(`<div><h2>Kargo Se\xE7imi</h2><label><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(shippingMethod), "standart")) ? " checked" : ""} type="radio" value="standart"> Standart Kargo</label><label><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(shippingMethod), "hizli")) ? " checked" : ""} type="radio" value="hizli"> H\u0131zl\u0131 Teslimat</label><label><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(shippingMethod), "magaza_teslim")) ? " checked" : ""} type="radio" value="magaza_teslim"> Ma\u011Fazadan Teslim</label>`);
        _push(ssrRenderComponent(_component_AtomsVButton, { onClick: nextStep }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\xD6deme Ad\u0131m\u0131na Ge\xE7`);
            } else {
              return [
                createTextVNode("\xD6deme Ad\u0131m\u0131na Ge\xE7")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<form><h2>\xD6deme (Sim\xFClasyon)</h2>`);
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "Kart \xDCzerindeki Ad",
          error: unref(errors).cardHolder
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(payment).cardHolder,
                "onUpdate:modelValue": ($event) => unref(payment).cardHolder = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(payment).cardHolder,
                  "onUpdate:modelValue": ($event) => unref(payment).cardHolder = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "Kart Numaras\u0131",
          error: unref(errors).cardNumber
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(payment).cardNumber,
                "onUpdate:modelValue": ($event) => unref(payment).cardNumber = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(payment).cardNumber,
                  "onUpdate:modelValue": ($event) => unref(payment).cardNumber = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "SKT (AA/YY)",
          error: unref(errors).expiry
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(payment).expiry,
                "onUpdate:modelValue": ($event) => unref(payment).expiry = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(payment).expiry,
                  "onUpdate:modelValue": ($event) => unref(payment).expiry = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "CVV",
          error: unref(errors).cvv
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_AtomsVInput, {
                modelValue: unref(payment).cvv,
                "onUpdate:modelValue": ($event) => unref(payment).cvv = $event
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_AtomsVInput, {
                  modelValue: unref(payment).cvv,
                  "onUpdate:modelValue": ($event) => unref(payment).cvv = $event
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_AtomsVButton, { type: "submit" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Sipari\u015Fi Tamamla`);
            } else {
              return [
                createTextVNode("Sipari\u015Fi Tamamla")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</form>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/odeme.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=odeme-HL5bH9NG.mjs.map
