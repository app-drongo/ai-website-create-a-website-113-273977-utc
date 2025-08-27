// Abouthomepage Component
// Generated: 2025-08-27T23:44:33.788Z
// Template: about-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ChefHat, 
  Users, 
  Award, 
  MapPin,
  ArrowRight,
  Quote,
  Star,
  Clock,
  Heart,
  Utensils
} from "lucide-react"

export default function Abouthomepage() {
  const values = [
    {
      icon: ChefHat,
      title: "Authentic Recipes",
      description: "Every dish is crafted using traditional Moroccan recipes passed down through generations, ensuring authentic flavors in every bite."
    },
    {
      icon: Utensils,
      title: "Fresh Ingredients",
      description: "We source the finest spices directly from Morocco and use only the freshest local ingredients to create our culinary masterpieces."
    },
    {
      icon: Heart,
      title: "Family Tradition",
      description: "Our kitchen is built on love, tradition, and the warmth of Moroccan hospitality that makes every guest feel like family."
    },
    {
      icon: MapPin,
      title: "Cultural Journey",
      description: "We bring the vibrant culture and rich culinary heritage of Morocco to your table, creating an immersive dining experience."
    }
  ]

  const stats = [
    { value: "2015", label: "Established", icon: Award },
    { value: "10K+", label: "Happy Guests", icon: Users },
    { value: "50+", label: "Authentic Dishes", icon: ChefHat },
    { value: "25+", label: "Moroccan Spices", icon: Star }
  ]

  const team = [
    {
      name: "Chef Amina Benali",
      role: "Head Chef & Owner",
      image: "AB",
      bio: "Born in Marrakech, brings 20+ years of authentic Moroccan culinary expertise."
    },
    {
      name: "Omar Ziani",
      role: "Sous Chef", 
      image: "OZ",
      bio: "Specialist in traditional tagines and couscous, trained in Fez's finest kitchens."
    },
    {
      name: "Fatima Alaoui",
      role: "Pastry Chef",
      image: "FA",
      bio: "Master of Moroccan sweets and pastries, creating delicate baklava and ma'amoul."
    },
    {
      name: "Hassan Kadiri",
      role: "Spice Master",
      image: "HK",
      bio: "Curator of our spice collection, sourcing authentic ras el hanout and harissa."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Story
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Bringing Morocco's Heart to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Your Table
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At Sahara Spice Kitchen, we're passionate about sharing the authentic flavors, 
            warm hospitality, and rich culinary traditions of Morocco with food lovers and cultural explorers.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">From Marrakech to Your Neighborhood</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2015 by Chef Amina Benali, Sahara Spice Kitchen was born from a simple dream: 
                to share the authentic tastes of her grandmother's kitchen in Marrakech with the world.
              </p>
              <p>
                Every morning, we hand-grind our spices and prepare our tagines using traditional clay pots, 
                just as they've been made for centuries in the souks and riads of Morocco.
              </p>
              <p>
                Today, we're proud to serve thousands of guests who have discovered the magic of 
                authentic Moroccan cuisine, from our signature lamb tagine to our aromatic mint tea.
              </p>
            </div>
            <Button className="group">
              Explore Our Menu
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Food is the bridge between cultures. Every dish tells the story of Morocco's soul."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Chef Amina Benali, Owner</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Culinary Philosophy</h3>
            <p className="text-muted-foreground">
              The principles that guide our kitchen and inspire every dish we create with love and tradition.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Culinary Team</h3>
            <p className="text-muted-foreground">
              The passionate chefs and artisans who bring the authentic flavors of Morocco to life in our kitchen.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              Book a Table
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "The most authentic Moroccan experience outside of Morocco! The lamb tagine transported 
                me back to the bustling souks of Marrakech. Absolutely incredible flavors."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  MR
                </div>
                <div className="text-left">
                  <div className="font-semibold">Maria Rodriguez</div>
                  <div className="text-sm text-muted-foreground">Food Blogger & Cultural Explorer</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}