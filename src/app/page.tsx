"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, CheckCircle, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="noise"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Quality",
          id: "metrics",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="BuildQual"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Precision in Every Build."
      description="Ensure your project meets the highest standards with our professional quality control and inspection services."
      testimonials={[
        {
          name: "John Doe",
          handle: "@johndoe",
          testimonial: "Exceptional service, they caught issues we missed.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-side-view-construction-engineer-using-tablet_23-2148233673.jpg?_wi=1",
          imageAlt: "construction site quality control",
        },
        {
          name: "Jane Smith",
          handle: "@janesmith",
          testimonial: "Professional and very detailed inspections.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/car-mechanic-with-tablet-near-car-work-clothes_1157-46161.jpg?_wi=1",
          imageAlt: "construction site quality control",
        },
        {
          name: "Robert Brown",
          handle: "@rbrown",
          testimonial: "Highly recommended for all construction sites.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hands-engineer-working-blueprint-construction-concept-engineering-tools-vintage-tone-retro-filter-effect-soft-focus-selective-focus_1418-481.jpg?_wi=1",
          imageAlt: "construction site quality control",
        },
        {
          name: "Alice Wilson",
          handle: "@awilson",
          testimonial: "The QC report was comprehensive and easy to understand.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/architects-works-front-building-site_1398-1736.jpg?_wi=1",
          imageAlt: "construction site quality control",
        },
        {
          name: "Mark Taylor",
          handle: "@mtaylor",
          testimonial: "Fast turnaround and high quality results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/technical-plan-drawing-laptop_23-2148393168.jpg?_wi=1",
          imageAlt: "construction site quality control",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-side-view-construction-engineer-using-tablet_23-2148233673.jpg?_wi=2"
      imageAlt="construction site quality control"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-man-unform-analyzing-project-building_1157-50897.jpg",
          alt: "Young man in unform analyzing project of building",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-portrait-construction-engineer-holding-clipboard_23-2148233720.jpg",
          alt: "Medium shot portrait of construction engineer holding clipboard",
        },
        {
          src: "http://img.b2bpic.net/free-photo/site-engineer-construction-site_53876-47.jpg",
          alt: "Site engineer on a construction site",
        },
        {
          src: "http://img.b2bpic.net/free-photo/site-engineer-construction-site_53876-42834.jpg",
          alt: "Site engineer on a construction site",
        },
        {
          src: "http://img.b2bpic.net/free-photo/mature-engineer_1098-18201.jpg",
          alt: "Mature engineer",
        },
      ]}
      avatarText="Trusted by 500+ engineers"
      marqueeItems={[
        {
          type: "text",
          text: "ISO 9001 Certified",
        },
        {
          type: "text",
          text: "Safety First",
        },
        {
          type: "text",
          text: "Precision Engineering",
        },
        {
          type: "text",
          text: "Quality Assured",
        },
        {
          type: "text",
          text: "Expert Inspection",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Impact"
      metrics={[
        {
          icon: Award,
          label: "Projects Inspected",
          value: "500+",
        },
        {
          icon: Shield,
          label: "Safety Issues Resolved",
          value: "1200+",
        },
        {
          icon: CheckCircle,
          label: "Certified Engineers",
          value: "25+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Structural Health Monitoring",
          description: "Detailed monitoring and data acquisition to ensure long-term structural integrity.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/car-mechanic-with-tablet-near-car-work-clothes_1157-46161.jpg?_wi=2",
            imageAlt: "material testing construction lab",
          },
          items: [
            {
              icon: Zap,
              text: "Real-time sensing",
            },
            {
              icon: Shield,
              text: "Integrity validation",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-side-view-construction-engineer-using-tablet_23-2148233673.jpg?_wi=3",
          imageAlt: "material testing construction lab",
        },
        {
          title: "Blueprint Review & Compliance",
          description: "Comprehensive document review against building codes and standards.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/hands-engineer-working-blueprint-construction-concept-engineering-tools-vintage-tone-retro-filter-effect-soft-focus-selective-focus_1418-481.jpg?_wi=2",
            imageAlt: "architectural blueprints professional",
          },
          items: [
            {
              icon: CheckCircle,
              text: "Code compliant",
            },
            {
              icon: Award,
              text: "Industry certified",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/architects-works-front-building-site_1398-1736.jpg?_wi=2",
          imageAlt: "material testing construction lab",
        },
        {
          title: "Site Safety Management",
          description: "Ongoing management and inspection protocols to keep workers and site assets safe.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/technical-plan-drawing-laptop_23-2148393168.jpg?_wi=2",
            imageAlt: "building inspection digital report",
          },
          items: [
            {
              icon: Shield,
              text: "Safety protocols",
            },
            {
              icon: Zap,
              text: "Hazard prevention",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/computer-display-empty-facility-used-upgrading-solar-plant-machinery_482257-118310.jpg?_wi=1",
          imageAlt: "material testing construction lab",
        },
      ]}
      title="Our Core Services"
      description="We specialize in end-to-end quality control and structural health monitoring."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Foundation Check",
          price: "$1,200",
          imageSrc: "http://img.b2bpic.net/free-photo/technical-plan-drawing-laptop_23-2148393168.jpg?_wi=3",
        },
        {
          id: "2",
          name: "Structural Scan",
          price: "$2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/computer-display-empty-facility-used-upgrading-solar-plant-machinery_482257-118310.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Energy Audit",
          price: "$1,800",
          imageSrc: "http://img.b2bpic.net/free-photo/people-colorful-thermal-scan-with-celsius-degree-temperature_23-2149170119.jpg",
        },
        {
          id: "4",
          name: "Electrical QC",
          price: "$1,500",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-electrician-matches-blueprint-switchgear-paper-audit_169016-71193.jpg",
        },
        {
          id: "5",
          name: "HVAC System Inspection",
          price: "$900",
          imageSrc: "http://img.b2bpic.net/free-photo/smart-factory-specialist-using-headset-mic-communicate-insights-engineers_482257-126881.jpg",
        },
        {
          id: "6",
          name: "Plumbing Check",
          price: "$800",
          imageSrc: "http://img.b2bpic.net/free-photo/man-installs-heating-system-house-checks-pipes-with-wrench_169016-55837.jpg",
        },
      ]}
      title="Inspection Packages"
      description="Flexible QC solutions tailored to project size and phase."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "CEO",
          company: "BuildWorks",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/two-people-working-warehouse_329181-12835.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO",
          company: "InnovateLab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-architect-close-up_23-2148243014.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Director",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Manager",
          company: "StartupXYZ",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-father-posing-with-arms-crossed_23-2148414862.jpg",
        },
        {
          id: "5",
          name: "Robert Taylor",
          role: "VP Ops",
          company: "GlobalConstruct",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/technician-optimizing-data-center-equipment-maximum-efficiency_482257-117650.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Customer Satisfaction",
        },
        {
          value: "100%",
          label: "On-Time Reports",
        },
        {
          value: "0",
          label: "Critical Omissions",
        },
      ]}
      title="Client Success"
      description="What our construction partners say about our work."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is the turnaround time?",
          content: "Most reports are delivered within 48 hours.",
        },
        {
          id: "q2",
          title: "Are you certified?",
          content: "Yes, all our inspectors hold relevant industry certifications.",
        },
        {
          id: "q3",
          title: "Do you serve all areas?",
          content: "We cover most major metropolitan areas.",
        },
      ]}
      title="Common Questions"
      description="Answers to your concerns about quality control services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={false}
      names={[
        "Microsoft",
        "Google",
        "Apple",
        "Amazon",
        "Tesla",
      ]}
      title="Trusted Partners"
      description="Working with top construction firms nationwide."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready to get started?"
      description="Send us your inquiry and our engineering team will get back to you."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help your project?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/team-business-people-group-architect-engineers-international-partners_1157-48546.jpg"
      imageAlt="office construction consultation"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/round-glass-roof_23-2148184297.jpg"
      logoText="BuildQual"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Quality Assurance",
              href: "#metrics",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      imageAlt="geometric construction structure"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
