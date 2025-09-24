import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Privacy <span className="text-primary">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Last updated: December 2024
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <CardContent className="prose prose-lg max-w-none">
              <div className="space-y-20 text-foreground">
                <div>
                  <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
                  <p className="text-muted-foreground mb-4">
                    At ContentHub Pro, we are committed to protecting your privacy and being transparent about the information we collect. We collect information you provide directly to us, such as when you create an account, use our services, contact us for support, or interact with our digital resources and educational content.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
                  <p className="text-muted-foreground mb-4">
                    We collect personal information that you voluntarily provide to us when registering for our services, downloading resources, or communicating with our team. This information is essential for providing you with personalized content and support services.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Personal identification information (name, email address, phone number, postal address)</li>
                    <li>Professional information (job title, company name, industry, professional interests)</li>
                    <li>Account credentials and security information</li>
                    <li>Billing and payment information for premium services</li>
                    <li>Communications with our support team and feedback</li>
                    <li>Preferences for content types, delivery methods, and communication frequency</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Automatically Collected Information</h3>
                  <p className="text-muted-foreground mb-4">
                    When you visit our website or use our services, we automatically collect certain information about your device and usage patterns. This helps us improve our services and provide a better user experience.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Device information (browser type, operating system, device identifiers)</li>
                    <li>Usage data and analytics (pages visited, time spent, click patterns)</li>
                    <li>IP address and approximate geographic location</li>
                    <li>Referral sources and search terms used to find our site</li>
                    <li>Cookie and tracking technology data</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
                  <p className="text-muted-foreground mb-4">
                    We use the information we collect for various legitimate business purposes to provide, maintain, and improve our services, communicate with you, and ensure the security and functionality of our platform.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Service Provision and Delivery</h3>
                  <p className="text-muted-foreground mb-4">
                    We use your information primarily to deliver the digital resources, educational content, and services you've requested from ContentHub Pro.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>To create and manage your account and user profile</li>
                    <li>To provide access to premium content, guides, and presentations</li>
                    <li>To process payments and manage subscription services</li>
                    <li>To deliver personalized content recommendations based on your interests</li>
                    <li>To provide customer support and respond to your inquiries</li>
                    <li>To send you important service-related notifications and updates</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Communication and Marketing</h3>
                  <p className="text-muted-foreground mb-4">
                    With your consent, we may use your contact information to communicate with you about our services, new features, and promotional offers that may be of interest to you.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>To send newsletter updates and educational content</li>
                    <li>To inform you about new resources and premium offerings</li>
                    <li>To conduct surveys and gather feedback about our services</li>
                    <li>To invite you to webinars, events, and special promotions</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Platform Improvement and Analytics</h3>
                  <p className="text-muted-foreground mb-4">
                    We analyze usage patterns and user feedback to continuously improve our website functionality, content quality, and overall user experience.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>To analyze website traffic and user behavior patterns</li>
                    <li>To identify and fix technical issues and bugs</li>
                    <li>To optimize content delivery and page loading speeds</li>
                    <li>To develop new features based on user needs and preferences</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Legal and Security Purposes</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>To comply with applicable laws, regulations, and legal obligations</li>
                    <li>To protect the security and integrity of our platform and services</li>
                    <li>To prevent fraud, abuse, and unauthorized access</li>
                    <li>To enforce our terms of service and other policies</li>
                    <li>To respond to legal requests and cooperate with law enforcement</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Google AdSense and Advertising</h2>
                  <p className="text-muted-foreground mb-4">
                    ContentHub Pro uses Google AdSense, a web advertising service provided by Google Inc., to display relevant advertisements to our users. This service helps us maintain our platform and continue providing high-quality, free educational content to our community.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">How AdSense Works</h3>
                  <p className="text-muted-foreground mb-4">
                    Google AdSense uses advanced algorithms and cookies to serve advertisements that are relevant to your interests and browsing history. These ads are automatically placed throughout our website in designated areas that do not interfere with your user experience.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Cookies track your browsing behavior across websites that participate in Google's advertising network</li>
                    <li>Personal data may be processed to show you targeted advertisements</li>
                    <li>Ad performance is measured to improve targeting and relevance</li>
                    <li>Revenue from advertisements helps support our free educational content</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Your Advertising Choices</h3>
                  <p className="text-muted-foreground mb-4">
                    You have several options to control how advertisements are displayed to you and what information is used for targeting purposes.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    You may opt out of personalized advertising by visiting Google's Ads Settings page at: 
                    <a href="https://www.google.com/settings/ads" className="text-primary hover:underline ml-1">
                      https://www.google.com/settings/ads
                    </a>
                  </p>
                  <p className="text-muted-foreground mb-4">
                    Additionally, you can use the Digital Advertising Alliance's opt-out tools at 
                    <a href="http://optout.aboutads.info/" className="text-primary hover:underline ml-1">
                      http://optout.aboutads.info/
                    </a> to control interest-based advertising from multiple advertising networks.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Cookies and Tracking Technologies</h2>
                  <p className="text-muted-foreground mb-4">
                    ContentHub Pro uses cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and provide personalized content. Understanding how we use these technologies helps you make informed decisions about your privacy.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Types of Cookies We Use</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li><strong>Essential Cookies:</strong> Required for basic website functionality and security</li>
                    <li><strong>Performance Cookies:</strong> Help us understand how visitors use our website</li>
                    <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                    <li><strong>Advertising Cookies:</strong> Used by Google AdSense for targeted advertising</li>
                    <li><strong>Analytics Cookies:</strong> Provide insights into user behavior and site performance</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Managing Your Cookie Preferences</h3>
                  <p className="text-muted-foreground mb-4">
                    You can control and manage cookies through your browser settings. Most browsers allow you to block or delete cookies, though this may affect website functionality. For detailed information about managing cookies, please refer to your browser's help documentation.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Data Security and Protection</h2>
                  <p className="text-muted-foreground mb-4">
                    The security of your personal information is of paramount importance to us. We implement comprehensive technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Security Measures</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>SSL/TLS encryption for all data transmission</li>
                    <li>Secure hosting infrastructure with regular security audits</li>
                    <li>Access controls and authentication mechanisms</li>
                    <li>Regular security updates and vulnerability assessments</li>
                    <li>Employee training on data protection best practices</li>
                    <li>Incident response procedures for potential security breaches</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Data Breach Notification</h3>
                  <p className="text-muted-foreground mb-4">
                    In the unlikely event of a data security incident that affects your personal information, we will notify affected users and relevant authorities as required by applicable laws, typically within 72 hours of discovery.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
                  <p className="text-muted-foreground mb-4">
                    You have certain rights regarding your personal information, including:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>The right to access your personal information</li>
                    <li>The right to rectify inaccurate personal information</li>
                    <li>The right to erase your personal information</li>
                    <li>The right to restrict processing of your personal information</li>
                    <li>The right to data portability</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground">
                    If you have any questions about this Privacy Policy, please contact us at:
                    <br />
                    Email: privacy@contenthubpro.com
                    <br />
                    Address: 123 Business Ave, Suite 100, New York, NY 10001
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
