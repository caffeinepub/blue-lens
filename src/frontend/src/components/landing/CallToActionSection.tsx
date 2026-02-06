import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Shield, Heart, Users } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';

export default function CallToActionSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/cta-water-caustics-bg.dim_2400x800.png"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
      </div>

      <div className="container relative z-10 px-4">
        <Reveal>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              A Bridge Between Government and Citizens
            </h2>
            
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="flex items-center gap-2 text-lg">
                <Shield className="w-6 h-6 text-primary" />
                <span className="font-semibold">Trust</span>
              </div>
              <div className="flex items-center gap-2 text-lg">
                <Heart className="w-6 h-6 text-primary" />
                <span className="font-semibold">Transparency</span>
              </div>
              <div className="flex items-center gap-2 text-lg">
                <Users className="w-6 h-6 text-primary" />
                <span className="font-semibold">Public Safety</span>
              </div>
            </div>

            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Blue Lens empowers communities with the information they need to make informed decisions about their 
              water safety. We believe transparency builds trust, and trust protects public health.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/map">
                <Button size="lg" className="text-lg px-8 h-14 shadow-lg hover:shadow-xl transition-shadow">
                  Explore the Platform
                </Button>
              </Link>
              <Link to="/assistant">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 bg-background/80 backdrop-blur">
                  Talk to the AI Assistant
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
