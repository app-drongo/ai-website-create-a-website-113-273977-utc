// Pricing Component
// Generated: 2025-08-27T23:44:33.789Z
// Template: pricing-c001
// Context: Menu
// Position: pages.1.sections.2

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const plans = [
    {
      name: "Mezze Selection",
      description: "Perfect for intimate dining and light appetites",
      price: "$28",
      period: "/person",
      badge: null,
      features: [
        "Choice of 3 traditional mezze",
        "Fresh baked Moroccan bread",
        "Mint tea or Arabic coffee",
        "Harissa and olive tapenade",
        "Seasonal fruit platter"
      ],
      cta: "Order Mezze",
      popular: false
    },
    {
      name: "Tagine Experience",
      description: "Our signature dining experience with authentic tagines",
      price: "$45",
      period: "/person",
      badge: "Most Popular",
      features: [
        "Choice of any signature tagine",
        "Traditional mezze starter",
        "Saffron rice or couscous",
        "Moroccan mint tea service",
        "Baklava or date pastries",
        "Complimentary spice blend",
        "Cultural dining experience",
        "Chef's special garnish"
      ],
      cta: "Reserve Tagine",
      popular: true
    },
    {
      name: "Royal Feast",
      description: "Complete Moroccan banquet for special celebrations",
      price: "$75",
      period: "/person",
      badge: "Premium Experience",
      features: [
        "Full mezze platter selection",
        "Choice of 2 tagine varieties",
        "Lamb or chicken pastilla",
        "Traditional Moroccan salads",
        "Premium spice-infused dishes",
        "Rose water hand washing",
        "Private dining area",
        "Belly dance performance"
      ],
      cta: "Book Royal Feast",
      popular: false
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Menu
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Authentic Moroccan
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Dining Experiences
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Discover the rich flavors of Morocco with our carefully curated dining packages. 
            Each meal is prepared with traditional spices and authentic cooking methods.
          </p>
          
          {/* Dining Options Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Dinner Menu
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Lunch Special
              <Badge variant="secondary" className="ml-2 text-xs">
                Save 15%
              </Badge>
            </button>
          </div>
        </div>

        {/* Menu Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10 scale-105" 
                  : "border-border/50 hover:border-primary/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    {plan.badge}
                  </Badge>
                )}
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={cn(
                    "w-full text-base py-6",
                    plan.popular 
                      ? "bg-primary hover:bg-primary/90" 
                      : ""
                  )}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === "Tagine Experience" && (
                  <p className="text-center text-sm text-muted-foreground">
                    Includes complimentary spice blend • Vegetarian options available
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            Planning a Special Event?
          </h3>
          <p className="text-muted-foreground mb-6">
            We offer custom catering and private dining experiences for weddings, 
            corporate events, and celebrations. Let us create an unforgettable Moroccan feast.
          </p>
          <Button variant="outline" size="lg">
            Plan Your Event
          </Button>
        </div>
      </div>
    </section>
  )
}