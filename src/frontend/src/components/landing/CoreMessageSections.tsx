import { Card, CardContent } from '@/components/ui/card';
import { Mic, Database, Shield, Users } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function CoreMessageSections() {
  return (
    <section className="py-20">
      <div className="container px-4">
        {/* Transparency in Action */}
        <Reveal>
          <div className="max-w-4xl mx-auto mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Transparency in Action
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We believe that access to clean water information should be simple, clear, and available to everyone. 
                Blue Lens bridges the gap between complex government data and the people who need it most.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Real-Time Updates</h3>
                  <p className="text-sm text-muted-foreground">
                    Get the latest water quality data as soon as it's available
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Community First</h3>
                  <p className="text-sm text-muted-foreground">
                    Designed for residents, not just experts or officials
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="pt-6">
                  <Database className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Official Sources</h3>
                  <p className="text-sm text-muted-foreground">
                    All data comes from verified government databases
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Reveal>

        {/* Using Voice AI and Live Government Data */}
        <Reveal delay={200}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Using Voice AI and Live Government Data
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Blue Lens combines cutting-edge AI technology with official government datasets to make water safety 
                information easy to understand. Ask questions in plain English and get instant, accurate answers.
              </p>
            </div>

            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-2">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mic className="w-10 h-10 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-semibold mb-3">
                      Simple Questions, Clear Answers
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      No need to navigate complex reports or understand technical jargon. Just ask:
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center justify-center md:justify-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>"Is my tap water safe to drink today?"</span>
                      </li>
                      <li className="flex items-center justify-center md:justify-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>"Are there any violations in my area?"</span>
                      </li>
                      <li className="flex items-center justify-center md:justify-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>"What does E. coli contamination mean for my family?"</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
