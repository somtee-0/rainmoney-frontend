import { Shield, Clock, Users, CheckCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Clock,
    title: "Quick Approval",
    description: "Get approved in as little as 5 minutes with our streamlined process",
  },
  {
    icon: Shield,
    title: "Secure & Safe",
    description: "Your personal and financial information is protected with bank-level security",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "Join over 50,000 satisfied customers across Nigeria",
  },
  {
    icon: CheckCircle,
    title: "Flexible Terms",
    description: "Choose repayment terms that work for your budget and lifestyle",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">Why Choose Rain Money?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We make financial services simple, secure, and accessible for all Nigerians
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
