// Section landing page data for the 5 main service categories:
// Strip Out, Make Good, Handover, Remediation, Roofing, Racking

import buildingRemediationHero from "@/assets/services/building-remediation-melbourne-shotcrete.jpg";
import buildingRemediationHeroMobile from "@/assets/services/building-remediation-melbourne-shotcrete-mobile.jpg";
import stripOutHero from "@/assets/services/commercial-industrial-strip-out-melbourne.jpg";
import stripOutHeroMobile from "@/assets/services/commercial-industrial-strip-out-melbourne-mobile.jpg";
import makeGoodHero from "@/assets/services/melbourne-warehouse-make-good-hero.jpg";
import makeGoodHeroMobile from "@/assets/services/melbourne-warehouse-make-good-hero-mobile.jpg";
import commercialIndustrialHandoverHero from "@/assets/services/commercial-industrial-handover-ready-warehouse-melbourne.webp";
import commercialIndustrialHandoverHeroMobile from "@/assets/services/commercial-industrial-handover-ready-warehouse-melbourne-mobile.webp";
import commercialFloorSweepingImage from "@/assets/services/commercial-floor-sweeping-concrete-melbourne.jpeg";
import industrialFloorScrubberImage from "@/assets/services/industrial-warehouse-floor-scrubber-cleaning-melbourne.jpeg";
import highPressureWarehouseCleaningImage from "@/assets/services/high-pressure-warehouse-cleaning-melbourne.png";
import warehouseRelocationImage from "@/assets/services/warehouse-relocation-forklift-loading-racking-melbourne.png";
import flatbedTruckTransportImage from "@/assets/services/flatbed-truck-transporting-pallet-racking-melbourne-skyline.png";
import commercialDemolitionHeroImage from "@/assets/services/commercial-demolition-melbourne-hero.jpg";
import flooringReinstatementHeroImage from "@/assets/services/flooring-reinstatement-hero.webp";
import makeSafeWorksHeroImage from "@/assets/services/make-safe-works-melbourne-hero.jpg";
import palletRackingRemovalHeroImage from "@/assets/services/pallet-racking-removal-melbourne-warehouse.jpeg";
import patchingPlasteringHeroImage from "@/assets/services/patching-plastering-commercial-office-walls-ceiling-melbourne.jpeg";
import ceilingTileReplacementHeroImage from "@/assets/services/ceiling-tile-replacement-commercial-office-melbourne.jpeg";
import commercialPaintingHeroImage from "@/assets/services/commercial-warehouse-painting-make-good-melbourne.jpeg";
import concreteSlabRestorationHeroImage from "@/assets/services/concrete-slab-restoration-warehouse-floor-melbourne.jpeg";
import endOfLeaseMakeGoodHeroImage from "@/assets/services/end-of-lease-make-good-empty-commercial-tenancy-melbourne.webp";
import lineMarkingFreshImage from "@/assets/services/warehouse-fresh-yellow-line-marking-polished-concrete-melbourne.jpg";
import officeCeilingTilesImage from "@/assets/services/commercial-office-ceiling-tiles-led-panels-melbourne.jpeg";
import waterproofingMembraneImage from "@/assets/services/waterproofing-membrane-application-commercial-melbourne.jpeg";
import rooftopWaterproofingImage from "@/assets/services/rooftop-waterproofing-membrane-application-melbourne.jpeg";
import claddingRemediationImage from "@/assets/services/cladding-remediation-facade-glazing-melbourne.jpeg";
import skylightRoofPanelsImage from "@/assets/services/industrial-skylight-roof-panels-steel-structure-melbourne.jpeg";
import structuralRemediationHeroImage from "@/assets/services/structural-remediation-concrete-cancer-repair-melbourne.jpg";
import shotcreteApplicationImage from "@/assets/services/shotcrete-application-structural-repair-melbourne.jpg";
import rackingInstallHero from "@/assets/services/warehouse-pallet-racking-installation-melbourne.webp";
import rackingInstallHeroMobile from "@/assets/services/warehouse-pallet-racking-installation-melbourne-mobile.webp";
import roofingAerialHero from "@/assets/services/warehouse-metal-roof-skylights-aerial-melbourne.webp";
import roofingAerialHeroMobile from "@/assets/services/warehouse-metal-roof-skylights-aerial-melbourne-mobile.webp";
import rooferHarnessImage from "@/assets/services/roofer-safety-harness-metal-roof-repair-melbourne.webp";
import metalRoofSheetingImage from "@/assets/services/commercial-metal-roof-sheeting-industrial-warehouse-melbourne.webp";
import boxGutterImage from "@/assets/services/commercial-box-gutter-metal-roof-melbourne.webp";
import stormRainGutterImage from "@/assets/services/storm-rain-overflowing-roof-gutter-warehouse.webp";
import roofMaintenanceCardImage from "@/assets/services/commercial-roof-inspection-maintenance-card-melbourne.webp";
import commercialOfficeMakeGoodMelbourneImg from '@/assets/industries/commercial-office-make-good-melbourne.jpg';
import ecommerceFulfilmentCartonFlowRackingMelbourneImg from '@/assets/industries/ecommerce-fulfilment-carton-flow-racking-melbourne.jpg';
import hospitalityVenueKitchenMakeGoodMelbourneImg from '@/assets/industries/hospitality-venue-kitchen-make-good-melbourne.jpg';
import industrialManufacturingMakeGoodMelbourneImg from '@/assets/industries/industrial-manufacturing-make-good-melbourne.jpg';
import medicalCentreMakeGoodMelbourneImg from '@/assets/industries/medical-centre-make-good-melbourne.jpg';
import retailShopfrontMakeGoodMelbourneImg from '@/assets/industries/retail-shopfront-make-good-melbourne.jpg';
import warehouseLogisticsMakeGoodMelbourneImg from '@/assets/industries/warehouse-logistics-make-good-melbourne.jpg';

export interface SectionLandingFAQ {
  question: string;
  answer: string;
}

export interface SectionLandingTrustBadge {
  icon: string;
  title: string;
}

export interface SectionLandingRelatedCard {
  slug: string;
  name: string;
  description: string;
}

export interface SectionLandingRelatedBlock {
  title: string;
  cards: SectionLandingRelatedCard[];
}

export interface SectionLandingScopeRow {
  scope: string;
  worksIncluded: string;
  link?: string;
  linkLabel?: string;
  image?: unknown;
  imageAlt?: string;
  imageTitle?: string;
}

export interface SectionLandingPropertyType {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageTitle?: string;
  href?: string;
  linkLabel?: string;
}

export interface SectionLandingProcessStep {
  step: string;
  description: string;
}

export interface SectionLandingData {
  // Meta
  slug: string;
  metaTitle: string;
  metaDescription: string;
  ogImage?: string;

  // Hero
  title: string;
  titleHighlight?: string; // Optional word to highlight in orange
  tagline: string;
  trustBadges: SectionLandingTrustBadge[];
  heroImage?: unknown;
  heroImageMobile?: unknown; // Mobile-optimized version of hero image
  heroImageAlt?: string;
  heroImageTitle?: string; // Tooltip text on hover

  // About - supports styled header "TITLE PREFIX" + "TITLE HIGHLIGHT" in orange
  aboutTitlePrefix: string;  // e.g. "MELBOURNE'S LEADING"
  aboutTitleHighlight: string;  // e.g. "REMEDIATION SPECIALISTS" - shown in orange
  aboutContentLeft: string[];  // Left column paragraphs
  aboutContentRight: string[]; // Right column paragraphs
  
  // Services Carousel/Grid
  serviceSlugs: string[];
  carouselTitle?: string;
  carouselTitleHighlight?: string;  // Optional words to highlight in orange
  carouselDescription?: string;
  useGrid?: boolean;  // If true, displays services in static grid instead of carousel
  
  // Related Services Block (optional - appears between carousel and FAQ)
  relatedServicesBlock?: SectionLandingRelatedBlock;

  // Expanded content blocks (optional)
  scopeTitle?: string;
  scopeTitleHighlight?: string;
  scopeSubtitle?: string;
  scopeRows?: SectionLandingScopeRow[];
  scopeCentred?: boolean; // Centre a short last row of scope cards
  hideServices?: boolean; // Skip the services grid or carousel
  propertyTypesTitle?: string;
  propertyTypesTitleHighlight?: string;
  propertyTypesSubtitle?: string;
  propertyTypes?: SectionLandingPropertyType[];
  processTitle?: string;
  processSubtitle?: string;
  processSteps?: SectionLandingProcessStep[];
  
  // FAQ
  faqTitle?: string;  // e.g. "Make Good FAQs"
  faqSubtitle?: string;  // e.g. "Common questions about make good services"
  faqs: SectionLandingFAQ[];
  
  // CTA
  ctaTitle: string;
  ctaSubtitle?: string;
  ctaText: string;
}

