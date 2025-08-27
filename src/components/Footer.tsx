// Footer Component
// Generated: 2025-08-27T23:44:33.788Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Utensils,
  Clock,
  Star
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Restaurant",
      links: [
        { name: "Our Story", href: "/about" },
        { name: "Menu", href: "/menu" },
        { name: "Reservations", href: "/reservations" },
        { name: "Private Events", href: "/events" },
        { name: "Catering", href: "/catering" },
        { name: "Gift Cards", href: "/gift-cards" }
      ]
    },
    {
      title: "Experience",
      links: [
        { name: "Moroccan Cuisine", href: "/cuisine" },
        { name: "Chef's Specials", href: "/specials" },
        { name: "Wine Pairing", href: "/wine" },
        { name: "Cooking Classes", href: "/classes" },
        { name: "Cultural Events", href: "/culture" },
        { name: "Reviews", href: "/reviews" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Online Ordering", href: "/order" },
        { name: "Delivery", href: "/delivery" },
        { name: "Takeout", href: "/takeout" },
        { name: "Party Platters", href: "/platters" },
        { name: "Wedding Catering", href: "/weddings" },
        { name: "Corporate Events", href: "/corporate" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "FAQ", href: "/faq" },
        { name: "Dietary Info", href: "/dietary" },
        { name: "Allergen Guide", href: "/allergens" },
        { name: "Feedback", href: "/feedback" },
        { name: "Careers", href: "/careers" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/saharaspicekitchen" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/saharaspicekitchen" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/saharaspice" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/sahara-spice-kitchen" }
  ]

  return (
    <footer className="bg-secondary border-t border-primary/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-3 mb-4">
                <div className="size-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <Utensils className="size-6 text-background" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xl text-primary">Sahara Spice</span>
                  <span className="text-sm text-accent font-medium -mt-1">Kitchen</span>
                </div>
              </Link>
              <p className="text-primary/80 text-sm leading-relaxed mb-6">
                Experience the authentic flavors of Morocco in the heart of the city. 
                Our traditional recipes and warm hospitality bring the magic of Moroccan cuisine to your table.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-primary/80">info@saharaspicekitchen.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-primary/80">(555) 123-SPICE</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-primary/80">456 Medina Street, Downtown</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="size-4 text-primary flex-shrink-0" />
                <span className="text-primary/80">Mon-Sun: 11:30 AM - 10:00 PM</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-primary">Join Our Spice Club</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-primary/30 rounded-md bg-background text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-primary/70">
                Get exclusive recipes, special offers, and event invitations. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-primary">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-primary/70 hover:text-primary transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/20 bg-secondary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-primary/70">
              <span>© 2024 Sahara Spice Kitchen. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Made with <Heart className="size-3 text-primary fill-current" /> and authentic spices
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-primary/70 mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-primary/20 hover:bg-primary/30 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-primary/80 group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-primary/20">
            <Link href="/privacy" className="text-xs text-primary/60 hover:text-primary/80 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-primary/60 hover:text-primary/80 transition-colors">
              Terms of Service
            </Link>
            <Link href="/accessibility" className="text-xs text-primary/60 hover:text-primary/80 transition-colors">
              Accessibility
            </Link>
            <Link href="/nutrition" className="text-xs text-primary/60 hover:text-primary/80 transition-colors">
              Nutrition Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}