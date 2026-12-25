
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T

interface _GlobalComponents {
  AtomsVBadge: typeof import("../../components/atoms/VBadge.vue")['default']
  AtomsVButton: typeof import("../../components/atoms/VButton.vue")['default']
  AtomsVCheckbox: typeof import("../../components/atoms/VCheckbox.vue")['default']
  AtomsVDivider: typeof import("../../components/atoms/VDivider.vue")['default']
  AtomsVIcon: typeof import("../../components/atoms/VIcon.vue")['default']
  AtomsVImage: typeof import("../../components/atoms/VImage.vue")['default']
  AtomsVInput: typeof import("../../components/atoms/VInput.vue")['default']
  AtomsVLabel: typeof import("../../components/atoms/VLabel.vue")['default']
  AtomsVLink: typeof import("../../components/atoms/VLink.vue")['default']
  AtomsVPrice: typeof import("../../components/atoms/VPrice.vue")['default']
  AtomsVRating: typeof import("../../components/atoms/VRating.vue")['default']
  AtomsVSelect: typeof import("../../components/atoms/VSelect.vue")['default']
  AtomsVSkeleton: typeof import("../../components/atoms/VSkeleton.vue")['default']
  AtomsVSpinner: typeof import("../../components/atoms/VSpinner.vue")['default']
  AtomsVTag: typeof import("../../components/atoms/VTag.vue")['default']
  MoleculesBrandTile: typeof import("../../components/molecules/BrandTile.vue")['default']
  MoleculesBreadcrumbNav: typeof import("../../components/molecules/BreadcrumbNav.vue")['default']
  MoleculesCartItemRow: typeof import("../../components/molecules/CartItemRow.vue")['default']
  MoleculesCategoryPill: typeof import("../../components/molecules/CategoryPill.vue")['default']
  MoleculesEmptyState: typeof import("../../components/molecules/EmptyState.vue")['default']
  MoleculesFormField: typeof import("../../components/molecules/FormField.vue")['default']
  MoleculesPaginationBar: typeof import("../../components/molecules/PaginationBar.vue")['default']
  MoleculesProductPriceBox: typeof import("../../components/molecules/ProductPriceBox.vue")['default']
  MoleculesQuantitySelector: typeof import("../../components/molecules/QuantitySelector.vue")['default']
  MoleculesReviewCard: typeof import("../../components/molecules/ReviewCard.vue")['default']
  MoleculesSearchBar: typeof import("../../components/molecules/SearchBar.vue")['default']
  MoleculesVariantSelector: typeof import("../../components/molecules/VariantSelector.vue")['default']
  OrganismsFilterSidebar: typeof import("../../components/organisms/FilterSidebar.vue")['default']
  OrganismsHeroCarousel: typeof import("../../components/organisms/HeroCarousel.vue")['default']
  OrganismsMiniCartDrawer: typeof import("../../components/organisms/MiniCartDrawer.vue")['default']
  OrganismsMobileMenuDrawer: typeof import("../../components/organisms/MobileMenuDrawer.vue")['default']
  OrganismsProductGrid: typeof import("../../components/organisms/ProductGrid.vue")['default']
  OrganismsQuickViewModal: typeof import("../../components/organisms/QuickViewModal.vue")['default']
  OrganismsSiteFooter: typeof import("../../components/organisms/SiteFooter.vue")['default']
  OrganismsSiteHeader: typeof import("../../components/organisms/SiteHeader.vue")['default']
  NuxtWelcome: typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtImg: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtPage: typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyAtomsVBadge: LazyComponent<typeof import("../../components/atoms/VBadge.vue")['default']>
  LazyAtomsVButton: LazyComponent<typeof import("../../components/atoms/VButton.vue")['default']>
  LazyAtomsVCheckbox: LazyComponent<typeof import("../../components/atoms/VCheckbox.vue")['default']>
  LazyAtomsVDivider: LazyComponent<typeof import("../../components/atoms/VDivider.vue")['default']>
  LazyAtomsVIcon: LazyComponent<typeof import("../../components/atoms/VIcon.vue")['default']>
  LazyAtomsVImage: LazyComponent<typeof import("../../components/atoms/VImage.vue")['default']>
  LazyAtomsVInput: LazyComponent<typeof import("../../components/atoms/VInput.vue")['default']>
  LazyAtomsVLabel: LazyComponent<typeof import("../../components/atoms/VLabel.vue")['default']>
  LazyAtomsVLink: LazyComponent<typeof import("../../components/atoms/VLink.vue")['default']>
  LazyAtomsVPrice: LazyComponent<typeof import("../../components/atoms/VPrice.vue")['default']>
  LazyAtomsVRating: LazyComponent<typeof import("../../components/atoms/VRating.vue")['default']>
  LazyAtomsVSelect: LazyComponent<typeof import("../../components/atoms/VSelect.vue")['default']>
  LazyAtomsVSkeleton: LazyComponent<typeof import("../../components/atoms/VSkeleton.vue")['default']>
  LazyAtomsVSpinner: LazyComponent<typeof import("../../components/atoms/VSpinner.vue")['default']>
  LazyAtomsVTag: LazyComponent<typeof import("../../components/atoms/VTag.vue")['default']>
  LazyMoleculesBrandTile: LazyComponent<typeof import("../../components/molecules/BrandTile.vue")['default']>
  LazyMoleculesBreadcrumbNav: LazyComponent<typeof import("../../components/molecules/BreadcrumbNav.vue")['default']>
  LazyMoleculesCartItemRow: LazyComponent<typeof import("../../components/molecules/CartItemRow.vue")['default']>
  LazyMoleculesCategoryPill: LazyComponent<typeof import("../../components/molecules/CategoryPill.vue")['default']>
  LazyMoleculesEmptyState: LazyComponent<typeof import("../../components/molecules/EmptyState.vue")['default']>
  LazyMoleculesFormField: LazyComponent<typeof import("../../components/molecules/FormField.vue")['default']>
  LazyMoleculesPaginationBar: LazyComponent<typeof import("../../components/molecules/PaginationBar.vue")['default']>
  LazyMoleculesProductPriceBox: LazyComponent<typeof import("../../components/molecules/ProductPriceBox.vue")['default']>
  LazyMoleculesQuantitySelector: LazyComponent<typeof import("../../components/molecules/QuantitySelector.vue")['default']>
  LazyMoleculesReviewCard: LazyComponent<typeof import("../../components/molecules/ReviewCard.vue")['default']>
  LazyMoleculesSearchBar: LazyComponent<typeof import("../../components/molecules/SearchBar.vue")['default']>
  LazyMoleculesVariantSelector: LazyComponent<typeof import("../../components/molecules/VariantSelector.vue")['default']>
  LazyOrganismsFilterSidebar: LazyComponent<typeof import("../../components/organisms/FilterSidebar.vue")['default']>
  LazyOrganismsHeroCarousel: LazyComponent<typeof import("../../components/organisms/HeroCarousel.vue")['default']>
  LazyOrganismsMiniCartDrawer: LazyComponent<typeof import("../../components/organisms/MiniCartDrawer.vue")['default']>
  LazyOrganismsMobileMenuDrawer: LazyComponent<typeof import("../../components/organisms/MobileMenuDrawer.vue")['default']>
  LazyOrganismsProductGrid: LazyComponent<typeof import("../../components/organisms/ProductGrid.vue")['default']>
  LazyOrganismsQuickViewModal: LazyComponent<typeof import("../../components/organisms/QuickViewModal.vue")['default']>
  LazyOrganismsSiteFooter: LazyComponent<typeof import("../../components/organisms/SiteFooter.vue")['default']>
  LazyOrganismsSiteHeader: LazyComponent<typeof import("../../components/organisms/SiteHeader.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
