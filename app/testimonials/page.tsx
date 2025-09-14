import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, Play } from "lucide-react"

const testimonials = [
  {
    name: "Adunni Okafor",
    location: "Lagos, Nigeria",
    image: "/nigerian-woman-headshot.png",
    rating: 5,
    text: "Rain Money Loans helped me start my catering business when no bank would give me a loan. The process was so simple and fast. Within 2 hours, I had the money in my account. My business is thriving now!",
    loanType: "Business Loan",
    amount: "₦150,000",
  },
  {
    name: "Ibrahim Musa",
    location: "Abuja, Nigeria",
    image: "/placeholder-4kmmt.png",
    rating: 5,
    text: "I needed urgent funds for my daughter's school fees. RML came through for me when I needed it most. The customer service was excellent, and the repayment terms were very reasonable.",
    loanType: "Personal Loan",
    amount: "₦75,000",
  },
  {
    name: "Chioma Nwankwo",
    location: "Port Harcourt, Nigeria",
    image: "/nigerian-woman-entrepreneur.png",
    rating: 5,
    text: "As a small business owner, cash flow is always a challenge. Rain Money Loans has been my reliable partner for over a year now. Quick approvals, fair rates, and excellent service.",
    loanType: "Business Loan",
    amount: "₦300,000",
  },
  {
    name: "Olumide Adebayo",
    location: "Ibadan, Nigeria",
    image: "/placeholder-39hgw.png",
    rating: 5,
    text: "I was skeptical about online loans, but RML proved me wrong. Everything was transparent, secure, and professional. I got my loan for home repairs without any stress.",
    loanType: "Personal Loan",
    amount: "₦200,000",
  },
  {
    name: "Blessing Okoro",
    location: "Enugu, Nigeria",
    image: "/placeholder-b898i.png",
    rating: 5,
    text: "The mobile app is so user-friendly! I applied for my loan during my lunch break and got approved the same day. Rain Money Loans understands the needs of working Nigerians.",
    loanType: "Personal Loan",
    amount: "₦100,000",
  },
  {
    name: "Emeka Okonkwo",
    location: "Kano, Nigeria",
    image: "/placeholder-f0en2.png",
    rating: 5,
    text: "I've expanded my electronics shop three times using loans from RML. They've been consistent, reliable, and always there when I need capital for growth. Highly recommended!",
    loanType: "Business Loan",
    amount: "₦450,000",
  },
]

const videoTestimonials = [
  {
    name: "Funmi Adebisi",
    location: "Lagos, Nigeria",
    thumbnail: "/placeholder.svg?height=200&width=300",
    title: "How RML Helped Me Start My Fashion Business",
    duration: "2:15",
  },
  {
    name: "Tunde Bakare",
    location: "Abuja, Nigeria",
    thumbnail: "/placeholder.svg?height=200&width=300",
    title: "Emergency Loan When I Needed It Most",
    duration: "1:45",
  },
]

const stats = [
  { number: "50,000+", label: "Happy Customers" },
  { number: "₦2.5B+", label: "Loans Disbursed" },
  { number: "4.9/5", label: "Customer Rating" },
  { number: "98%", label: "Approval Rate" },
]

export default function TestimonialsPage() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Customer Stories</h1>
              <p className="text-xl opacity-90">
                See how Rain Money Loans has helped thousands of Nigerians achieve their financial goals
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Written Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <h3 className="font-semibold">{testimonial.name}</h3>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center mb-3">{renderStars(testimonial.rating)}</div>

                    <div className="relative mb-4">
                      <Quote className="w-8 h-8 text-accent/20 absolute -top-2 -left-2" />
                      <p className="text-muted-foreground italic pl-6">"{testimonial.text}"</p>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-primary font-medium">{testimonial.loanType}</span>
                      <span className="text-accent font-semibold">{testimonial.amount}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-12">Video Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {videoTestimonials.map((video, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="relative">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                        <Play className="w-6 h-6 text-primary ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {video.name} • {video.location}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories Summary */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-serif font-bold text-primary mb-8">Join Thousands of Success Stories</h2>
              <p className="text-lg text-muted-foreground mb-8">
                From small business owners to working professionals, Rain Money Loans has helped Nigerians across all
                walks of life achieve their financial goals. Whether it's starting a business, handling emergencies, or
                pursuing education, we're here to support your journey.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏪</span>
                  </div>
                  <h3 className="font-semibold mb-2">Business Growth</h3>
                  <p className="text-sm text-muted-foreground">
                    Over 15,000 businesses started or expanded with our loans
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎓</span>
                  </div>
                  <h3 className="font-semibold mb-2">Education Support</h3>
                  <p className="text-sm text-muted-foreground">Thousands of students funded their education dreams</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏠</span>
                  </div>
                  <h3 className="font-semibold mb-2">Emergency Relief</h3>
                  <p className="text-sm text-muted-foreground">
                    Quick financial assistance during unexpected situations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
