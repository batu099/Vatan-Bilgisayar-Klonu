import { _ as _sfc_main$3 } from "./FormField-BH9UJFnw.js";
import { _ as _sfc_main$4 } from "./VInput-BL3L4nwJ.js";
import { _ as _sfc_main$5 } from "../server.mjs";
import { _ as _sfc_main$2 } from "./VRating-jg26BAuy.js";
import { defineComponent, mergeProps, useSSRContext, ref, withCtx, isRef, unref, createVNode, createTextVNode, toDisplayString } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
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
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ReviewCard",
  __ssrInlineRender: true,
  props: {
    review: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AtomsVRating = _sfc_main$2;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "m-review" }, _attrs))}><header><strong>${ssrInterpolate(__props.review.userName)}</strong>`);
      _push(ssrRenderComponent(_component_AtomsVRating, {
        value: __props.review.rating
      }, null, _parent));
      _push(`</header><p>${ssrInterpolate(__props.review.comment)}</p></article>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/molecules/ReviewCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "yorumlarim",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    useToast();
    const reviews = ref([]);
    const productId = ref("prd-1");
    const rating = ref(5);
    const comment = ref("");
    function getDb() {
      return null;
    }
    async function removeReview(id) {
      const db = getDb();
      if (!db) return;
      await deleteDoc(doc(db, "reviews", id));
      reviews.value = reviews.value.filter((r) => r.id !== id);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MoleculesFormField = _sfc_main$3;
      const _component_AtomsVInput = _sfc_main$4;
      const _component_AtomsVButton = _sfc_main$5;
      const _component_MoleculesReviewCard = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><h1>Yorumlarım / Değerlendirmelerim</h1><form class="vtn-form-grid">`);
      _push(ssrRenderComponent(_component_MoleculesFormField, { label: "Ürün ID" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(productId),
              "onUpdate:modelValue": ($event) => isRef(productId) ? productId.value = $event : null
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(productId),
                "onUpdate:modelValue": ($event) => isRef(productId) ? productId.value = $event : null
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, { label: "Puan (1-5)" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(rating),
              "onUpdate:modelValue": ($event) => isRef(rating) ? rating.value = $event : null,
              type: "number"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(rating),
                "onUpdate:modelValue": ($event) => isRef(rating) ? rating.value = $event : null,
                type: "number"
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MoleculesFormField, { label: "Yorum" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AtomsVInput, {
              modelValue: unref(comment),
              "onUpdate:modelValue": ($event) => isRef(comment) ? comment.value = $event : null
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_AtomsVInput, {
                modelValue: unref(comment),
                "onUpdate:modelValue": ($event) => isRef(comment) ? comment.value = $event : null
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AtomsVButton, { type: "submit" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Yorum Ekle`);
          } else {
            return [
              createTextVNode("Yorum Ekle")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</form><div class="vtn-list"><!--[-->`);
      ssrRenderList(unref(reviews), (rev) => {
        _push(ssrRenderComponent(_component_MoleculesReviewCard, {
          key: rev.id,
          review: rev
        }, null, _parent));
      });
      _push(`<!--]--><!--[-->`);
      ssrRenderList(unref(reviews), (rev) => {
        _push(ssrRenderComponent(_component_AtomsVButton, {
          key: `del-${rev.id}`,
          variant: "ghost",
          onClick: ($event) => removeReview(rev.id)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Sil (${ssrInterpolate(rev.productId)}) `);
            } else {
              return [
                createTextVNode(" Sil (" + toDisplayString(rev.productId) + ") ", 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/hesabim/yorumlarim.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=yorumlarim-D23FTgba.js.map
