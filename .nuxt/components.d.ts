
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


export const AtomsVBadge: typeof import("../components/atoms/VBadge.vue")['default']
export const AtomsVButton: typeof import("../components/atoms/VButton.vue")['default']
export const AtomsVCheckbox: typeof import("../components/atoms/VCheckbox.vue")['default']
export const AtomsVDivider: typeof import("../components/atoms/VDivider.vue")['default']
export const AtomsVIcon: typeof import("../components/atoms/VIcon.vue")['default']
export const AtomsVImage: typeof import("../components/atoms/VImage.vue")['default']
export const AtomsVInput: typeof import("../components/atoms/VInput.vue")['default']
export const AtomsVLabel: typeof import("../components/atoms/VLabel.vue")['default']
export const AtomsVLink: typeof import("../components/atoms/VLink.vue")['default']
export const AtomsVPrice: typeof import("../components/atoms/VPrice.vue")['default']
export const AtomsVRating: typeof import("../components/atoms/VRating.vue")['default']
export const AtomsVSelect: typeof import("../components/atoms/VSelect.vue")['default']
export const AtomsVSkeleton: typeof import("../components/atoms/VSkeleton.vue")['default']
export const AtomsVSpinner: typeof import("../components/atoms/VSpinner.vue")['default']
export const AtomsVTag: typeof import("../components/atoms/VTag.vue")['default']
export const MoleculesBrandTile: typeof import("../components/molecules/BrandTile.vue")['default']
export const MoleculesBreadcrumbNav: typeof import("../components/molecules/BreadcrumbNav.vue")['default']
export const MoleculesCartItemRow: typeof import("../components/molecules/CartItemRow.vue")['default']
export const MoleculesCategoryPill: typeof import("../components/molecules/CategoryPill.vue")['default']
export const MoleculesEmptyState: typeof import("../components/molecules/EmptyState.vue")['default']
export const MoleculesFormField: typeof import("../components/molecules/FormField.vue")['default']
export const MoleculesPaginationBar: typeof import("../components/molecules/PaginationBar.vue")['default']
export const MoleculesProductPriceBox: typeof import("../components/molecules/ProductPriceBox.vue")['default']
export const MoleculesQuantitySelector: typeof import("../components/molecules/QuantitySelector.vue")['default']
export const MoleculesReviewCard: typeof import("../components/molecules/ReviewCard.vue")['default']
export const MoleculesSearchBar: typeof import("../components/molecules/SearchBar.vue")['default']
export const MoleculesVariantSelector: typeof import("../components/molecules/VariantSelector.vue")['default']
export const OrganismsFilterSidebar: typeof import("../components/organisms/FilterSidebar.vue")['default']
export const OrganismsHeroCarousel: typeof import("../components/organisms/HeroCarousel.vue")['default']
export const OrganismsMiniCartDrawer: typeof import("../components/organisms/MiniCartDrawer.vue")['default']
export const OrganismsMobileMenuDrawer: typeof import("../components/organisms/MobileMenuDrawer.vue")['default']
export const OrganismsProductGrid: typeof import("../components/organisms/ProductGrid.vue")['default']
export const OrganismsQuickViewModal: typeof import("../components/organisms/QuickViewModal.vue")['default']
export const OrganismsSiteFooter: typeof import("../components/organisms/SiteFooter.vue")['default']
export const OrganismsSiteHeader: typeof import("../components/organisms/SiteHeader.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAtomsVBadge: LazyComponent<typeof import("../components/atoms/VBadge.vue")['default']>
export const LazyAtomsVButton: LazyComponent<typeof import("../components/atoms/VButton.vue")['default']>
export const LazyAtomsVCheckbox: LazyComponent<typeof import("../components/atoms/VCheckbox.vue")['default']>
export const LazyAtomsVDivider: LazyComponent<typeof import("../components/atoms/VDivider.vue")['default']>
export const LazyAtomsVIcon: LazyComponent<typeof import("../components/atoms/VIcon.vue")['default']>
export const LazyAtomsVImage: LazyComponent<typeof import("../components/atoms/VImage.vue")['default']>
export const LazyAtomsVInput: LazyComponent<typeof import("../components/atoms/VInput.vue")['default']>
export const LazyAtomsVLabel: LazyComponent<typeof import("../components/atoms/VLabel.vue")['default']>
export const LazyAtomsVLink: LazyComponent<typeof import("../components/atoms/VLink.vue")['default']>
export const LazyAtomsVPrice: LazyComponent<typeof import("../components/atoms/VPrice.vue")['default']>
export const LazyAtomsVRating: LazyComponent<typeof import("../components/atoms/VRating.vue")['default']>
export const LazyAtomsVSelect: LazyComponent<typeof import("../components/atoms/VSelect.vue")['default']>
export const LazyAtomsVSkeleton: LazyComponent<typeof import("../components/atoms/VSkeleton.vue")['default']>
export const LazyAtomsVSpinner: LazyComponent<typeof import("../components/atoms/VSpinner.vue")['default']>
export const LazyAtomsVTag: LazyComponent<typeof import("../components/atoms/VTag.vue")['default']>
export const LazyMoleculesBrandTile: LazyComponent<typeof import("../components/molecules/BrandTile.vue")['default']>
export const LazyMoleculesBreadcrumbNav: LazyComponent<typeof import("../components/molecules/BreadcrumbNav.vue")['default']>
export const LazyMoleculesCartItemRow: LazyComponent<typeof import("../components/molecules/CartItemRow.vue")['default']>
export const LazyMoleculesCategoryPill: LazyComponent<typeof import("../components/molecules/CategoryPill.vue")['default']>
export const LazyMoleculesEmptyState: LazyComponent<typeof import("../components/molecules/EmptyState.vue")['default']>
export const LazyMoleculesFormField: LazyComponent<typeof import("../components/molecules/FormField.vue")['default']>
export const LazyMoleculesPaginationBar: LazyComponent<typeof import("../components/molecules/PaginationBar.vue")['default']>
export const LazyMoleculesProductPriceBox: LazyComponent<typeof import("../components/molecules/ProductPriceBox.vue")['default']>
export const LazyMoleculesQuantitySelector: LazyComponent<typeof import("../components/molecules/QuantitySelector.vue")['default']>
export const LazyMoleculesReviewCard: LazyComponent<typeof import("../components/molecules/ReviewCard.vue")['default']>
export const LazyMoleculesSearchBar: LazyComponent<typeof import("../components/molecules/SearchBar.vue")['default']>
export const LazyMoleculesVariantSelector: LazyComponent<typeof import("../components/molecules/VariantSelector.vue")['default']>
export const LazyOrganismsFilterSidebar: LazyComponent<typeof import("../components/organisms/FilterSidebar.vue")['default']>
export const LazyOrganismsHeroCarousel: LazyComponent<typeof import("../components/organisms/HeroCarousel.vue")['default']>
export const LazyOrganismsMiniCartDrawer: LazyComponent<typeof import("../components/organisms/MiniCartDrawer.vue")['default']>
export const LazyOrganismsMobileMenuDrawer: LazyComponent<typeof import("../components/organisms/MobileMenuDrawer.vue")['default']>
export const LazyOrganismsProductGrid: LazyComponent<typeof import("../components/organisms/ProductGrid.vue")['default']>
export const LazyOrganismsQuickViewModal: LazyComponent<typeof import("../components/organisms/QuickViewModal.vue")['default']>
export const LazyOrganismsSiteFooter: LazyComponent<typeof import("../components/organisms/SiteFooter.vue")['default']>
export const LazyOrganismsSiteHeader: LazyComponent<typeof import("../components/organisms/SiteHeader.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
