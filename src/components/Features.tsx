// Features Component
// Generated: 2025-08-27T23:44:33.788Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.3

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ChefHat, 
  Leaf, 
  Clock, 
  MapPin, 
  Users, 
  Award,
  Utensils,
  Heart,
  Star
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: ChefHat,
      title: "Authentic Tagine Masters",
      description: "Our master chefs bring generations of Moroccan culinary tradition to every handcrafted tagine.",
      badge: "Authenticity"
    },
    {
      icon: Leaf,
      title: "Organic Moroccan Spices",
      description: "Premium organic spices sourced directly from Morocco's Atlas Mountains for unmatched flavor.",
      badge: "Organic"
    },
    {
      icon: Clock,
      title: "Traditional Slow Cooking",
      description: "Time-honored cooking methods that allow flavors to develop and meld to perfection.",
      badge: "Tradition"
    },
    {
      icon: MapPin,
      title: "Mediterranean Heritage",
      description: "Celebrating the rich culinary heritage of North Africa and Mediterranean coastal cuisine.",
      badge: "Heritage"
    },
    {
      icon: Users,
      title: "Cultural Experience",
      description: "More than dining - immerse yourself in authentic Moroccan hospitality and atmosphere.",
      badge: "Experience"
    },
    {
      icon: Award,
      title: "Award-Winning Cuisine",
      description: "Recognized for excellence in authentic Moroccan cuisine and outstanding service.",
      badge: "Excellence"
    },
    {
      icon: Utensils,
      title: "Fresh Daily Preparation",
      description: "Every dish prepared fresh daily using traditional techniques and finest ingredients.",
      badge: "Freshness"
    },
    {
      icon: Heart,
      title: "Family Recipes",
      description: "Treasured family recipes passed down through generations of Moroccan culinary masters.",
      badge: "Family"
    },
    {
      icon: Star,
      title: "Dietary Accommodations",
      description: "Vegetarian, vegan, and gluten-free options crafted with the same authentic flavors.",
      badge: "Inclusive"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Specialties
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Discover the Magic of
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Authentic Moroccan Cuisine
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience the rich flavors and cultural traditions of Morocco through our carefully 
            crafted dishes, made with organic spices and time-honored techniques.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to embark on a culinary journey to Morocco?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Reserve Your Table
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View Our Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}