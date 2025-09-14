import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Target, Heart, Users } from "lucide-react"

const leadership = [
  {
    name: "Adebayo Ogundimu",
    position: "Chief Executive Officer",
    image: "/nigerian-ceo-headshot.png",
    bio: "With over 15 years in financial services, Adebayo leads RML's mission to democratize access to credit in Nigeria.",
  },
  {
    name: "Fatima Abdullahi",
    position: "Chief Technology Officer",
    image: "/nigerian-tech-executive.png",
    bio: "Fatima brings cutting-edge fintech expertise to ensure our platform remains secure and user-friendly.",
  },
  {
    name: "Chinedu Okwu",
    position: "Head of Risk Management",
    image: "/nigerian-finance-executive.png",
    bio: "Chinedu's expertise in risk assessment helps us maintain responsible lending practices while serving our customers.",
  },
]

const values = [
  {
    icon: Shield,
    title: "Trust & Security",
    description:
      "We prioritize the security of your personal and financial information with bank-level encryption and data protection.",
  },
  {
    icon: Target,
    title: "Transparency",
    description:
      "Clear terms, no hidden fees, and straightforward communication in every interaction with our customers.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Every decision we make is guided by what's best for our customers and their financial wellbeing.",
  },
  {
    icon: Users,
    title: "Community Impact",
    description: "We're committed to empowering Nigerian communities through accessible financial services.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">About Rain Money Loans</h1>
              <p className="text-xl opacity-90">
                Empowering Nigerians with quick, secure, and trusted financial solutions since 2020
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  To democratize access to financial services in Nigeria by providing quick, transparent, and reliable
                  solutions that empower individuals and businesses to achieve their goals.
                </p>
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Vision</h2>
                <p className="text-lg text-muted-foreground">
                  To become Nigeria's most trusted digital financial platform, fostering financial inclusion and
                  economic growth across all communities.
                </p>
              </div>
              <div className="relative">
                <img
                  src="/ninthgrid-d6-bg-lCvZY-unsplash.jpg"
                  alt="RML team collaboration"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground mb-6">
                  Rain Money was founded in 2020 with a simple yet powerful vision: to make financial services
                  accessible to every Nigerian, regardless of their background or location. Our founders, having
                  experienced firsthand the challenges of accessing financial services in Nigeria, set out to create a
                  solution that would bridge this gap.
                </p>
                <p className="text-muted-foreground mb-6">
                  Starting with a small team of passionate fintech professionals, we built our platform from the ground
                  up, focusing on user experience, security, and responsible service practices. Today, we've served over
                  50,000 customers across Nigeria, providing millions in financial solutions that have helped people
                  start businesses, handle emergencies, and achieve their dreams.
                </p>
                <p className="text-muted-foreground">
                  Our commitment to innovation and customer satisfaction has earned us recognition as one of Nigeria's
                  fastest-growing fintech companies. But more importantly, we've earned the trust of thousands of
                  Nigerians who rely on us for their financial needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-serif font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {leadership.map((leader, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                      <img
                        src={leader.image || "/placeholder.svg"}
                        alt={leader.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-serif font-semibold mb-1">{leader.name}</h3>
                    <p className="text-accent font-medium mb-3">{leader.position}</p>
                    <p className="text-sm text-muted-foreground">{leader.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Licensing & Compliance */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-serif font-bold text-primary mb-8">Licensed & Regulated</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Rain Money is fully licensed and regulated by the Central Bank of Nigeria (CBN) and operates in
                compliance with all Nigerian financial regulations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card>
                  <CardContent className="p-6 text-center">
                    <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">CBN Licensed</h3>
                    <p className="text-sm text-muted-foreground">Licensed by the Central Bank of Nigeria</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">NDIC Insured</h3>
                    <p className="text-sm text-muted-foreground">Customer deposits protected by NDIC</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">ISO Certified</h3>
                    <p className="text-sm text-muted-foreground">ISO 27001 certified for information security</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
