import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Terms & <span className="text-primary">Conditions</span>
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
                  <h2 className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
                  <p className="text-muted-foreground mb-4">
                    By accessing and using ContentHub Pro, you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service govern your use of our website, digital resources, educational content, and all related services provided by ContentHub Pro.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Agreement to Terms</h3>
                  <p className="text-muted-foreground mb-4">
                    Your access to and use of ContentHub Pro is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the service. If you disagree with any part of these terms, then you may not access the service.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Changes to Terms</h3>
                  <p className="text-muted-foreground mb-4">
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Use License and Permitted Activities</h2>
                  <p className="text-muted-foreground mb-4">
                    Permission is granted to temporarily download one copy of the materials on ContentHub Pro for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and represents a limited right to access our educational content and digital resources.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Permitted Uses</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Access and view content for personal educational purposes</li>
                    <li>Download materials for offline personal study (where explicitly permitted)</li>
                    <li>Share links to our content with others for educational purposes</li>
                    <li>Print content for personal reference (single copies only)</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Prohibited Activities</h3>
                  <p className="text-muted-foreground mb-4">
                    Under this license you may not engage in the following activities:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Modify, copy, or reproduce materials beyond personal use</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to reverse engineer any software contained on the website</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                    <li>Redistribute content without explicit written permission</li>
                    <li>Create derivative works based on our content</li>
                    <li>Use automated tools to scrape or download bulk content</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Content and Intellectual Property Rights</h2>
                  <p className="text-muted-foreground mb-4">
                    All content on this website, including text, graphics, logos, images, videos, presentations, educational materials, and software, is the property of ContentHub Pro or its content suppliers and is protected by United States and international copyright, trademark, and other intellectual property laws.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Ownership and Rights</h3>
                  <p className="text-muted-foreground mb-4">
                    ContentHub Pro owns or has licensed all rights, title, and interest in and to the website and its content. This includes all intellectual property rights such as copyrights, trademarks, trade secrets, patents, and moral rights.
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Original educational content created by our expert team</li>
                    <li>Curated presentations and digital resources</li>
                    <li>Website design, layout, and user interface elements</li>
                    <li>Proprietary methodologies and educational frameworks</li>
                    <li>Brand elements including logos, colors, and styling</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">User License</h3>
                  <p className="text-muted-foreground mb-4">
                    Users are granted a limited, non-exclusive, non-transferable license to access and use the content for personal educational purposes only. Any unauthorized use of the content is strictly prohibited and may result in civil and criminal penalties.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Third-Party Content</h3>
                  <p className="text-muted-foreground mb-4">
                    Some content on our website may be provided by third-party suppliers or partners. Such content remains the property of the respective owners and is used with permission or under license.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">User Conduct</h2>
                  <p className="text-muted-foreground mb-4">
                    You agree not to use the service to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Upload, post, or transmit any content that is unlawful, harmful, or objectionable</li>
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe upon the rights of others</li>
                    <li>Distribute spam or unsolicited communications</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
                  <p className="text-muted-foreground mb-4">
                    The materials on ContentHub Pro are provided on an 'as is' basis. ContentHub Pro makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Limitations</h2>
                  <p className="text-muted-foreground mb-4">
                    In no event shall ContentHub Pro or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ContentHub Pro's website.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Accuracy of Materials</h2>
                  <p className="text-muted-foreground mb-4">
                    The materials appearing on ContentHub Pro could include technical, typographical, or photographic errors. ContentHub Pro does not warrant that any of the materials on its website are accurate, complete, or current.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Modifications</h2>
                  <p className="text-muted-foreground mb-4">
                    ContentHub Pro may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                  <p className="text-muted-foreground">
                    If you have any questions about these Terms and Conditions, please contact us at:
                    <br />
                    Email: legal@contenthubpro.com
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
