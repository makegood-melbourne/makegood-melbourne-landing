import ResponsiveImg, { ImageVariantsProvider, useImageVariant } from "@/components/ResponsiveImg";
import type { ImageVariants } from "@/lib/imageVariantTypes";

type ImageLike = { src: string; width?: number; height?: number } | string | undefined;
import { renderTextWithLinks } from "@/lib/textWithLinks";
import { resolveImageSrc } from "@/lib/resolveImageSrc";
import SimpleProcess from "@/components/SimpleProcess";
import SectionServicesCarousel from "@/components/SectionServicesCarousel";
import SectionServicesGrid from "@/components/SectionServicesGrid";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Shield, Compass, BadgeDollarSign, FileText, ClipboardCheck, ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQ {
  question: string;
  answer: string;
}

interface RelatedCard {
  slug: string;
  name: string;
  description: string;
}

interface RelatedServicesBlock {
  title: string;
  cards: RelatedCard[];
}

interface ScopeRow {
  scope: string;
  worksIncluded: string;
  link?: string;
  linkLabel?: string;
  image?: unknown;
  imageAlt?: string;
  imageTitle?: string;
}

interface PropertyType {
  title: string;
  description: string;
  image?: unknown;
  imageAlt?: string;
  imageTitle?: string;
  href?: string;
  linkLabel?: string;
}

interface ProcessStep {
  step: string;
  description: string;
}

interface SectionLandingData {
  // Meta
  slug: string;
  metaTitle: string;
  metaDescription: string;
  ogImage?: string;
  
  // Hero
  title: string;
  titleHighlight?: string;  // Optional word to highlight in orange
  tagline: string;
  trustBadges: { icon: string; title: string }[];
  heroImage?: unknown;
  heroImageAlt?: string;
  heroImageTitle?: string;  // Tooltip text on hover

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
  relatedServicesBlock?: RelatedServicesBlock;

  // Expanded content blocks (optional)
  scopeTitle?: string;
  scopeTitleHighlight?: string;
  scopeSubtitle?: string;
  scopeRows?: ScopeRow[];
  scopeCentred?: boolean; // Centre a short last row of scope cards
  hideServices?: boolean; // Skip the services grid or carousel
  propertyTypesTitle?: string;
  propertyTypesTitleHighlight?: string;
  propertyTypesSubtitle?: string;
  propertyTypes?: PropertyType[];
  processTitle?: string;
  processSubtitle?: string;
  processSteps?: ProcessStep[];
  
  // FAQ
  faqTitle?: string;  // e.g. "Make Good FAQs"
  faqSubtitle?: string;  // e.g. "Common questions about make good services"
  faqs: FAQ[];
  
  // CTA
  ctaTitle: string;
  ctaSubtitle?: string;
  ctaText: string;
}

interface SectionLandingTemplateProps {
  data: SectionLandingData;
  imageVariants?: ImageVariants;
}

const SectionLandingTemplate = ({ imageVariants, ...props }: SectionLandingTemplateProps) => (
  <ImageVariantsProvider value={imageVariants}>
    <SectionLandingTemplateInner {...props} />
  </ImageVariantsProvider>
);

