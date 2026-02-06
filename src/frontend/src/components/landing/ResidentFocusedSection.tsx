import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, Search, Bell } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function ResidentFocusedSection() {
  return (
    <section className="py-20">
      <div className="container px-4">
        <Reveal>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Built for Residents
              </h2>
              <p className="text-2xl text-primary font-semibold mb-4">
                Data that helps residents quickly check the status of their local water supply
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We know that understanding water quality reports can be confusing. That's why Blue Lens translates 
                complex compliance data into simple, actionable information you can trust.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardContent className="pt-6 text-center">
                  <Home className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Check Your Area</h3>
                  <p className="text-sm text-muted-foreground">
                    Enter your location to see water quality scores and any active alerts
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <Search className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Understand Results</h3>
                  <p className="text-sm text-muted-foreground">
                    Plain-English explanations of what compliance and violations mean
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <Bell className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Stay Informed</h3>
                  <p className="text-sm text-muted-foreground">
                    Track violations and see when issues are resolved in your community
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-muted/50 rounded-lg p-8 border-2">
              <div className="max-w-2xl mx-auto text-center">
                <h3 className="text-xl font-semibold mb-3">
                  What does "compliance" mean?
                </h3>
                <p className="text-muted-foreground mb-6">
                  When a water system is "compliant," it means the water meets all federal and state safety standards. 
                  Non-compliance means there's an issue that needs to be addressed—like contamination or a violation 
                  of safety rules. Blue Lens shows you both the status and what's being done to fix any problems.
                </p>
                <Link to="/map">
                  <Button size="lg">
                    Check Your Local Water Status
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
