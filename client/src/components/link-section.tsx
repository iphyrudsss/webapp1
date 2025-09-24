import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Copy, Check } from "lucide-react";

const PRESENTATION_URL = "https://docs.google.com/presentation/d/1Vjb9ja-aemrRWvR4VyFd43fWypdowXJ2Gj7Wd7VCiTE/edit?usp=sharing";

export function LinkSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(PRESENTATION_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = PRESENTATION_URL;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section className="py-20 gradient-link">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Access Your Premium Resource
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here's your exclusive access to our premium Google Presentation. This comprehensive resource contains valuable insights and strategies curated by our expert team.
        </p>
        
        <Card className="p-8 shadow-lg border border-border">
          <CardContent className="p-0">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Premium Google Presentation
            </h3>
            <p className="text-muted-foreground mb-6">
              Comprehensive guide with expert insights and actionable strategies for professional growth and productivity enhancement.
            </p>
            
            <div className="bg-muted p-4 rounded-lg mb-6">
              <p className="text-sm text-muted-foreground font-mono break-all" data-testid="link-url">
                {PRESENTATION_URL}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
                data-testid="button-open-link"
              >
                <a 
                  href={PRESENTATION_URL}
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Link
                </a>
              </Button>
              <Button 
                onClick={handleCopyLink}
                variant="outline"
                className={`border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 ${
                  copied ? 'bg-accent text-accent-foreground' : ''
                }`}
                data-testid="button-copy-link"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                  </>
                )}
              </Button>
            </div>
            
            {copied && (
              <p className="text-accent font-medium mt-4" data-testid="copy-success">
                Link copied to clipboard!
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