const SectionLandingTemplateInner = ({ data }: Omit<SectionLandingTemplateProps, "imageVariants">) => {
  const mobileHeroVariant = useImageVariant(data.heroImageMobile);
  // JSON-LD structured data for this section (Service + FAQPage schema) is
  // built and rendered server-side in each section's Astro page (e.g.
  // strip-out-solutions.astro) from the same section data, not here, since
  // Helmet is a no-op shim.

  return (
    <>
      {/* JSON-LD structured data is rendered server-side in each section's
          Astro page, built from the same section data, since Helmet is a
          no-op shim and never reaches the page. */}

      {/* Hero Section */}
      <div className="bg-secondary">
      <section className="bg-secondary pt-4 pb-10 md:pt-6 md:pb-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Title with optional highlight */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
                {data.titleHighlight ? (
                  <>
                    {data.title.split(data.titleHighlight)[0]}
                    <span className="text-primary whitespace-nowrap">{data.titleHighlight}</span>
                    {data.title.split(data.titleHighlight)[1]}
                  </>
                ) : (
                  data.title
                )}
              </h1>
              
              {/* Hero Image - Mobile only */}
              <div className="lg:hidden mb-6">
                {data.heroImage ? (
                  <picture>
                    {data.heroImageMobile && (
                      <source
                        srcSet={mobileHeroVariant?.srcSet ?? resolveImageSrc(data.heroImageMobile)}
                        sizes="100vw"
                        media="(max-width: 1023px)"
                      />
                    )}
                    <ResponsiveImg
                      image={data.heroImage as ImageLike}
                      sizes="(max-width: 1023px) 100vw, 1px"
                      priority
                      alt={data.heroImageAlt || `${data.title} - professional commercial services`}
                      title={data.heroImageTitle}
                      className="aspect-[4/3] w-full object-cover rounded-lg"
                    />
                  </picture>
                ) : (
                  <div className="aspect-[4/3] bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center">
                    <span className="text-muted-foreground/50 text-sm">Section Image</span>
                  </div>
                )}
              </div>
              
              {/* Tagline */}
              <p className="text-xl text-muted-foreground mb-8">
                {renderTextWithLinks(data.tagline)}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                  <a href="/contact/" data-track="section_hero_cta">
                    Request a Quote
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground" asChild>
                  <a href="mailto:enquiries@makegood.melbourne">
                    <Mail className="mr-2 h-5 w-5" />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>
            
            {/* Hero Image - Desktop only. On mobile, sizes="1px" makes the browser fetch only the smallest version. */}
            <div className="hidden lg:block">
              {data.heroImage ? (
                <ResponsiveImg
                  image={data.heroImage as ImageLike}
                  sizes="(max-width: 1023px) 1px, 600px"
                  priority
                  alt={data.heroImageAlt || `${data.title} - professional commercial services`}
                  title={data.heroImageTitle}
                  className="aspect-[4/3] w-full object-cover rounded-lg"
                />
              ) : (
                <div className="aspect-[4/3] bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center">
                  <span className="text-muted-foreground/50 text-sm">Section Image</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About Section - 2 Column Layout */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="prose prose-xl max-w-none">
            {/* Styled Header - matching homepage */}
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
              {data.aboutTitlePrefix} <span className="text-primary">{data.aboutTitleHighlight}</span>
            </h2>
            
            {/* Two Column Content */}
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-xl text-muted-foreground">
              <div>
                {data.aboutContentLeft.map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed last:mb-0">
                    {renderTextWithLinks(paragraph)}
                  </p>
                ))}
              </div>
              <div>
                {data.aboutContentRight.map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed last:mb-0">
                    {renderTextWithLinks(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      {(!data.processSteps || data.processSteps.length === 0) && <SimpleProcess />}

      {/* Scope Areas */}
      {data.scopeRows && data.scopeRows.length > 0 && (
        <section className="py-16 bg-secondary border-y border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{data.scopeTitle || 'STRIP OUT'} <span className="text-primary">{data.scopeTitleHighlight || 'SCOPE'}</span></h2>
              <p className="text-muted-foreground text-lg">{data.scopeSubtitle || 'What we can remove, coordinate and prepare during a commercial or industrial strip out.'}</p>
            </div>
            <div className={data.scopeCentred ? "flex flex-wrap justify-center gap-6" : "grid md:grid-cols-2 lg:grid-cols-3 gap-6"}>
              {data.scopeRows.map((row) => {
                // When centred, cards keep the three-column width and a short last row sits in the middle
                const itemWidth = data.scopeCentred ? " w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]" : "";
                const cardContent = (
                  <div className="rounded-lg border border-border bg-card h-full overflow-hidden shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                    {row.image && (
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted/20">
                        <ResponsiveImg
                          image={row.image as ImageLike}
                          sizes="(max-width: 768px) 100vw, 400px"
                          alt={row.imageAlt || `${row.scope} Melbourne strip out scope`}
                          title={row.imageTitle}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                      </div>
                    )}
                    <div className="border-t-4 border-t-primary/70 p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-3">{row.scope}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">{row.worksIncluded}</p>
                      {row.link && (
                        <span className="inline-flex items-center text-primary text-sm font-medium group-hover:underline">
                          {row.linkLabel || 'Learn more'}
                          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      )}
                    </div>
                  </div>
                );

                return row.link ? (
                  <a key={row.scope} href={row.link} className={`block group${itemWidth}`}>
                    {cardContent}
                  </a>
                ) : (
                  <article key={row.scope} className={itemWidth.trim() || undefined}>{cardContent}</article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Property Types */}
      {data.propertyTypes && data.propertyTypes.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{data.propertyTypesTitle || 'PROPERTY TYPES WE'} <span className="text-primary">{data.propertyTypesTitleHighlight || 'STRIP OUT'}</span></h2>
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto">{data.propertyTypesSubtitle || 'Office, warehouse, factory, retail, medical and hospitality tenancies each need a different strip out sequence. We plan the work around the site, access and handover path.'}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.propertyTypes.map((property) => {
                const propertyCard = (
                  <Card className="overflow-hidden border-border bg-card h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-xl">
                    {property.image && (
                      <div className="aspect-[4/3] overflow-hidden relative bg-muted/30">
                        <ResponsiveImg
                          image={property.image as ImageLike}
                          sizes="(max-width: 768px) 100vw, 400px"
                          alt={property.imageAlt || `${property.title} commercial property services in Melbourne`}
                          title={property.imageTitle}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-3 uppercase">{property.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{property.description}</p>
                      {property.href && (
                        <span className="inline-flex items-center text-primary text-sm font-medium group-hover:underline">
                          {property.linkLabel || 'Learn more'}
                          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      )}
                    </CardContent>
                  </Card>
                );

                return property.href ? (
                  <a key={property.title} href={property.href} className="block group">
                    {propertyCard}
                  </a>
                ) : (
                  <article key={property.title} className="group">
                    {propertyCard}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Custom Process */}
      {data.processSteps && data.processSteps.length > 0 && (
        <section className="py-16 bg-secondary border-y border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl text-foreground mb-4">{data.processTitle || 'OUR PROCESS'}</h2>
              {data.processSubtitle && <p className="text-muted-foreground text-lg max-w-3xl">{data.processSubtitle}</p>}
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {data.processSteps.map((step, index) => (
                <Card key={step.step} className="bg-card border-border h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-xl font-bold text-primary">{index + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{step.step}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Carousel or Grid (hidden when the scope cards already link to every child page) */}
      {data.hideServices ? null : data.useGrid ? (
        <SectionServicesGrid 
          serviceSlugs={data.serviceSlugs}
          title={data.carouselTitle || "Our Services"}
          titleHighlight={data.carouselTitleHighlight}
          description={data.carouselDescription}
          backgroundClassName={data.processSteps && data.processSteps.length > 0 ? "bg-background" : undefined}
        />
      ) : (
        <SectionServicesCarousel 
          serviceSlugs={data.serviceSlugs}
          title={data.carouselTitle || "Remediation Services"}
          titleHighlight={data.carouselTitleHighlight}
          description={data.carouselDescription}
          backgroundClassName={data.processSteps && data.processSteps.length > 0 ? "bg-background" : undefined}
        />
      )}

      {/* FAQ Section */}
      {/* When the services block is hidden, the FAQ sits straight after the (light) process
          section, so it switches to the dark background to keep the sections alternating */}
      {data.faqs && data.faqs.length > 0 && (
        <section className={`py-16 px-4 sm:px-6 lg:px-8 ${data.hideServices && data.processSteps && data.processSteps.length > 0 ? 'bg-background' : 'bg-secondary'}`}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
              {data.faqTitle || "Frequently Asked Questions"}
            </h2>
            <p className="text-center text-muted-foreground mb-10">
              {data.faqSubtitle || "Common questions about our services"}
            </p>

            <Accordion type="single" collapsible className="w-full">
              {data.faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {renderTextWithLinks(faq.answer)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className={`py-16 ${data.hideServices && data.processSteps && data.processSteps.length > 0 ? 'bg-secondary border-t border-border' : 'bg-background'}`}>
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{data.ctaTitle}</h2>
          {data.ctaSubtitle && <p className="text-xl text-primary font-semibold mb-4">{data.ctaSubtitle}</p>}
          <p className="text-lg text-muted-foreground mb-8">{renderTextWithLinks(data.ctaText)}</p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <a href="/contact/" data-track="section_hero_cta">Get a Fixed-Price Quote</a>
          </Button>
        </div>
      </section>

      </div>
    </>
  );
};

export default SectionLandingTemplate;
