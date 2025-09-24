import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Refund <span className="text-primary">Policy</span>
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
                  <h2 className="text-2xl font-bold mb-4">Refund Policy Overview</h2>
                  <p className="text-muted-foreground mb-4">
                    At ContentHub Pro, we are committed to providing high-quality digital resources, educational content, and exceptional services to our users. This comprehensive Refund Policy outlines the circumstances under which refunds may be granted, the process for requesting a refund, and our commitment to customer satisfaction.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Our Commitment to Quality</h3>
                  <p className="text-muted-foreground mb-4">
                    We stand behind the quality of our educational content, digital resources, and presentations. Our team of experts works diligently to ensure that all materials meet the highest standards of accuracy, relevance, and educational value.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Customer Satisfaction Guarantee</h3>
                  <p className="text-muted-foreground mb-4">
                    Your satisfaction is our priority. We strive to provide clear expectations about our products and services, and we're committed to resolving any issues that may arise during your experience with ContentHub Pro.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Refund Eligibility Criteria</h2>
                  <p className="text-muted-foreground mb-4">
                    We understand that circumstances may arise where a refund is warranted. Refunds may be considered under the following comprehensive criteria, designed to ensure fairness for both our users and our business operations.
                  </p>
                  <h3 className="text-xl font-semibold mb-3">Technical and Access Issues</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Technical issues that prevent access to purchased content for more than 48 hours</li>
                    <li>Platform downtime affecting your ability to use our services</li>
                    <li>File corruption or download failures that cannot be resolved</li>
                    <li>Compatibility issues with your device or browser that cannot be remedied</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Purchase and Billing Errors</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Duplicate purchases made in error due to system glitches</li>
                    <li>Unauthorized charges on your account</li>
                    <li>Billing errors or incorrect pricing applied</li>
                    <li>Currency conversion errors or unexpected fees</li>
                  </ul>
                  <h3 className="text-xl font-semibold mb-3">Content and Service Issues</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                    <li>Content significantly different from description or preview</li>
                    <li>Service unavailability for extended periods (more than 7 days)</li>
                    <li>Missing features or functionality as advertised</li>
                    <li>Quality issues that significantly impact the educational value</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Refund Timeframe</h2>
                  <p className="text-muted-foreground mb-4">
                    Refund requests must be submitted within 30 days of the original purchase date. Requests submitted after this period may not be eligible for a refund unless exceptional circumstances apply.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Non-Refundable Items</h2>
                  <p className="text-muted-foreground mb-4">
                    The following items are generally not eligible for refunds:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Digital content that has been downloaded or accessed</li>
                    <li>Subscription services after the trial period</li>
                    <li>Customized or personalized content</li>
                    <li>Third-party services or products</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Refund Process</h2>
                  <p className="text-muted-foreground mb-4">
                    To request a refund, please follow these steps:
                  </p>
                  <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                    <li>Contact our support team at refunds@contenthubpro.com</li>
                    <li>Provide your order number and reason for the refund request</li>
                    <li>Include any relevant documentation or screenshots</li>
                    <li>Allow 5-7 business days for review and processing</li>
                  </ol>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Processing Time</h2>
                  <p className="text-muted-foreground mb-4">
                    Once your refund request is approved, processing times vary by payment method:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Credit/Debit Cards: 5-10 business days</li>
                    <li>PayPal: 3-5 business days</li>
                    <li>Bank Transfer: 7-14 business days</li>
                    <li>Digital Wallets: 1-3 business days</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Partial Refunds</h2>
                  <p className="text-muted-foreground mb-4">
                    In some cases, partial refunds may be offered for:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Subscription services used for part of the billing period</li>
                    <li>Bundle purchases where only some items are refundable</li>
                    <li>Services that were partially delivered</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Chargebacks</h2>
                  <p className="text-muted-foreground mb-4">
                    If you initiate a chargeback through your payment provider without first contacting us, we reserve the right to suspend access to your account and services until the matter is resolved.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground">
                    For refund requests or questions about this policy, please contact us:
                    <br />
                    Email: refunds@contenthubpro.com
                    <br />
                    Support: support@contenthubpro.com
                    <br />
                    Phone: +1 (555) 123-4567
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
