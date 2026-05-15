"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Taberna El Tapeito"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      title="Taberna El Tapeito"
      description="Authentic Tapas & Mediterranean Vibes in Torrox Costa. Experience the perfect blend of sun, seaside relaxation, and authentic Spanish flavors."
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
        {
          text: "WhatsApp Us",
          href: "https://wa.me/34603674219",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/delicious-picnic-still-life_23-2149419708.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/traditional-delicious-gulas-dish-assortment_23-2149072580.jpg",
          alt: "Happy guest 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/traditional-gulas-dish-arrangement_23-2149072624.jpg",
          alt: "Happy guest 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-women-with-delicious-food_23-2150168077.jpg",
          alt: "Happy guest 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/delicious-gulas-dish-assortment_23-2149072590.jpg",
          alt: "Happy guest 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-man-cutting-food_23-2150168073.jpg",
          alt: "Happy guest 5",
        },
      ]}
      avatarText="Join 1,000+ happy foodies"
      marqueeItems={[
        {
          type: "text",
          text: "Fresh Seafood",
        },
        {
          type: "text",
          text: "Authentic Tapas",
        },
        {
          type: "text",
          text: "Live Music",
        },
        {
          type: "text",
          text: "Beach Views",
        },
        {
          type: "text",
          text: "Great Cocktails",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="A Taste of the Mediterranean"
      description="Taberna El Tapeito brings the soul of Spain to the heart of Torrox Costa. We specialize in locally sourced seafood, premium tapas, and handcrafted cocktails served with a view of the sea."
      subdescription="Whether you join us for live music, sunset dancing, or a relaxed lunch on our outdoor terrace, every visit is a celebration of life, food, and coastal charm."
      imageSrc="http://img.b2bpic.net/free-photo/woman-eating-sandwich-beach-picnic_53876-74896.jpg"
      mediaAnimation="slide-up"
      icon={Utensils}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Gambas al Ajillo",
          price: "14.50€",
          imageSrc: "http://img.b2bpic.net/free-photo/appetizing-pancakes-decorated-with-berries-flowers_169016-23195.jpg",
        },
        {
          id: "2",
          name: "Ibérico Ham Selection",
          price: "18.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/world-tapa-s-day-celebration-with-snacks_23-2149368940.jpg",
        },
        {
          id: "3",
          name: "Grilled Octopus",
          price: "22.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/view-alcoholic-beverage-with-cbd-oil-infusion_23-2150762285.jpg",
        },
        {
          id: "4",
          name: "Signature Mojito",
          price: "9.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/strong-alcoholic-beverage-front-view_23-2148722518.jpg",
        },
        {
          id: "5",
          name: "Fresh Sea Bass",
          price: "24.00€",
          imageSrc: "http://img.b2bpic.net/free-photo/view-alcoholic-beverage-with-cbd-oil-infusion_23-2150762282.jpg",
        },
        {
          id: "6",
          name: "Homemade Flan",
          price: "6.50€",
          imageSrc: "http://img.b2bpic.net/free-photo/azerbaijani-shah-plov-with-dry-fruits-sultana-red-basilic-leaves_114579-2903.jpg",
        },
      ]}
      title="Our Menu"
      description="Authentic Mediterranean flavors crafted with fresh, local ingredients."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="inline-image"
      useInvertedBackground={false}
      features={[
        {
          id: "g1",
          title: "Terrace Views",
          author: "Enjoy the sea",
          description: "Beautiful sunset terrace seating.",
          tags: [
            "Relaxation",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-mix-long-drinks_23-2148673762.jpg",
        },
        {
          id: "g2",
          title: "Live Music",
          author: "Every weekend",
          description: "Dance under the stars with live music.",
          tags: [
            "Vibe",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-multi-colored-cocktails-with-fruit-decor_141793-2839.jpg",
        },
        {
          id: "g3",
          title: "Signature Cocktails",
          author: "Handcrafted",
          description: "Refresh your senses by the sea.",
          tags: [
            "Drinks",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-various-sliced-fruits-veggies-wooden-board_181624-40916.jpg",
        },
      ]}
      title="Gallery"
      description="Capture the essence of Taberna El Tapeito — from golden sunset hours to vibrant nights."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Maria Garcia",
          handle: "@mariag",
          testimonial: "Amazing tapas and perfect beach vibes!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-friends-sitting-cafe_273609-5465.jpg",
        },
        {
          id: "2",
          name: "John Smith",
          handle: "@jsmith",
          testimonial: "Great cocktails and lovely service.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-romantic-dinner-beach_53876-41076.jpg",
        },
        {
          id: "3",
          name: "Elena Lopez",
          handle: "@elena_l",
          testimonial: "The best seafood in Torrox Costa.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-shot-pleasant-looking-brunette-female-with-cheerful-expression-sits-terrace-cafe-waits-order-with-broad-smile-spends-summer-vacations-exotic-country-relaxed-glad-woman_273609-3009.jpg",
        },
        {
          id: "4",
          name: "Mark Wilson",
          handle: "@mwilson",
          testimonial: "Absolutely love the live music here.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-pizza-side-view_23-2149872410.jpg",
        },
        {
          id: "5",
          name: "Sophie Martin",
          handle: "@s_mart",
          testimonial: "Charming place with stunning views.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-women-have-pleasant-talk-while-meet-summer-party-drink-alcoholic-cocktails-rejoice-having-vacation-day-off-look-with-glad-expression-each-other-people-leisure-time-concept_273609-3291.jpg",
        },
      ]}
      showRating={true}
      title="What Guests Say"
      description="Proudly maintaining a 4.4 rating on Google. Your experience is our priority."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Instagram",
        "TikTok",
        "Facebook",
        "TripAdvisor",
        "Google Maps",
        "Yelp",
        "FourSquare",
      ]}
      title="Stay Connected"
      description="Follow us on social media for daily updates, sunset vibes, and special offers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact & Visit"
      title="Visit Us Today"
      description="Paseo Marítimo s/n, 29793 Torrox Costa, Málaga. Phone: +34 603 67 42 19. Open Daily: 12:00 PM - 12:00 AM"
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/cheerful-tanned-student-with-thick-beard-having-good-coffee-lunch-smiling-happily-enjoying-summer-vacations-tropical-country_273609-1756.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-vector/hand-drawn-oasis-logo-template_52683-85009.jpg"
      logoText="Taberna El Tapeito"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Tapas",
              href: "#menu",
            },
            {
              label: "Seafood",
              href: "#menu",
            },
            {
              label: "Cocktails",
              href: "#menu",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/34603674219",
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
              label: "Terms of Use",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Taberna El Tapeito. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
