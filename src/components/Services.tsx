// Services Component
// Generated: 2025-08-27T23:44:33.788Z
// Template: services-c002
// Context: Homepage
// Position: pages.0.sections.2

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  ChefHat,
  Users,
  Calendar,
  Utensils,
  Coffee,
  Heart,
  MapPin,
  Clock
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "authentic-dining",
      title: "Authentic Moroccan Dining",
      description: "Experience traditional Moroccan cuisine in our warm, welcoming atmosphere",
      longDescription: "Immerse yourself in the rich flavors and aromas of Morocco with our carefully crafted menu featuring traditional tagines, couscous, and grilled specialties. Each dish is prepared using authentic spices and time-honored cooking methods.",
      icon: ChefHat,
      benefits: [
        "Traditional tagine dishes slow-cooked to perfection",
        "Authentic Moroccan spices imported directly",
        "Halal-certified ingredients and preparation",
        "Vegetarian and vegan options available"
      ],
      pricing: "Entrees from $18-$32",
      timeline: "Dine-in service daily",
      featured: true,
      badge: "Signature Experience"
    },
    {
      id: "private-events",
      title: "Private Events & Celebrations",
      description: "Host unforgettable gatherings with authentic Moroccan hospitality",
      longDescription: "Transform your special occasions into magical experiences with our private dining services. From intimate family gatherings to corporate events, we provide personalized menus and traditional Moroccan ambiance.",
      icon: Users,
      benefits: [
        "Customized menu planning with our chef",
        "Traditional Moroccan decor and setup",
        "Belly dance entertainment available",
        "Accommodates groups of 10-80 guests"
      ],
      pricing: "Starting at $45 per person",
      timeline: "Book 2 weeks in advance"
    },
    {
      id: "catering-services",
      title: "Authentic Moroccan Catering",
      description: "Bring the flavors of Morocco to your location",
      longDescription: "Our catering services deliver the same authentic flavors and quality you experience in our restaurant directly to your event. Perfect for weddings, corporate functions, and special celebrations.",
      icon: Utensils,
      benefits: [
        "Full-service catering with setup",
        "Traditional serving platters and presentation",
        "Professional staff and service",
        "Dietary restrictions accommodated"
      ],
      pricing: "Custom quotes available",
      timeline: "Order 48 hours ahead",
      badge: "Popular Choice"
    },
    {
      id: "cooking-classes",
      title: "Moroccan Cooking Classes",
      description: "Learn the secrets of authentic Moroccan cuisine",
      longDescription: "Join our experienced chefs for hands-on cooking classes where you'll master traditional Moroccan techniques, spice blending, and the art of tagine preparation. Take home recipes and new culinary skills.",
      icon: Coffee,
      benefits: [
        "Hands-on instruction from expert chefs",
        "Learn traditional spice blending techniques",
        "Small class sizes for personalized attention",
        "Recipe cards and spice samples included"
      ],
      pricing: "Starting at $85 per person",
      timeline: "3-hour sessions",
      badge: "Learn & Taste"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Moroccan Experiences
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Authentic Flavors &
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Cultural Experiences
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From traditional dining to private celebrations, discover the rich culinary heritage of Morocco through our authentic services and experiences
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Pricing:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Availability:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className="group/btn"
                        >
                          {service.id === 'authentic-dining' ? 'View Menu' : 
                           service.id === 'private-events' ? 'Plan Your Event' :
                           service.id === 'catering-services' ? 'Request Quote' : 'Book Class'}
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Planning Something Special?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let us create a custom Moroccan experience tailored to your needs. From intimate dinners to grand celebrations.
          </p>
          <Button size="lg">
            Contact Our Event Team
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}