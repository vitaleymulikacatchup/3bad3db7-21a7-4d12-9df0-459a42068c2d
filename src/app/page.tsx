"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TagAbout from '@/components/sections/about/TagAbout';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Coffee, Star, MessageCircle, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="large"
      sizing="large"
      background="plain"
      cardStyle="glass-depth"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="minimal"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Café Artisan"
          button={{
            text: "Order Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Artisan Coffee Experience"
          description="Discover our premium coffee blends, expertly roasted and crafted with passion. From single-origin beans to signature blends, every cup tells a story."
          tag="Fresh Daily"
          tagIcon={Coffee}
          buttons={[
            {
              text: "View Menu",
              href: "products"
            },
            {
              text: "Visit Us",
              href: "contact"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/5198144/pexels-photo-5198144.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Coffee shop interior with warm lighting"
          imagePosition="right"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Coffee Selection"
          description="Explore our signature coffee offerings, each carefully crafted to deliver exceptional flavor and aroma"
          tag="Today's Special"
          tagIcon={Star}
          products={[
            {
              id: "1",
              name: "Signature Espresso",
              price: "$4.50",
              imageSrc: "https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Signature espresso in ceramic cup"
            },
            {
              id: "2",
              name: "Artisan Latte",
              price: "$5.75",
              imageSrc: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Artisan latte with beautiful latte art"
            },
            {
              id: "3",
              name: "Classic Cappuccino",
              price: "$5.25",
              imageSrc: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Classic cappuccino with perfect foam"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TagAbout
          tag="Our Story"
          description="At Café Artisan, we believe coffee is more than just a beverage—it's a craft, a culture, and a connection. Since 2015, we've been sourcing the finest beans from sustainable farms worldwide, roasting them with precision, and serving them with passion. Every cup represents our commitment to quality, community, and the perfect coffee experience."
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real experiences from our coffee-loving community"
          tag="Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Marketing Director",
              company: "Local Business",
              rating: 5,
              testimonial: "The best coffee experience in the city! The attention to detail and quality of beans is unmatched. Every visit feels special.",
              imageSrc: "https://images.pexels.com/photos/3801426/pexels-photo-3801426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson enjoying coffee"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Software Engineer",
              company: "Tech Startup",
              rating: 5,
              testimonial: "Perfect spot for morning meetings. Great coffee, cozy atmosphere, and friendly staff. Highly recommended!",
              imageSrc: "https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen with coffee"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Freelance Designer",
              company: "Creative Agency",
              rating: 5,
              testimonial: "Amazing latte art and exceptional flavor profiles. This place truly understands the craft of coffee making.",
              imageSrc: "https://images.pexels.com/photos/3801426/pexels-photo-3801426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez enjoying her coffee"
            },
            {
              id: "4",
              name: "David Thompson",
              role: "Business Owner",
              company: "Local Restaurant",
              rating: 5,
              testimonial: "Consistent quality and excellent service. My go-to place for both quick coffee runs and business discussions.",
              imageSrc: "https://images.pexels.com/photos/926390/pexels-photo-926390.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Thompson with his coffee"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Visit Us"
          title="Join Our Coffee Community"
          description="Stay updated with our latest blends, brewing tips, and special offers. Be the first to know about our seasonal favorites and exclusive events."
          tagIcon={MapPin}
          imageSrc="https://images.pexels.com/photos/773958/pexels-photo-773958.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Coffee beans background"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive our newsletter and promotional offers. You can unsubscribe at any time."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Café Artisan"
          copyrightText="© 2025 Café Artisan. All rights reserved."
          columns={[
            {
              title: "Menu",
              items: [
                { label: "Espresso", href: "products" },
                { label: "Pour Over", href: "products" },
                { label: "Cold Brew", href: "products" },
                { label: "Pastries", href: "products" }
              ]
            },
            {
              title: "About",
              items: [
                { label: "Our Story", href: "about" },
                { label: "Coffee Sources", href: "about" },
                { label: "Brewing Process", href: "about" }
              ]
            },
            {
              title: "Visit",
              items: [
                { label: "Location", href: "contact" },
                { label: "Hours", href: "contact" },
                { label: "Contact", href: "contact" }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: "Instagram",
              href: "https://instagram.com/cafeartisan",
              ariaLabel: "Follow us on Instagram"
            },
            {
              icon: "Facebook",
              href: "https://facebook.com/cafeartisan",
              ariaLabel: "Like us on Facebook"
            },
            {
              icon: "Twitter",
              href: "https://twitter.com/cafeartisan",
              ariaLabel: "Follow us on Twitter"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}