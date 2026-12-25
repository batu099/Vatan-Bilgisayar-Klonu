import { _ as _sfc_main$1 } from "./FormField-BH9UJFnw.js";
import { _ as _sfc_main$2 } from "./VInput-BL3L4nwJ.js";
import { _ as _sfc_main$3 } from "../server.mjs";
import { defineComponent, ref, reactive, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseEqual } from "vue/server-renderer";
import "firebase/firestore";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { u as useCart } from "./useCart-DmcYX31V.js";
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
function useFormValidation() {
  function validateAuth(input, isRegister = false) {
    const errors = {};
    if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      errors.email = "Geçerli bir e-posta adresi girin.";
    }
    if (input.password.length < 6) {
      errors.password = "Şifre en az 6 karakter olmalıdır.";
    }
    if (isRegister && (!input.displayName || input.displayName.trim().length < 2)) {
      errors.displayName = "Ad soyad en az 2 karakter olmalıdır.";
    }
    return errors;
  }
  function validateAddress(input) {
    const errors = {};
    if (!input.title.trim()) errors.title = "Adres başlığı zorunludur.";
    if (!input.fullName.trim()) errors.fullName = "Ad soyad zorunludur.";
    if (!/^[0-9+\s()-]{10,15}$/.test(input.phone.trim())) {
      errors.phone = "Geçerli bir telefon numarası girin.";
    }
    if (!input.city.trim()) errors.city = "İl seçin.";
    if (!input.district.trim()) errors.district = "İlçe girin.";
    if (input.streetLine.trim().length < 5) errors.streetLine = "Açık adres en az 5 karakter olmalıdır.";
    return errors;
  }
  function validatePayment(input) {
    const errors = {};
    const digits = input.cardNumber.replace(/\s+/g, "");
    if (input.cardHolder.trim().length < 3) errors.cardHolder = "Kart üzerindeki ad zorunludur.";
    if (!/^\d{16}$/.test(digits)) errors.cardNumber = "Kart numarası 16 haneli olmalıdır.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(input.expiry.trim())) {
      errors.expiry = "SKT AA/YY formatında olmalıdır.";
    }
    if (!/^\d{3,4}$/.test(input.cvv.trim())) errors.cvv = "CVV 3 veya 4 haneli olmalıdır.";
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
      district: "Nilüfer",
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
      const _component_AtomsVButton = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "vtn-checkout-box" }, _attrs))}>`);
      if (unref(step) === 1) {
        _push(`<form><h2>Adres Bilgileri</h2>`);
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "Adres Başlığı",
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
          label: "İl",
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
          label: "İlçe",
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
          label: "Açık Adres",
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
              _push2(`Kargo Adımına Geç`);
            } else {
              return [
                createTextVNode("Kargo Adımına Geç")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</form>`);
      } else if (unref(step) === 2) {
        _push(`<div><h2>Kargo Seçimi</h2><label><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(shippingMethod), "standart")) ? " checked" : ""} type="radio" value="standart"> Standart Kargo</label><label><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(shippingMethod), "hizli")) ? " checked" : ""} type="radio" value="hizli"> Hızlı Teslimat</label><label><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(shippingMethod), "magaza_teslim")) ? " checked" : ""} type="radio" value="magaza_teslim"> Mağazadan Teslim</label>`);
        _push(ssrRenderComponent(_component_AtomsVButton, { onClick: nextStep }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Ödeme Adımına Geç`);
            } else {
              return [
                createTextVNode("Ödeme Adımına Geç")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<form><h2>Ödeme (Simülasyon)</h2>`);
        _push(ssrRenderComponent(_component_MoleculesFormField, {
          label: "Kart Üzerindeki Ad",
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
          label: "Kart Numarası",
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
              _push2(`Siparişi Tamamla`);
            } else {
              return [
                createTextVNode("Siparişi Tamamla")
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
export {
  _sfc_main as default
};
//# sourceMappingURL=odeme-HL5bH9NG.js.map
