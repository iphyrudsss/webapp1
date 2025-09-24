import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function About() {
  const standards = [
    {
      title: "Quality Assurance",
      description: "Every piece of content undergoes rigorous quality checks and plagiarism detection.",
      color: "bg-primary/10 text-primary"
    },
    {
      title: "User Experience",
      description: "Clean, fast-loading pages with optimal ad placement for better user engagement.",
      color: "bg-accent/10 text-accent"
    },
    {
      title: "Compliance",
      description: "Full adherence to Google AdSense policies and web accessibility standards.",
      color: "bg-secondary/10 text-secondary"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            About <span className="text-primary">ContentHub Pro</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are dedicated to providing premium digital resources that meet the highest standards of quality, originality, and user experience. Our platform has been designed with both content creators and consumers in mind.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-muted-foreground mb-6">
                To democratize access to high-quality educational and professional content while maintaining the highest standards of originality and user experience. We believe that everyone deserves access to premium resources that can help them grow personally and professionally.
              </p>
              <p className="text-muted-foreground">
                Our platform serves thousands of users worldwide, providing them with carefully curated content that has been vetted for quality, accuracy, and relevance. We take pride in our commitment to maintaining an ad-compliant, user-friendly environment.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Standards</h2>
              <div className="space-y-6">
                {standards.map((standard, index) => (
                  <div key={index} className="flex items-start" data-testid={`standard-${index}`}>
                    <div className={`w-8 h-8 ${standard.color} rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0`}>
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{standard.title}</h3>
                      <p className="text-muted-foreground text-sm">{standard.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and ensure we deliver exceptional value to our users.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8" data-testid="value-quality">
              <CardContent>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Quality First</h3>
                <p className="text-muted-foreground">
                  We never compromise on quality. Every piece of content is thoroughly reviewed and meets our strict standards.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8" data-testid="value-innovation">
              <CardContent>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Innovation</h3>
                <p className="text-muted-foreground">
                  We constantly evolve our platform and content to stay ahead of industry trends and user needs.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8" data-testid="value-transparency">
              <CardContent>
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Transparency</h3>
                <p className="text-muted-foreground">
                  We believe in honest communication and transparent practices in all our interactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
