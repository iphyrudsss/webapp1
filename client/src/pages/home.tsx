import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CountdownTimer } from "@/components/countdown-timer";
import { LinkSection } from "@/components/link-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Zap, Smartphone, Shield, Search, MessageCircle } from "lucide-react";

export default function Home() {
  const [showTimer, setShowTimer] = useState(false);
  const [timerComplete, setTimerComplete] = useState(false);

  const handleGetLinkClick = () => {
    setShowTimer(true);
  };

  const handleTimerComplete = () => {
    setTimerComplete(true);
  };

  const features = [
    {
      icon: CheckCircle,
      iconColor: "text-primary",
      bgColor: "bg-primary/10",
      title: "Original Content",
      description: "100% plagiarism-free content created by our expert team, ensuring uniqueness and quality in every resource."
    },
    {
      icon: Zap,
      iconColor: "text-accent",
      bgColor: "bg-accent/10",
      title: "Fast Loading",
      description: "Optimized for speed with advanced caching and compression, ensuring lightning-fast page loads across all devices."
    },
    {
      icon: Smartphone,
      iconColor: "text-secondary",
      bgColor: "bg-secondary/10",
      title: "Mobile Responsive",
      description: "Perfect viewing experience across all devices with responsive design that adapts to any screen size."
    },
    {
      icon: Shield,
      iconColor: "text-primary",
      bgColor: "bg-primary/10",
      title: "Secure & Trusted",
      description: "SSL encrypted with robust security measures to protect your data and ensure safe browsing experience."
    },
    {
      icon: Search,
      iconColor: "text-accent",
      bgColor: "bg-accent/10",
      title: "SEO Optimized",
      description: "Built with best SEO practices including proper meta tags, structured data, and search engine friendly URLs."
    },
    {
      icon: MessageCircle,
      iconColor: "text-secondary",
      bgColor: "bg-secondary/10",
      title: "24/7 Support",
      description: "Dedicated support team available around the clock to assist you with any questions or technical issues."
    }
  ];

  const contentFeatures = [
    "Content length exceeds 1000 words per article",
    "Zero copyright violations or plagiarism",
    "Active social media presence and engagement",
    "Professional site navigation and user experience"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Premium Digital <span className="text-primary">Resources</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Discover carefully curated presentations, guides, and digital tools designed to boost your productivity and enhance your knowledge. Access exclusive content created by industry experts.
            </p>
            
            {!showTimer && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={handleGetLinkClick}
                  className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
                  data-testid="button-get-link"
                >
                  Get Link
                </Button>
                <Button 
                  variant="outline"
                  className="bg-card text-foreground border border-border px-8 py-4 text-lg font-semibold hover:bg-muted transition-colors"
                  onClick={() => document.getElementById('resources')?.scrollIntoView({ behavior: 'smooth' })}
                  data-testid="button-browse-resources"
                >
                  Browse Resources
                </Button>
              </div>
            )}
            
            {/* Countdown Timer and Message Container */}
            {showTimer && (
              <div className="mt-8" data-testid="message-container">
                <CountdownTimer onComplete={handleTimerComplete} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="resources" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose ContentHub Pro?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide high-quality, original content that meets the highest standards of digital excellence and user experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="bg-muted p-8 border-0" data-testid={`feature-${index}`}>
                  <CardContent className="p-0">
                    <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <IconComponent className={`w-6 h-6 ${feature.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional workspace with laptop and documents" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="workspace-image"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Premium Quality Content for Modern Professionals
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our content library contains over 30+ high-quality articles and resources, each exceeding 1000 words and carefully crafted to provide maximum value. Every piece is original, thoroughly researched, and designed to help you succeed in your professional endeavors.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                We maintain strict quality standards, ensuring all content is copyright-compliant, advertisement-free from excessive popups, and optimized for the best user experience across all devices.
              </p>
              <ul className="space-y-3">
                {contentFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center text-foreground" data-testid={`content-feature-${index}`}>
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Link Section - Show after timer completes */}
      {timerComplete && <LinkSection />}

      <Footer />
    </div>
  );
}