export const sectionLandingPages: SectionLandingData[] = [
  {
    slug: "strip-out-solutions",
    metaTitle: "Strip Out Services Melbourne | MakeGOOD Melbourne",
    metaDescription: "Commercial strip out services in Melbourne for offices, warehouses, factories, retail and medical sites. Fitout removal, make safe works and handover prep.",
    ogImage: "/og/strip-out.jpg",
    
    title: "STRIP OUT SERVICES MELBOURNE",
    titleHighlight: "MELBOURNE",
    tagline: "Commercial and industrial strip outs for Melbourne offices, warehouses, shops and clinics: fitout out, services made safe and the space ready for the next stage. We remove redundant fitout, fixtures, partitions, flooring, racking, signage and tenancy alterations so the space is ready for repair, reinstatement or handover. Offices, warehouses, factories, retail stores, medical tenancies and hospitality spaces across Melbourne.",
    trustBadges: [
      { icon: "shield", title: "Licensed & Insured" },
      { icon: "clipboard", title: "Make Safe" },
      { icon: "dollar", title: "Fixed-Price Quotes" },
      { icon: "document", title: "Waste Removal Included" }
    ],
    heroImage: stripOutHero,
    heroImageMobile: stripOutHeroMobile,
    heroImageAlt: "Commercial and industrial strip out works in a Melbourne tenancy prepared for make good and handover",
    heroImageTitle: "MakeGOOD Melbourne - Commercial and Industrial Strip Out Services",
    
    aboutTitlePrefix: "STRIP OUTS THAT SET UP",
    aboutTitleHighlight: "THE HANDOVER PROPERLY",
    aboutContentLeft: [
      "A commercial strip out is not just taking things out of a tenancy. The order matters. Partitions, joinery, workstations, floor coverings, services, signage, racking and redundant fixtures all need to come out without damaging the parts of the building that stay.",
      "We look at what needs to be removed, what needs to be protected, what services need to be made safe and what trades follow after the strip out is done. That is what separates a strip out that sets up the handover from one that creates more work than it solves."
    ],
    aboutContentRight: [
      "Our team works across offices, industrial sites, retail centres, medical suites and hospitality tenancies throughout Melbourne. Lift bookings, loading dock coordination, access windows, after-hours requirements and waste removal are planned before anyone sets foot on site.",
      "The strip out is done when the tenancy is genuinely ready for the next stage, not just when the last skip bin leaves. That means surfaces protected, waste gone, access closed out and the site is ready for patching, painting, flooring, repair, reinstatement or handover. On industrial sites, the strip out is usually the first stage of a full [warehouse make good](/services/make-good-solutions/warehouse-make-good/)."
    ],
    
    serviceSlugs: [
      "strip-out-solutions/demolition",
      "strip-out-solutions/make-safe",
      "strip-out-solutions/pallet-racking-removal"
    ],
    carouselTitle: "OUR STRIP OUT SERVICES",
    carouselTitleHighlight: "SERVICES",
    carouselDescription: "Commercial and industrial strip out support for offices, warehouses, factories, retail, medical and hospitality spaces.",
    
    scopeTitle: "STRIP OUT",
    scopeTitleHighlight: "SCOPE",
    scopeSubtitle: "What we can remove, coordinate and prepare during a commercial or industrial strip out.",
    scopeRows: [
      {
        scope: "Internal fitout removal",
        worksIncluded: "Partitions, meeting rooms, workstations, joinery, counters, cupboards, shelving and fixtures",
        link: "/services/strip-out-solutions/demolition/",
        linkLabel: "View demolition works",
        image: commercialDemolitionHeroImage,
        imageAlt: "Empty commercial office space after demolition and strip out works in Melbourne",
        imageTitle: "Commercial Demolition Works Melbourne"
      },
      {
        scope: "Flooring removal",
        worksIncluded: "Carpet tiles, vinyl, timber-look flooring, trims, adhesives and selected floor preparation",
        link: "/services/make-good-solutions/flooring-reinstatement/",
        linkLabel: "View flooring reinstatement",
        image: flooringReinstatementHeroImage,
        imageAlt: "Commercial flooring reinstatement in progress showing carpet tile installation in a Melbourne office",
        imageTitle: "Flooring Reinstatement Melbourne"
      },
      {
        scope: "Patching and Plastering",
        worksIncluded: "Bulkheads, selected ceiling features, wall linings, signage, decals, wall graphics and post-strip-out surface repairs",
        link: "/services/make-good-solutions/patching-plastering/",
        linkLabel: "View patching and plastering",
        image: patchingPlasteringHeroImage,
        imageAlt: "Commercial office space with freshly plastered white walls and suspended ceiling ready for make good handover in Melbourne",
        imageTitle: "Patching and Plastering Melbourne"
      },
      {
        scope: "Warehouse and factory items",
        worksIncluded: "Pallet racking, shelving, anchor bolts, storage structures, tenant-built offices and selected equipment zones",
        link: "/services/strip-out-solutions/pallet-racking-removal/",
        linkLabel: "View pallet racking removal",
        image: palletRackingRemovalHeroImage,
        imageAlt: "Warehouse pallet racking removal works in a Melbourne industrial tenancy",
        imageTitle: "Pallet Racking Removal Melbourne"
      },
      {
        scope: "Make Safe",
        worksIncluded: "Electrical make safe, service isolation, plumbing, HVAC, fire services and data cabling coordination before removal works begin, including returning redundant electrical runs back to the main switchboard where required",
        link: "/services/strip-out-solutions/make-safe/",
        linkLabel: "View make safe works",
        image: makeSafeWorksHeroImage,
        imageAlt: "Electrical switchboard and meter panels with organised conduit and cabling for make safe works in Melbourne",
        imageTitle: "Make Safe Works Melbourne"
      },
      {
        scope: "Waste removal",
        worksIncluded: "Sorting, loading, disposal, recycling where suitable and post-strip-out site presentation",
        link: "/services/handover-solutions/end-of-lease-cleaning/",
        linkLabel: "View end of lease cleaning",
        image: commercialFloorSweepingImage,
        imageAlt: "Worker sweeping a concrete floor with an industrial broom during make good cleaning in Melbourne",
        imageTitle: "End of Lease Cleaning Melbourne"
      },
      {
        scope: "Handover preparation",
        worksIncluded: "Tenancy prepared for patching, painting, flooring, ceiling repairs or final inspection",
        link: "/services/make-good-solutions/",
        linkLabel: "View make good solutions",
        image: makeGoodHero,
        imageAlt: "Restored Melbourne warehouse space showing completed make good works ready for handover",
        imageTitle: "Make Good Solutions Melbourne"
      }
    ],
    propertyTypesTitle: "PROPERTY TYPES WE",
    propertyTypesTitleHighlight: "STRIP OUT",
    propertyTypesSubtitle: "Office, warehouse, factory, retail, medical and hospitality tenancies each need a different strip out sequence. We plan the work around the site, access and handover path.",
    propertyTypes: [
      {
        title: "Offices",
        description: "Partitions out. Workstations removed. Walls ready for the make good works that follow.",
        image: commercialOfficeMakeGoodMelbourneImg,
        imageAlt: "Professional commercial office space after make good restoration in Melbourne",
        imageTitle: "Office make good and commercial property services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Warehouses & Fulfilment",
        description: "Racking dismantled. Anchors ground. Floors prepared for repair, reinstatement or handover.",
        image: warehouseLogisticsMakeGoodMelbourneImg,
        imageAlt: "Industrial warehouse and logistics facility make good services in Melbourne",
        imageTitle: "Warehouse and fulfilment centre make good services Melbourne",
        href: "/industries/warehouses-logistics/",
        linkLabel: "Learn more"
      },
      {
        title: "Retail",
        description: "Shopfront stripped. Display fixtures removed. Back-of-house areas prepared for centre requirements.",
        image: retailShopfrontMakeGoodMelbourneImg,
        imageAlt: "Retail shopfront and commercial space make good services in Melbourne",
        imageTitle: "Retail shopfront make good and strip out services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Medical Centres & Suites",
        description: "Treatment rooms de-fitted. Cabinetry removed. Services coordinated for reinstatement.",
        image: medicalCentreMakeGoodMelbourneImg,
        imageAlt: "Medical centre and healthcare suite make good services in Melbourne",
        imageTitle: "Medical centre and suite make good services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Industrial & Manufacturing",
        description: "Plant zones cleared. Storage structures removed. Services isolated before the next trade stage.",
        image: industrialManufacturingMakeGoodMelbourneImg,
        imageAlt: "Industrial manufacturing facility make good and restoration services in Melbourne",
        imageTitle: "Industrial and manufacturing property services Melbourne",
        href: "/industries/industrial/",
        linkLabel: "Learn more"
      },
      {
        title: "Hospitality & Venues",
        description: "Counters removed. Kitchen-adjacent zones stripped. Floors and walls prepared for handover.",
        image: hospitalityVenueKitchenMakeGoodMelbourneImg,
        imageAlt: "Commercial hospitality venue and kitchen make good services in Melbourne",
        imageTitle: "Hospitality venue make good and handover services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      }
    ],    processTitle: "OUR STRIP OUT PROCESS",
    processSubtitle: "The strip out sets up everything that follows. We plan the sequence before works start so repair, reinstatement and handover works can follow from the right position.",
    processSteps: [
      { step: "Site Walkthrough", description: "We inspect the tenancy, confirm what is being removed, retained or protected and identify access or building constraints." },
      { step: "Scope & Quotation", description: "We prepare a fixed-price quote based on the lease, site conditions, access requirements and handover pathway." },
      { step: "Make Safe", description: "Electrical make safe, service isolation, plumbing, HVAC, fire services and data cabling are coordinated before removal works begin where required." },
      { step: "Strip Out Works", description: "Fitout, partitions, fixtures, flooring, racking and nominated tenancy alterations are removed in the correct sequence." },
      { step: "Handover Preparation", description: "The site is prepared for patching, painting, flooring reinstatement, ceiling repairs or final inspection." }
    ],
    
    faqTitle: "Strip Out FAQs",
    faqSubtitle: "Common questions about commercial and industrial strip out works",
    faqs: [
      {
        question: "What is included in a commercial strip out?",
        answer: "A commercial strip out can include tenant-installed partitions, meeting rooms, workstations, joinery, flooring, ceiling alterations, signage, racking, shelving and redundant fixtures. It can also include make safe coordination, waste removal and preparation for patching, painting, flooring or handover."
      },
      {
        question: "Do you handle office, warehouse and factory strip outs?",
        answer: "Yes. We handle office, warehouse, factory, retail, medical and hospitality strip outs across Melbourne. The scope changes by property type, so we confirm the removal works, access requirements, services and handover pathway during the site walkthrough."
      },
      {
        question: "Is a strip out the same as demolition?",
        answer: "A strip out is selective internal removal. It focuses on tenant-installed fitout and alterations while protecting the base building. Demolition can form part of the strip out where partitions, ceilings, flooring or fixed structures need to come out."
      },
      {
        question: "Does a strip out include make safe works?",
        answer: "It can. Many strip outs need electrical make safe before removal works begin, including isolation, disconnection and returning redundant electrical runs back to the main switchboard where required. Plumbing, HVAC, fire service and data cabling requirements are also confirmed during scoping and coordinated with the relevant licensed trades."
      },
      {
        question: "Can strip out works be completed after hours?",
        answer: "Yes, where the building permits it. After-hours work is common in offices, retail centres, hospitality sites and medical premises. Access, security, noise limits, lift bookings, loading docks and waste movement are factored into the programme."
      },
      {
        question: "What affects the cost of a strip out in Melbourne?",
        answer: "Tenancy size, the amount of fitout being removed, flooring and adhesive removal, make safe requirements, waste volume, lift or loading access, after-hours restrictions and the repair works needed after the strip out can all affect the cost."
      },
      {
        question: "Do you remove pallet racking and warehouse shelving?",
        answer: "Yes. We remove pallet racking and warehouse shelving as part of warehouse and industrial strip out works. This can include dismantling, anchor removal, slab preparation and coordination of any required floor repairs."
      },
      {
        question: "What happens after the strip out is complete?",
        answer: "Depending on the lease and handover condition, the next stage can include patching, painting, flooring reinstatement, ceiling repairs, service certification, waste records and final inspection preparation."
      }
    ],
    
    ctaTitle: "NEED A COMMERCIAL OR INDUSTRIAL STRIP OUT?",
    ctaSubtitle: "We do Make Goods all day, every day.",
    ctaText: "Send through the property address, photos, lease timing and any handover notes. We will review the strip out scope, confirm what needs to be removed and provide a practical fixed-price quote."
  },
  {
    slug: "make-good-solutions",
    metaTitle: "Make Good Solutions Melbourne | MakeGOOD Melbourne",
    metaDescription: "Commercial make good services in Melbourne for offices, warehouses, factories, retail, medical and hospitality sites. Strip out, repairs and handover prep.",
    ogImage: "/og/make-good.jpg",
    
    title: "MAKE GOOD SOLUTIONS MELBOURNE",
    titleHighlight: "MELBOURNE",
    tagline: "Make good works for Melbourne tenants at lease end, bringing offices, warehouses and shops back to the condition the lease asks for. We coordinate strip out, repairs, reinstatement, painting, flooring, ceilings, warehouse floor works, waste removal and final presentation for commercial and industrial properties across Melbourne.",
    trustBadges: [
      { icon: "shield", title: "Licensed & Insured" },
      { icon: "clipboard", title: "Lease Handover Ready" },
      { icon: "dollar", title: "Fixed-Price Quotes" },
      { icon: "document", title: "Full Trade Coordination" }
    ],
    heroImage: makeGoodHero,
    heroImageMobile: makeGoodHeroMobile,
    heroImageAlt: "Clean restored warehouse space showing completed commercial make good works in Melbourne",
    heroImageTitle: "MakeGOOD Melbourne - Make Good Solutions Melbourne",
    
    aboutTitlePrefix: "WE DO MAKE GOODS",
    aboutTitleHighlight: "ALL DAY, EVERY DAY.",
    aboutContentLeft: [
      "A commercial make good is rarely one trade. It can involve strip out, make safe, wall patching, plastering, painting, flooring reinstatement, ceiling repairs, slab restoration, line marking and final presentation, all completed in the right order so the tenancy is ready for inspection.",
      "The sequence matters. Redundant fitout needs to come out before walls can be repaired. Flooring works need the strip out and surface preparation handled first. Ceiling repairs, painting and final presentation need to happen after the heavy work is complete. We plan the make good as one coordinated scope rather than a collection of disconnected trade jobs."
    ],
    aboutContentRight: [
      "We complete make good works for offices, warehouses, factories, retail spaces, medical suites, hospitality premises, showrooms and mixed commercial sites throughout Melbourne. Each property type has its own access rules, handover expectations and practical constraints, so we scope the works around the lease, the site condition and the inspection pathway. For industrial tenancies, our [warehouse make good service](/services/make-good-solutions/warehouse-make-good/) covers racking, slabs, line marking, roofs and docks in one scope.",
      "We work with tenants, landlords, property managers, building managers and client-provided trades where required. If you already have a preferred painter, electrician or other trade, we can coordinate with their work while we handle the remaining make good scope.",
      "The result is a clear fixed-price scope, a practical programme and a tenancy prepared for handover without splitting the same make good intent across multiple service pages."
    ],
    
    serviceSlugs: [
      "make-good-solutions/warehouse-make-good",
      "make-good-solutions/flooring-reinstatement",
      "make-good-solutions/line-marking",
      "make-good-solutions/painting",
      "make-good-solutions/patching-plastering",
      "make-good-solutions/suspended-ceilings",
      "make-good-solutions/warehouse-flooring"
    ],
    carouselTitle: "OUR MAKE GOOD SERVICES",
    carouselTitleHighlight: "SERVICES",
    carouselDescription: "Commercial and industrial make good support for offices, warehouses, factories, retail, medical and hospitality spaces.",

    scopeTitle: "MAKE GOOD",
    scopeTitleHighlight: "SCOPE",
    scopeSubtitle: "What we can coordinate, repair and reinstate during a commercial or industrial end-of-lease make good.",
    scopeRows: [
      {
        scope: "Strip out and make safe",
        worksIncluded: "Removal of redundant fitout, partitions, fixtures, racking, signage and selected services made safe before reinstatement works proceed",
        link: "/services/strip-out-solutions/",
        linkLabel: "View strip out solutions",
        image: stripOutHero,
        imageAlt: "Commercial tenancy stripped out and prepared for make good handover works in Melbourne",
        imageTitle: "Strip Out Solutions Melbourne"
      },
      {
        scope: "Patching and plastering",
        worksIncluded: "Wall repairs, fixing holes, plasterboard patching, demolition lines, ceiling bulkheads and paint-ready surface preparation",
        link: "/services/make-good-solutions/patching-plastering/",
        linkLabel: "View patching and plastering",
        image: patchingPlasteringHeroImage,
        imageAlt: "Commercial office walls and ceiling patched ready for make good painting in Melbourne",
        imageTitle: "Patching and Plastering Melbourne"
      },
      {
        scope: "Painting",
        worksIncluded: "Commercial repainting, colour-matched touch-ups, doors, trims, feature walls and internal finishes prepared for handover",
        link: "/services/make-good-solutions/painting/",
        linkLabel: "View painting",
        image: commercialPaintingHeroImage,
        imageAlt: "Commercial warehouse interior painting completed as part of make good works in Melbourne",
        imageTitle: "Commercial Painting Melbourne"
      },
      {
        scope: "Flooring reinstatement",
        worksIncluded: "Carpet tiles, vinyl, adhesive removal, floor preparation, concrete repairs and selected flooring replacement for lease handover",
        link: "/services/make-good-solutions/flooring-reinstatement/",
        linkLabel: "View flooring reinstatement",
        image: flooringReinstatementHeroImage,
        imageAlt: "Commercial flooring reinstatement in progress for a Melbourne make good project",
        imageTitle: "Flooring Reinstatement Melbourne"
      },
      {
        scope: "Ceilings and services openings",
        worksIncluded: "Ceiling tile replacement, grid repairs, openings around removed services and selected ceiling reinstatement works",
        link: "/services/make-good-solutions/suspended-ceilings/",
        linkLabel: "View suspended ceilings",
        image: ceilingTileReplacementHeroImage,
        imageAlt: "Commercial suspended ceiling tile replacement during office make good works in Melbourne",
        imageTitle: "Suspended Ceilings Melbourne"
      },
      {
        scope: "Warehouse floors and line marking",
        worksIncluded: "Dynabolt removal, concrete patching, slab restoration, line marking removal or reinstatement and warehouse floor presentation",
        link: "/services/make-good-solutions/warehouse-flooring/",
        linkLabel: "View warehouse flooring",
        image: concreteSlabRestorationHeroImage,
        imageAlt: "Warehouse concrete slab restored as part of industrial make good works in Melbourne",
        imageTitle: "Warehouse Flooring Melbourne"
      },
      {
        scope: "Final handover preparation",
        worksIncluded: "Waste removal, touch-ups, final trade items and presentation works completed before inspection or return of the premises",
        link: "/services/handover-solutions/end-of-lease-cleaning/",
        linkLabel: "View end of lease cleaning",
        image: commercialFloorSweepingImage,
        imageAlt: "Commercial concrete floor swept and prepared for end of lease make good handover in Melbourne",
        imageTitle: "End of Lease Cleaning Melbourne"
      }
    ],
    propertyTypesTitle: "PROPERTY TYPES WE",
    propertyTypesTitleHighlight: "MAKE GOOD",
    propertyTypesSubtitle: "Office, warehouse, factory, retail, medical and hospitality tenancies each have different handover expectations. We plan the make good around the lease, site condition and inspection pathway.",
    propertyTypes: [
      {
        title: "Offices",
        description: "Partitions down. Walls patched. Ceilings, floors and finishes brought back for handover.",
        image: commercialOfficeMakeGoodMelbourneImg,
        imageAlt: "Professional commercial office space after make good restoration in Melbourne",
        imageTitle: "Office make good and commercial property services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Warehouses & Fulfilment",
        description: "Racking out. Slabs repaired. Line marking, floors and loading areas prepared for inspection.",
        image: warehouseLogisticsMakeGoodMelbourneImg,
        imageAlt: "Industrial warehouse and logistics facility make good services in Melbourne",
        imageTitle: "Warehouse and fulfilment centre make good services Melbourne",
        href: "/services/make-good-solutions/warehouse-make-good/",
        linkLabel: "Learn more"
      },
      {
        title: "Retail",
        description: "Fitout removed. Surfaces repaired. Shopfront and back-of-house areas prepared for centre standards.",
        image: retailShopfrontMakeGoodMelbourneImg,
        imageAlt: "Retail shopfront and commercial space make good services in Melbourne",
        imageTitle: "Retail shopfront make good and strip out services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Medical Centres & Suites",
        description: "Rooms reinstated. Plumbing points reviewed. Floors, walls and cabinetry areas prepared for return.",
        image: medicalCentreMakeGoodMelbourneImg,
        imageAlt: "Medical centre and healthcare suite make good services in Melbourne",
        imageTitle: "Medical centre and suite make good services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Industrial & Manufacturing",
        description: "Plant out. Floor damage repaired. Work zones restored around the agreed handover scope.",
        image: industrialManufacturingMakeGoodMelbourneImg,
        imageAlt: "Industrial manufacturing facility make good and restoration services in Melbourne",
        imageTitle: "Industrial and manufacturing property services Melbourne",
        href: "/industries/industrial/",
        linkLabel: "Learn more"
      },
      {
        title: "Hospitality & Venues",
        description: "Fixtures removed. Service points coordinated. Floors, walls and seating areas prepared for handover.",
        image: hospitalityVenueKitchenMakeGoodMelbourneImg,
        imageAlt: "Commercial hospitality venue and kitchen make good services in Melbourne",
        imageTitle: "Hospitality venue make good and handover services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      }
    ],    processTitle: "OUR MAKE GOOD PROCESS",
    processSubtitle: "The make good works are planned around the handover condition, the lease timing and the order each trade needs to follow.",
    processSteps: [
      { step: "Site Walkthrough", description: "We inspect the tenancy, review the practical make good scope and identify access, building rules and handover constraints." },
      { step: "Scope & Quotation", description: "We prepare a fixed-price scope based on the site condition, lease notes, photos, property manager comments and required trade sequence." },
      { step: "Strip Out & Make Safe", description: "Redundant fitout, fixtures, partitions, racking or selected services are removed or made safe before repair and reinstatement works begin." },
      { step: "Make Good Works", description: "We complete patching, plastering, painting, flooring, ceiling repairs, warehouse floor works, line marking and related trade items." },
      { step: "Handover Preparation", description: "Final touch-ups, waste removal and presentation items are completed so the tenancy is ready for inspection." }
    ],
    
    faqTitle: "Make Good FAQs",
    faqSubtitle: "Common questions about commercial and industrial make good works",
    faqs: [
      {
        question: "What is included in commercial make good works?",
        answer: "Commercial make good works can include strip out, removal of tenant fixtures, patching, plastering, painting, flooring reinstatement, ceiling repairs, warehouse floor restoration, line marking, waste removal and other trade works needed to prepare the premises for handover. The final scope depends on the lease, the site condition and the agreed handover requirements."
      },
      {
        question: "Do you handle end-of-lease make good projects?",
        answer: "Yes. End-of-lease make good projects are a core part of what we do. We can review the site condition, lease timing, photos and property manager notes, then prepare a practical scope covering the work needed for handover."
      },
      {
        question: "Do you complete office make good works?",
        answer: "Yes. Office make good works can include partition removal, meeting room and workstation fitout removal, wall patching, repainting, flooring reinstatement, suspended ceiling repairs, signage removal, waste removal and final handover preparation."
      },
      {
        question: "Can you complete warehouse and factory make goods?",
        answer: "Yes. Warehouse and factory make goods often include racking removal, anchor bolt removal or grinding, concrete slab repairs, floor preparation, line marking removal or reinstatement, selected service coordination and final presentation works."
      },
      {
        question: "Can you coordinate multiple trades?",
        answer: "Yes. Most make good projects involve several trades. We coordinate the order of works so strip out, repairs, painting, flooring, ceiling works, warehouse floor repairs and final items are handled as one project rather than disconnected jobs."
      },
      {
        question: "Can you work with our existing trades or building contractors?",
        answer: "Yes. We can coordinate with your preferred trades or building management contractors. If you already have a painter, electrician or other trusted trade, we can integrate their work into the programme while we handle the remaining make good scope."
      },
      {
        question: "How early should we book make good works?",
        answer: "It is best to allow enough time before the lease handover date for inspection, quoting, approval, access coordination and the works themselves. Short timeframes can still be assessed, but earlier planning gives more control over cost and scheduling."
      },
      {
        question: "What information helps with a make good quote?",
        answer: "Helpful information includes the site address, lease end timing, floor area, access rules, photos, walkthrough videos, lease notes and any property manager comments. We can then advise whether a site inspection is needed before confirming the quote."
      }
    ],
    
    ctaTitle: "NEED A COMMERCIAL OR INDUSTRIAL MAKE GOOD?",
    ctaSubtitle: "We do Make Goods all day, every day.",
    ctaText: "Send through the property address, lease timing, photos and any handover notes. We will review the make good scope, confirm the practical order of works and provide a fixed-price quote."
  },
  {
    slug: "handover-solutions",
    metaTitle: "Handover Solutions Melbourne | MakeGOOD Melbourne",
    metaDescription: "Commercial handover solutions in Melbourne for end-of-lease cleaning, relocation, final inspection preparation and key handback. Free quotes.",
    ogImage: "/og/handover-solutions.jpg",

    title: "HANDOVER SOLUTIONS MELBOURNE",
    titleHighlight: "MELBOURNE",
    tagline: "Handover works for Melbourne tenants at lease end: the final clean, relocation and everything needed to hand back the keys. The final stage of a lease exit needs more than a quick clean. We coordinate end-of-lease cleaning, relocation support, waste removal, final presentation and inspection preparation so commercial and industrial tenants can hand back the keys without loose ends.",
    trustBadges: [
      { icon: "shield", title: "Licensed & Insured" },
      { icon: "clipboard", title: "Lease Handover Ready" },
      { icon: "dollar", title: "Fixed-Price Quotes" },
      { icon: "compass", title: "Cleaning + Relocation Coordination" }
    ],
    heroImage: commercialIndustrialHandoverHero,
    heroImageMobile: commercialIndustrialHandoverHeroMobile,
    heroImageAlt: "Clean empty commercial warehouse ready for lease handover in Melbourne",
    heroImageTitle: "MakeGOOD Melbourne - Commercial and Industrial Handover Solutions",

    aboutTitlePrefix: "THE FINAL STAGE OF",
    aboutTitleHighlight: "A COMPLETE HANDOVER",
    aboutContentLeft: [
      "A handover is where all the earlier work needs to come together. The strip out may be done, repairs complete and the new site ready, but the old premises still needs to be cleaned, cleared, presented and prepared for inspection.",
      "That final stage often has more moving parts than expected. Industrial floor cleaning, post-strip-out cleaning, waste removal, equipment movement, loading dock coordination, final touch-ups and timing around the landlord or property manager inspection all need to land in the right order."
    ],
    aboutContentRight: [
      "We handle handover works for offices, warehouses, factories, retail spaces and mixed commercial sites across Melbourne. The scope changes by property type, but the aim is the same. Get the tenancy ready for key handback without cleaning, relocation and inspection items scattered across three different contractors.",
      "Where the handover requires more than cleaning, we can coordinate end-of-lease cleaning with make good works, strip out support and waste removal as one managed scope."
    ],

    serviceSlugs: [
      "handover-solutions/end-of-lease-cleaning",
      "handover-solutions/end-of-lease-relocation",
      "handover-solutions/waste-removal-site-clearance"
    ],
    carouselTitle: "OUR HANDOVER SERVICES",
    carouselTitleHighlight: "SERVICES",
    carouselDescription: "Commercial and industrial handover support for site clearance, cleaning, relocation, presentation and key handback across Melbourne.",
    useGrid: true,

    scopeTitle: "HANDOVER",
    scopeTitleHighlight: "WORKS",
    scopeSubtitle: "A practical handover scope brings cleaning, clearing, relocation and inspection preparation into one coordinated programme.",
    scopeRows: [
      {
        scope: "End-of-lease cleaning",
        worksIncluded: "Heavy-duty cleaning, warehouse floor scrubbing, pressure washing, amenities, offices, loading docks and final presentation.",
        image: commercialFloorSweepingImage,
        imageAlt: "Commercial concrete floor cleaning during lease handover in Melbourne",
        imageTitle: "MakeGOOD Melbourne - End-of-Lease Cleaning",
        link: "/services/handover-solutions/end-of-lease-cleaning/",
        linkLabel: "View end-of-lease cleaning"
      },
      {
        scope: "Industrial floor cleaning",
        worksIncluded: "Ride-on scrubbing, degreasing, tyre mark removal, concrete cleaning and warehouse floor presentation for inspection.",
        image: industrialFloorScrubberImage,
        imageAlt: "Industrial warehouse floor scrubbing for commercial handover in Melbourne",
        imageTitle: "MakeGOOD Melbourne - Industrial Floor Cleaning",
        link: "/services/handover-solutions/end-of-lease-cleaning/",
        linkLabel: "View floor cleaning scope"
      },
      {
        scope: "Relocation and load-out",
        worksIncluded: "Equipment movement, racking transport, office relocation support, loading coordination and optional delivery to the new site.",
        image: warehouseRelocationImage,
        imageAlt: "Warehouse relocation and load-out support for lease handover in Melbourne",
        imageTitle: "MakeGOOD Melbourne - Relocation and Load-Out",
        link: "/services/handover-solutions/end-of-lease-relocation/",
        linkLabel: "View relocation support"
      },
      {
        scope: "Waste removal and site clearing",
        worksIncluded: "Skip coordination, large item removal, scrap handling, post-strip-out waste and final site clearing.",
        image: highPressureWarehouseCleaningImage,
        imageAlt: "Commercial site clearing and final warehouse clean for lease handover in Melbourne",
        imageTitle: "MakeGOOD Melbourne - Waste Removal and Site Clearing",
        link: "/services/handover-solutions/waste-removal-site-clearance/",
        linkLabel: "View waste removal and site clearance"
      },
      {
        scope: "Inspection preparation",
        worksIncluded: "Final presentation, touch-ups and handover readiness for landlord or property manager inspection.",
        image: commercialIndustrialHandoverHero,
        imageAlt: "Clean empty commercial warehouse prepared for landlord inspection in Melbourne",
        imageTitle: "MakeGOOD Melbourne - Inspection Preparation",
        link: "/services/handover-solutions/end-of-lease-cleaning/",
        linkLabel: "View inspection preparation"
      },
      {
        scope: "Make good coordination",
        worksIncluded: "Patching, painting, floor reinstatement, ceiling repairs and trade works where the handover requires more than cleaning.",
        image: endOfLeaseMakeGoodHeroImage,
        imageAlt: "Empty commercial tenancy prepared for make good and handover works in Melbourne",
        imageTitle: "MakeGOOD Melbourne - Make Good Coordination",
        link: "/services/make-good-solutions/",
        linkLabel: "View make good solutions"
      }
    ],

    propertyTypesTitle: "HANDOVER",
    propertyTypesTitleHighlight: "PROPERTY TYPES",
    propertyTypesSubtitle: "We prepare commercial and industrial sites across Melbourne for landlord inspection and key handback.",
    propertyTypes: [
      {
        title: "Offices",
        description: "Final presentation arranged. Amenities checked. Floors, kitchens and work areas ready for inspection.",
        image: commercialOfficeMakeGoodMelbourneImg,
        imageAlt: "Professional commercial office space after make good restoration in Melbourne",
        imageTitle: "Office make good and commercial property services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Warehouses & Fulfilment",
        description: "Floors presented. Waste removed. Loading areas, docks and access points ready for handback.",
        image: warehouseLogisticsMakeGoodMelbourneImg,
        imageAlt: "Industrial warehouse and logistics facility make good services in Melbourne",
        imageTitle: "Warehouse and fulfilment centre make good services Melbourne",
        href: "/industries/warehouses-logistics/",
        linkLabel: "Learn more"
      },
      {
        title: "Retail",
        description: "Display areas cleared. Shopfront touch-points checked. Back-of-house areas prepared for centre review.",
        image: retailShopfrontMakeGoodMelbourneImg,
        imageAlt: "Retail shopfront and commercial space make good services in Melbourne",
        imageTitle: "Retail shopfront make good and strip out services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Medical Centres & Suites",
        description: "Treatment rooms presented. Flooring, cabinetry zones and service areas prepared for inspection.",
        image: medicalCentreMakeGoodMelbourneImg,
        imageAlt: "Medical centre and healthcare suite make good services in Melbourne",
        imageTitle: "Medical centre and suite make good services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Industrial & Manufacturing",
        description: "Equipment zones cleared. Floors, drains and work areas prepared for the final handover path.",
        image: industrialManufacturingMakeGoodMelbourneImg,
        imageAlt: "Industrial manufacturing facility make good and restoration services in Melbourne",
        imageTitle: "Industrial and manufacturing property services Melbourne",
        href: "/industries/industrial/",
        linkLabel: "Learn more"
      },
      {
        title: "Hospitality & Venues",
        description: "Kitchen-adjacent areas presented. Service points checked. Floors and seating areas ready to hand over.",
        image: hospitalityVenueKitchenMakeGoodMelbourneImg,
        imageAlt: "Commercial hospitality venue and kitchen make good services in Melbourne",
        imageTitle: "Hospitality venue make good and handover services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      }
    ],

    processTitle: "A CLEAR HANDOVER PROCESS",
    processSubtitle: "We sequence the final works so the site is clean, cleared and ready for inspection before the handover date.",
    processSteps: [
      { step: "Handover Review", description: "We review the lease timing, property condition, photos, access rules and what needs to be done before key handback." },
      { step: "Scope and Quote", description: "Fixed-price scope covering cleaning, relocation, waste, inspection preparation and any make good coordination required." },
      { step: "Clean, Clear and Coordinate", description: "End-of-lease cleaning, waste removal, equipment movement and final trade coordination completed in the right order." },
      { step: "Final Presentation", description: "Floors, amenities, offices, loading areas and remaining touch-points presented for landlord or property manager inspection." },
      { step: "Key Handover", description: "Site left ready for final inspection, with the handover pathway closed out." }
    ],

    faqTitle: "Handover Solutions FAQs",
    faqSubtitle: "Common questions about commercial and industrial lease handover support in Melbourne.",
    faqs: [
      {
        question: "What are Handover Solutions?",
        answer: "The final stage of a commercial or industrial lease exit. This can include end-of-lease cleaning, waste removal, relocation support, final presentation, inspection preparation and coordination with make good works where required."
      },
      {
        question: "Is this different from end-of-lease cleaning?",
        answer: "Yes. End-of-lease cleaning is one part of the handover. Handover Solutions covers the full picture, including relocation, waste, final presentation and coordination with any outstanding make good works."
      },
      {
        question: "Do you handle warehouse and factory handovers?",
        answer: "Yes. Floor cleaning, loading dock cleaning, racking-related cleanup, waste removal, equipment movement support and inspection preparation across Melbourne."
      },
      {
        question: "Can you coordinate relocation and cleaning together?",
        answer: "Yes. We can run relocation and end-of-lease cleaning as one programme so the old site is being prepared for handover while the move to the new location is underway."
      },
      {
        question: "Can you help if the property manager has flagged additional works?",
        answer: "Yes. If the landlord or property manager identifies additional cleaning, presentation or make good items, we can review the notes and prepare a practical scope to address them."
      },
      {
        question: "What information helps with a handover quote?",
        answer: "Site address, lease end date, property type, floor area, photos or videos, access rules, relocation date, any property manager comments and the expected handover condition."
      }
    ],

    ctaTitle: "NEED A COMMERCIAL OR INDUSTRIAL HANDOVER?",
    ctaSubtitle: "We do make goods all day, every day.",
    ctaText: "Send through the property address, lease timing, photos and any handover notes. We will review the cleaning, relocation and final presentation scope and provide a practical fixed-price quote."
  },
  {
    slug: "remediation-solutions",
    metaTitle: "Remediation Solutions Melbourne | MakeGOOD Melbourne",
    metaDescription: "Commercial remediation solutions in Melbourne for structural repairs, waterproofing, facade cladding, glazing, water damage and mould remediation.",
    ogImage: "/og/remediation.jpg",

    title: "REMEDIATION SOLUTIONS MELBOURNE",
    titleHighlight: "MELBOURNE",
    tagline: "Building remediation for Melbourne commercial and industrial owners and tenants: structural repairs, waterproofing, water damage and cladding, fixed at the source. We coordinate structural repairs, waterproofing, facade cladding, glazing, polycarbonate roofing, water damage and mould remediation across Melbourne.",
    trustBadges: [
      { icon: "shield", title: "Licensed & Insured" },
      { icon: "compass", title: "Engineered Solutions" },
      { icon: "dollar", title: "Fixed-Price Quotes" },
      { icon: "document", title: "Full Documentation" }
    ],
    heroImage: buildingRemediationHero,
    heroImageMobile: buildingRemediationHeroMobile,
    heroImageAlt: "Worker applying shotcrete during commercial building remediation works in Melbourne",
    heroImageTitle: "MakeGOOD Melbourne - Remediation Solutions Melbourne",

    aboutTitlePrefix: "REMEDIATION THAT PROTECTS",
    aboutTitleHighlight: "THE BUILDING FABRIC",
    aboutContentLeft: [
      "Remediation works need to deal with the cause of the defect, not just the visible surface damage. Concrete spalling, cracking, leaking membranes, facade deterioration, glazing issues, roof sheet failure, water damage and mould can all affect the way a commercial or industrial property performs.",
      "We look at the building condition, access requirements, lease or compliance requirements and the sequence of trades required to stabilise, repair and reinstate the affected area. That keeps the remediation scope practical, documented and connected to the outcome the property needs."
    ],
    aboutContentRight: [
      "Our team works across warehouses, factories, offices, retail buildings, mixed commercial sites and body corporate assets throughout Melbourne. Some projects are urgent make-safe repairs. Others are planned rectification works, end-of-lease requirements or preventative maintenance before a defect escalates.",
      "Where the scope needs specialist input, we coordinate with engineers, building managers, insurers, property managers and client-appointed consultants so the repair pathway is clear before works begin. The aim is an organised remediation process, not a disconnected set of trade visits."
    ],

    serviceSlugs: [
      "remediation-solutions/cladding-glazing",
      "roofing-solutions/polycarbonate-roofing-skylights",
      "remediation-solutions/structural",
      "remediation-solutions/waterproofing",
      "remediation-solutions/water-damage-mould-remediation",
      "remediation-solutions/fire-compliance-facade-cladding-remediation"
    ],
    carouselTitle: "OUR REMEDIATION SERVICES",
    carouselTitleHighlight: "SERVICES",
    carouselDescription: "Commercial and industrial remediation support for structural, waterproofing, facade, glazing, roofing, water damage and compliance-related building defects.",

    scopeTitle: "REMEDIATION",
    scopeTitleHighlight: "SCOPE",
    scopeSubtitle: "What we can assess, coordinate, repair and reinstate during commercial and industrial remediation works.",
    scopeRows: [
      {
        scope: "Structural remediation",
        worksIncluded: "Concrete cancer repairs, spalling treatment, exposed reinforcement, cracking, slab deterioration and engineered repair coordination.",
        link: "/services/remediation-solutions/structural/",
        linkLabel: "View structural remediation",
        image: structuralRemediationHeroImage,
        imageAlt: "Structural concrete remediation and concrete cancer repair works in Melbourne",
        imageTitle: "Structural Remediation Melbourne"
      },
      {
        scope: "Concrete defects and shotcrete",
        worksIncluded: "Concrete breakout, steel treatment, repair mortar, shotcrete application, patch repairs and reinstatement of damaged concrete elements.",
        link: "/services/remediation-solutions/structural/",
        linkLabel: "View concrete repair works",
        image: shotcreteApplicationImage,
        imageAlt: "Shotcrete application during structural concrete repair works in Melbourne",
        imageTitle: "Concrete Repair and Shotcrete Melbourne"
      },
      {
        scope: "Waterproofing remediation",
        worksIncluded: "Failed membranes, roof leaks, podium and wet area defects, water ingress, detailing issues and commercial waterproofing repairs.",
        link: "/services/remediation-solutions/waterproofing/",
        linkLabel: "View waterproofing",
        image: waterproofingMembraneImage,
        imageAlt: "Commercial waterproofing membrane application for remediation works in Melbourne",
        imageTitle: "Waterproofing Remediation Melbourne"
      },
      {
        scope: "Cladding and glazing",
        worksIncluded: "Facade cladding repairs, glazing remediation, ACP replacement pathways, sealant failure, facade leaks and building envelope coordination.",
        link: "/services/remediation-solutions/cladding-glazing/",
        linkLabel: "View cladding and glazing",
        image: claddingRemediationImage,
        imageAlt: "Commercial facade cladding and glazing remediation works in Melbourne",
        imageTitle: "Cladding and Glazing Remediation Melbourne"
      },
      {
        scope: "Polycarbonate roofing and skylights",
        worksIncluded: "Yellowed, cracked, leaking or storm-damaged roof sheets and skylight panels replaced with compliant industrial roofing solutions.",
        link: "/services/roofing-solutions/polycarbonate-roofing-skylights/",
        linkLabel: "View roofing and skylights",
        image: skylightRoofPanelsImage,
        imageAlt: "Industrial warehouse polycarbonate roofing and skylight panels in Melbourne",
        imageTitle: "Polycarbonate Roofing and Skylights Melbourne"
      },
      {
        scope: "Water damage and mould",
        worksIncluded: "Leak-related damage, affected material removal, drying coordination, mould-affected areas and reinstatement planning after water ingress.",
        link: "/services/remediation-solutions/water-damage-mould-remediation/",
        linkLabel: "View water damage remediation",
        image: rooftopWaterproofingImage,
        imageAlt: "Rooftop waterproofing membrane works used to address commercial water ingress in Melbourne",
        imageTitle: "Water Damage and Mould Remediation Melbourne"
      }
    ],

    propertyTypesTitle: "PROPERTY TYPES WE",
    propertyTypesTitleHighlight: "REMEDIATE",
    propertyTypesSubtitle: "Different commercial and industrial sites need different remediation pathways. We plan the scope around the defect, access constraints, building use and documentation requirements.",
    propertyTypes: [
      {
        title: "Offices",
        description: "Facade leaks, glazing issues and water ingress managed around occupied commercial buildings.",
        image: commercialOfficeMakeGoodMelbourneImg,
        imageAlt: "Professional commercial office space after make good restoration in Melbourne",
        imageTitle: "Office make good and commercial property services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Warehouses & Fulfilment",
        description: "Roof sheets, skylights, slab defects and loading area damage addressed around site access.",
        image: warehouseLogisticsMakeGoodMelbourneImg,
        imageAlt: "Industrial warehouse and logistics facility make good services in Melbourne",
        imageTitle: "Warehouse and fulfilment centre make good services Melbourne",
        href: "/industries/warehouses-logistics/",
        linkLabel: "Learn more"
      },
      {
        title: "Retail",
        description: "Facade presentation, glazing, water damage and access windows coordinated around trading environments.",
        image: retailShopfrontMakeGoodMelbourneImg,
        imageAlt: "Retail shopfront and commercial space make good services in Melbourne",
        imageTitle: "Retail shopfront make good and strip out services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Medical Centres & Suites",
        description: "Water ingress, mould-affected areas and sensitive room reinstatement planned around building use.",
        image: medicalCentreMakeGoodMelbourneImg,
        imageAlt: "Medical centre and healthcare suite make good services in Melbourne",
        imageTitle: "Medical centre and suite make good services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Industrial & Manufacturing",
        description: "Structural wear, slab deterioration, roof leaks and drainage issues repaired around production zones.",
        image: industrialManufacturingMakeGoodMelbourneImg,
        imageAlt: "Industrial manufacturing facility make good and restoration services in Melbourne",
        imageTitle: "Industrial and manufacturing property services Melbourne",
        href: "/industries/industrial/",
        linkLabel: "Learn more"
      },
      {
        title: "Hospitality & Venues",
        description: "Water damage, flooring defects, service leaks and back-of-house repairs coordinated for venue use.",
        image: hospitalityVenueKitchenMakeGoodMelbourneImg,
        imageAlt: "Commercial hospitality venue and kitchen make good services in Melbourne",
        imageTitle: "Hospitality venue make good and handover services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      }
    ],

    processTitle: "OUR REMEDIATION PROCESS",
    processSubtitle: "Remediation works are scoped around the defect, the building use, the required documentation and the order each trade needs to follow.",
    processSteps: [
      { step: "Site Assessment", description: "We inspect the affected area, review photos, access constraints, visible defects and the practical risk of further deterioration." },
      { step: "Cause and Scope", description: "We identify the likely cause, confirm whether specialist input is needed and prepare a clear remediation scope for the required repair pathway." },
      { step: "Fixed-Price Quote", description: "We provide a practical quote based on access, materials, sequencing, documentation requirements and any engineer or consultant coordination." },
      { step: "Remediation Works", description: "Structural, waterproofing, facade, glazing, roofing, water damage or mould remediation works are completed in the correct order." },
      { step: "Close Out", description: "The affected area is reinstated, presented and documented so the repair can be handed back with a clear record of the completed works." }
    ],

    faqTitle: "Remediation Solutions FAQs",
    faqSubtitle: "Common questions about commercial and industrial remediation works in Melbourne.",
    faqs: [
      {
        question: "What types of building defects do you remediate?",
        answer: "We remediate commercial and industrial building defects including concrete cancer, spalling, cracking, waterproofing failure, water ingress, mould-affected areas, cladding and glazing issues, polycarbonate roof sheet failure and facade-related defects. The final scope depends on the site condition and the cause of the defect."
      },
      {
        question: "Do you work with structural engineers or building consultants?",
        answer: "Yes. Where the remediation scope requires engineering input, consultant review, building manager approval or independent documentation, we can coordinate with the relevant parties and align the works to the agreed repair pathway."
      },
      {
        question: "Can remediation work be completed while the building is occupied?",
        answer: "In many cases, yes. We plan access, staging, dust control, noise, safety zones and after-hours requirements around the building use. Occupied sites need careful sequencing so tenants, staff and operations are protected while the works proceed."
      },
      {
        question: "Is remediation different from make good works?",
        answer: "Yes, but the two can overlap. Make good works focus on returning a tenancy to the agreed handover condition. Remediation focuses on defects such as water ingress, concrete deterioration, facade issues or structural damage. If a lease exit includes remediation items, we can coordinate those works within the broader make good pathway."
      },
      {
        question: "Do you handle cladding, glazing and waterproofing together?",
        answer: "Yes. Building envelope defects often involve more than one trade. A leak may involve cladding, glazing, sealants, flashings, roof sheets or waterproofing. We can coordinate the required trades so the defect is addressed as one remediation scope."
      },
      {
        question: "What information helps with a remediation quote?",
        answer: "Helpful information includes the site address, photos or videos of the defect, leak history, building plans if available, access restrictions, consultant or property manager notes, urgency, operating hours and whether the building is occupied."
      }
    ],

    ctaTitle: "NEED COMMERCIAL OR INDUSTRIAL REMEDIATION?",
    ctaSubtitle: "We do Make Goods all day, every day.",
    ctaText: "Send through the property address, photos, defect notes, access details and any consultant or property manager comments. We will review the remediation pathway, confirm the practical order of works and provide a fixed-price quote."
  },
  {
    slug: "roofing-solutions",
    metaTitle: "Roofing Solutions Melbourne | MakeGOOD Melbourne",
    metaDescription: "Commercial and industrial roofing across Melbourne. Metal roof replacement, box gutters, leak repairs, skylights and asbestos roofs. Fixed-price quotes.",
    ogImage: "/og/roofing-solutions.jpg",

    title: "ROOFING SOLUTIONS MELBOURNE",
    titleHighlight: "MELBOURNE",
    tagline: "Commercial roofing for warehouses, factories and offices across Melbourne: leak repairs, roof replacement, box gutters, skylights and storm damage. We find the leak, fix what's broken and only replace what's past saving. Licensed roof plumbers, one quote, and the rest of your make good handled while we're up there.",
    trustBadges: [
      { icon: "shield", title: "Licensed & Insured" },
      { icon: "dollar", title: "Fixed-Price Quotes" },
      { icon: "clipboard", title: "Make Good Ready" },
      { icon: "document", title: "Compliance Certificates" }
    ],
    heroImage: roofingAerialHero,
    heroImageMobile: roofingAerialHeroMobile,
    heroImageAlt: "Aerial view of commercial warehouse metal roofs with rows of skylights, Melbourne",
    heroImageTitle: "MakeGOOD Melbourne - Commercial Roofing Solutions Melbourne",

    aboutTitlePrefix: "ONE CALL.",
    aboutTitleHighlight: "THE WHOLE ROOF.",
    aboutContentLeft: [
      "A leaking roof is never just a roof problem. The water ends up in your stock, your ceilings and your switchboard, and at lease end it ends up in the make good negotiation. So we fix where it's getting in, then fix what it ruined.",
      "Here's the thing about warehouse leaks. They rarely start where the water drips. It's usually a box gutter, a sump, a flashing around an exhaust fan or a skylight that gave up years ago. We walk the whole roof before we quote, not just the bit above the puddle."
    ],
    aboutContentRight: [
      "Most metal deck, polycarbonate and fibre cement roofs don't need replacing. They need someone honest enough to say so. When a few sheets, a gutter or new flashings will do the job, that's what we'll quote. When the roof is done, we'll tell you straight and show you the photos.",
      "And because roofing sits with our make good work, the same team that fixes the roof can patch the ceiling, sort the floor and hand back the keys. One quote. One contact. No chasing five different trades."
    ],

    serviceSlugs: [
      "roofing-solutions/roof-leak-repairs",
      "roofing-solutions/metal-roof-replacement",
      "roofing-solutions/box-gutters-roof-drainage",
      "roofing-solutions/polycarbonate-roofing-skylights",
      "roofing-solutions/storm-damage-make-safe",
      "roofing-solutions/roof-inspections-maintenance"
    ],
    useGrid: true,
    carouselTitle: "OUR ROOFING SERVICES",
    carouselTitleHighlight: "SERVICES",
    carouselDescription: "Commercial and industrial roofing services across Melbourne.",

    scopeCentred: true,
    scopeTitle: "ROOFING",
    scopeTitleHighlight: "SCOPE",
    scopeSubtitle: "Everything that keeps the water on the outside of your building.",
    scopeRows: [
      {
        scope: "Leak detection and repairs",
        worksIncluded: "We follow the water back to where it starts, flashings and fan penetrations included. Then we fix that bit.",
        link: "/services/roofing-solutions/roof-leak-repairs/",
        linkLabel: "View leak repairs",
        image: rooferHarnessImage,
        imageAlt: "Close up of a roofer in a hard hat and harness drilling fixings into a metal roof sheet",
        imageTitle: "Commercial Roof Leak Repairs Melbourne"
      },
      {
        scope: "Metal roof replacement",
        worksIncluded: "One rusted sheet, a tired roof that needs coating or the whole lot. Colorbond and Zincalume, done properly.",
        link: "/services/roofing-solutions/metal-roof-replacement/",
        linkLabel: "View metal roof replacement",
        image: metalRoofSheetingImage,
        imageAlt: "Rows of metal deck roof sheeting stretching across an industrial roof towards neighbouring factory buildings",
        imageTitle: "Metal Roof Replacement Melbourne"
      },
      {
        scope: "Box gutters and drainage",
        worksIncluded: "Where most warehouse leaks really begin. Gutters, sumps and downpipes sorted.",
        link: "/services/roofing-solutions/box-gutters-roof-drainage/",
        linkLabel: "View box gutters",
        image: boxGutterImage,
        imageAlt: "Long galvanised box gutter running down a commercial metal roof between two roof vents",
        imageTitle: "Box Gutters and Roof Drainage Melbourne"
      },
      {
        scope: "Skylights and polycarbonate",
        worksIncluded: "Yellowed panels out. Light back in. Water stays out.",
        link: "/services/roofing-solutions/polycarbonate-roofing-skylights/",
        linkLabel: "View roofing and skylights",
        image: skylightRoofPanelsImage,
        imageAlt: "Industrial warehouse polycarbonate roofing and skylight panels in Melbourne",
        imageTitle: "Polycarbonate Roofing and Skylights Melbourne"
      },
      {
        scope: "Storm make safe",
        worksIncluded: "Storm hits, we stop the water first. The proper fix comes after.",
        link: "/services/roofing-solutions/storm-damage-make-safe/",
        linkLabel: "View storm make safe",
        image: stormRainGutterImage,
        imageAlt: "Rainwater spilling over the edge of a gutter under a warehouse roof in a downpour",
        imageTitle: "Storm Damage Roof Make Safe Melbourne"
      },
      {
        scope: "Roof inspections and maintenance",
        worksIncluded: "Twice a year, every roof you manage. A photo report, small fixes on the spot and no surprises at lease end.",
        link: "/services/roofing-solutions/roof-inspections-maintenance/",
        linkLabel: "View roof maintenance",
        image: roofMaintenanceCardImage,
        imageAlt: "Aerial view of commercial warehouse roofs with skylights and loading yard",
        imageTitle: "Commercial Roof Maintenance Melbourne"
      }
    ],

    propertyTypesTitle: "PROPERTY TYPES WE",
    propertyTypesTitleHighlight: "ROOF",
    propertyTypesSubtitle: "Every roof has something different underneath it. We plan around that.",
    propertyTypes: [
      {
        title: "Offices",
        description: "Leak fixed. Ceiling tiles replaced. Nobody moves desks.",
        image: commercialOfficeMakeGoodMelbourneImg,
        imageAlt: "Professional commercial office space after make good restoration in Melbourne",
        imageTitle: "Office make good and commercial property services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Warehouses & Fulfilment",
        description: "Sheets replaced. Box gutters cleared. Stock kept dry.",
        image: warehouseLogisticsMakeGoodMelbourneImg,
        imageAlt: "Industrial warehouse and logistics facility make good services in Melbourne",
        imageTitle: "Warehouse and fulfilment centre make good services Melbourne",
        href: "/industries/warehouses-logistics/",
        linkLabel: "Learn more"
      },
      {
        title: "Retail",
        description: "Fixed before opening. Shoppers none the wiser.",
        image: retailShopfrontMakeGoodMelbourneImg,
        imageAlt: "Retail shopfront and commercial space make good services in Melbourne",
        imageTitle: "Retail shopfront make good and strip out services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Medical Centres & Suites",
        description: "Water kept well away from the treatment rooms.",
        image: medicalCentreMakeGoodMelbourneImg,
        imageAlt: "Medical centre and healthcare suite make good services in Melbourne",
        imageTitle: "Medical centre and suite make good services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      },
      {
        title: "Industrial & Manufacturing",
        description: "The line keeps running while we work above it.",
        image: industrialManufacturingMakeGoodMelbourneImg,
        imageAlt: "Industrial manufacturing facility make good and restoration services in Melbourne",
        imageTitle: "Industrial and manufacturing property services Melbourne",
        href: "/industries/industrial/",
        linkLabel: "Learn more"
      },
      {
        title: "Hospitality & Venues",
        description: "Exhaust flues resealed. Service carries on.",
        image: hospitalityVenueKitchenMakeGoodMelbourneImg,
        imageAlt: "Commercial hospitality venue and kitchen make good services in Melbourne",
        imageTitle: "Hospitality venue make good and handover services Melbourne",
        href: "/industries/commercial/",
        linkLabel: "Learn more"
      }
    ],

    processTitle: "OUR ROOFING PROCESS",
    processSubtitle: "No guessing from the ground. Here's how it goes.",
    processSteps: [
      { step: "Roof Inspection", description: "Full roof walk with photos of sheets, gutters, flashings, skylights and penetrations, plus height safety and access checks." },
      { step: "Cause and Scope", description: "Identify where the water is getting in, check for asbestos and define the repair or replacement pathway." },
      { step: "Fixed-Price Quote", description: "Pricing based on roof area, access, materials, safety requirements and any internal reinstatement." },
      { step: "Roofing Works", description: "Licensed roof plumbers complete the work with height safety in place, sequenced around building use." },
      { step: "Close Out", description: "Final inspection, photo record, compliance certificate and warranty documentation for your records or lease handover." }
    ],

    faqTitle: "Roofing Solutions FAQs",
    faqSubtitle: "Common questions about commercial and industrial roofing in Melbourne.",
    faqs: [
      {
        question: "Do you do residential roofing?",
        answer: "No, and we'd rather be upfront about that. We stick to warehouses, factories, offices, retail and commercial sites, because that's what we know best."
      },
      {
        question: "Are your roofers licensed?",
        answer: "Yes. Every bit of roof plumbing is done by licensed roof plumbers, with a compliance certificate wherever one is required."
      },
      {
        question: "Can you find a leak other contractors couldn't?",
        answer: "Often, yes. Water travels before it drips, so the stain on the ceiling is rarely the culprit. We walk the whole roof and follow the water back to where it starts."
      },
      {
        question: "Do I need to replace the whole roof?",
        answer: "Probably not. Plenty of roofs just need a few sheets, a gutter or new flashings. If yours is genuinely finished, we'll show you why with photos, not a sales pitch."
      },
      {
        question: "What if my roof contains asbestos?",
        answer: "We'll flag it during the inspection and organise licensed removal. It comes off safely, you get a clearance certificate, then the new roof goes on."
      },
      {
        question: "Is roofing part of my make good?",
        answer: "Often, and it catches people out. Plenty of leases want the roof, gutters and skylights watertight at handover. We'll check your lease and fold the roof into the same quote."
      },
      {
        question: "Can you work while the building is occupied?",
        answer: "Yes. Most of the time we're up top while you're working below. We'll plan access and protect what's underneath so you can get on with your day."
      },
      {
        question: "What information helps with a roofing quote?",
        answer: "The address, photos of the roof and any water damage inside, how we get up there and whether it's tied to a lease exit. Phone photos are perfect."
      }
    ],

    ctaTitle: "NEED COMMERCIAL OR INDUSTRIAL ROOFING?",
    ctaSubtitle: "We do make goods all day, every day. Now we do the roof too.",
    ctaText: "Send us the address, a few photos and how we get up there. We'll find the cause and come back with a fixed price. No surprises later."
  },
  {
    slug: "racking-solutions",
    metaTitle: "Pallet Racking Melbourne | MakeGOOD Melbourne",
    metaDescription: "Pallet racking installation, relocation and removal for Melbourne warehouses, 3PL and e-commerce fulfilment. Slab repairs included. Fixed price quotes.",
    ogImage: "/og/racking-solutions.jpg",

    title: "RACKING SOLUTIONS MELBOURNE",
    titleHighlight: "MELBOURNE",
    tagline: "Pallet racking installation, relocation and removal for warehouses, fulfilment centres, 3PL and e-commerce operations across Melbourne. And because we fix warehouse floors every day, the slab gets sorted too. One quote. One crew.",
    trustBadges: [
      { icon: "shield", title: "Licensed & Insured" },
      { icon: "dollar", title: "Fixed-Price Quotes" },
      { icon: "clipboard", title: "Installed to AS 4084" },
      { icon: "document", title: "Slab Repairs Included" }
    ],
    heroImage: rackingInstallHero,
    heroImageMobile: rackingInstallHeroMobile,
    heroImageAlt: "Newly installed blue and orange selective pallet racking in a large Melbourne fulfilment warehouse",
    heroImageTitle: "MakeGOOD Melbourne - Pallet Racking Solutions Melbourne",

    aboutTitlePrefix: "RACKING IN. RACKING OUT.",
    aboutTitleHighlight: "FLOORS FIXED EVERY TIME.",
    aboutContentLeft: [
      "Online orders keep growing, and so does the demand for warehouse space set up to pick, pack and ship them. Fitting out a first fulfilment warehouse, moving a 3PL operation to a bigger site or clearing racking out at lease end: either way, the racking is the job that sets everything else in motion.",
      "Here's the thing most racking companies won't tell you. Racking is only as good as the slab it's bolted into. Cracked joints, broken edges and old anchor holes don't belong under a new frame. We check the floor first and fix it before anything goes up."
    ],
    aboutContentRight: [
      "And when racking comes down, the floor is left full of holes the lease says have to go. Most installers walk away at that point. We core drill every anchor, fill it with epoxy and grind it flush, so the site is ready for handover.",
      "We work across Melbourne's warehouse belt, from Dandenong South and Hallam to Clayton, Mulgrave and beyond. Racking, floors, line marking and the [warehouse make good](/services/make-good-solutions/warehouse-make-good/), all from one contractor."
    ],

    serviceSlugs: [
      "racking-solutions/pallet-racking-installation",
      "racking-solutions/racking-relocation-reconfiguration",
      "strip-out-solutions/pallet-racking-removal"
    ],
    hideServices: true,
    useGrid: true,
    carouselTitle: "OUR RACKING SERVICES",
    carouselTitleHighlight: "SERVICES",
    carouselDescription: "Pallet racking installation, relocation and removal across Melbourne.",

    scopeCentred: true,
    scopeTitle: "RACKING",
    scopeTitleHighlight: "SCOPE",
    scopeSubtitle: "The whole life of your racking, from the first frame to the last anchor hole.",
    scopeRows: [
      {
        scope: "Pallet racking installation",
        worksIncluded: "Layout, supply and install. Pallet racking and longspan shelving, anchored into a slab we've checked first.",
        link: "/services/racking-solutions/pallet-racking-installation/",
        linkLabel: "View racking installation",
        image: rackingInstallHero,
        imageAlt: "Newly installed selective pallet racking in a Melbourne fulfilment warehouse",
        imageTitle: "Pallet Racking Installation Melbourne"
      },
      {
        scope: "Relocation and reconfiguration",
        worksIncluded: "Moving sites or outgrowing the layout. We take it down, move it and put it back up properly.",
        link: "/services/racking-solutions/racking-relocation-reconfiguration/",
        linkLabel: "View racking relocation",
        image: warehouseRelocationImage,
        imageAlt: "Forklift loading bundled pallet racking onto a truck during a Melbourne warehouse relocation",
        imageTitle: "Pallet Racking Relocation Melbourne"
      },
      {
        scope: "Pallet racking removal",
        worksIncluded: "Racking out, anchors core drilled, holes epoxy filled and the slab ground flush for handover.",
        link: "/services/strip-out-solutions/pallet-racking-removal/",
        linkLabel: "View racking removal",
        image: palletRackingRemovalHeroImage,
        imageAlt: "Partially dismantled pallet racking in an empty Melbourne warehouse during a strip out",
        imageTitle: "Pallet Racking Removal Melbourne"
      }
    ],

    propertyTypesTitle: "WAREHOUSES WE",
    propertyTypesTitleHighlight: "RACK",
    propertyTypesSubtitle: "Every operation moves stock differently. We lay the racking out around how yours works.",
    propertyTypes: [
      {
        title: "E-commerce & Fulfilment",
        description: "Bulk stock up high. Pick faces down low. Orders out the door faster.",
        image: ecommerceFulfilmentCartonFlowRackingMelbourneImg,
        imageAlt: "Carton flow racking with roller lanes for order picking in a Melbourne fulfilment warehouse",
        imageTitle: "E-commerce fulfilment warehouse racking Melbourne",
        href: "/industries/warehouses-logistics/",
        linkLabel: "Fulfilment warehouse fit out"
      },
      {
        title: "3PL & Distribution",
        description: "Clients change and layouts change with them. Racking reworked without shutting the dock.",
        image: warehouseLogisticsMakeGoodMelbourneImg,
        imageAlt: "Distribution warehouse and logistics facility in Melbourne",
        imageTitle: "3PL and distribution warehouse racking Melbourne"
      },
      {
        title: "Industrial & Manufacturing",
        description: "Raw materials and finished goods, stored where the line needs them.",
        image: industrialManufacturingMakeGoodMelbourneImg,
        imageAlt: "Industrial manufacturing facility in Melbourne",
        imageTitle: "Industrial and manufacturing racking Melbourne",
        href: "/industries/industrial/",
        linkLabel: "Learn more"
      }
    ],

    processTitle: "OUR RACKING PROCESS",
    processSubtitle: "No guessing from a floor plan. Here's how it goes.",
    processSteps: [
      { step: "Site Visit", description: "We measure the space, check the slab, ceiling height and sprinklers. Then we talk through your stock, pallets and forklifts." },
      { step: "Layout and Scope", description: "A racking layout for installs and moves, or a removal and slab repair scope for lease exits." },
      { step: "Fixed-Price Quote", description: "Racking, floor repairs, line marking and make good, all in one price." },
      { step: "Racking Works", description: "Installed, moved or removed, staged around your operation so receiving and dispatch keep moving." },
      { step: "Handover", description: "Load signs fitted on new racking, or anchor holes filled and the slab ground flush on the site you're leaving." }
    ],

    faqTitle: "Racking Solutions FAQs",
    faqSubtitle: "Common questions about pallet racking in Melbourne warehouses.",
    faqs: [
      {
        question: "Do you supply racking or just install it?",
        answer: "Both. We supply and install, or install racking you already own. Either way we confirm the bay sizes and load ratings suit what you're storing first."
      },
      {
        question: "Should we buy new or used racking?",
        answer: "Used racking can save money when it's in good condition, from a known manufacturer and suits your bay sizes and load ratings. New racking makes sense when you need specific sizes, higher loads or a layout the used stock can't match. Either way we check it suits what you're storing before it goes up."
      },
      {
        question: "Can you set up racking for an e-commerce warehouse?",
        answer: "Yes. Most online retailers need a mix of pallet racking for bulk stock and longspan shelving for pick faces. We lay it out so pickers aren't walking further than they need to."
      },
      {
        question: "Can you move our racking to a new warehouse?",
        answer: "Yes. We dismantle, label, transport and reinstall it at the new site, usually to a new layout. And we can make good the old site in the same quote."
      },
      {
        question: "What happens to the floor when racking comes out?",
        answer: "Every anchor is core drilled out, the hole is filled with epoxy and the repair is ground flush. That's usually what the lease asks for, and it's where most racking removals fall short."
      },
      {
        question: "Can you work while we're still operating?",
        answer: "Yes. We stage the work zone by zone so you can keep receiving and shipping. If you have a peak season coming, tell us early and we'll plan around it."
      },
      {
        question: "What information helps with a racking quote?",
        answer: "The address, a floor plan or rough measurements, the ceiling height, your pallet sizes and weights and the forklifts you use. For moves, both addresses and your dates. Phone photos are perfect."
      }
    ],

    ctaTitle: "NEED RACKING INSTALLED, MOVED OR REMOVED?",
    ctaSubtitle: "We do warehouse floors all day, every day. Now we do the racking too.",
    ctaText: "Send us the address, a floor plan or a few photos and what you're storing. We'll come out, check the slab and come back with a fixed price. No surprises later."
  }
];


export const getSectionLandingBySlug = (slug: string): SectionLandingData | undefined => {
  return sectionLandingPages.find(page => page.slug === slug);
};

export const getAllSectionLandingPages = (): SectionLandingData[] => {
  return sectionLandingPages;
};
