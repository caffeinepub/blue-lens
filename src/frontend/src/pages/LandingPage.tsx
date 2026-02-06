import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Droplet, Shield, TrendingUp, MessageSquare, MapPin, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import CoreMessageSections from '@/components/landing/CoreMessageSections';
import ResidentFocusedSection from '@/components/landing/ResidentFocusedSection';
import CallToActionSection from '@/components/landing/CallToActionSection';

export default function LandingPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/blue-lens-hero-bg.dim_2400x1350.png"
            alt="Clean flowing water"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        {/* Ripple Overlay */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay animate-float">
          <img
            src="/assets/generated/water-ripple-overlay.dim_2048x2048.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 text-center px-4">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <Badge variant="secondary" className="mb-4 text-sm px-4 py-1.5">
              Public Health Transparency Platform
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
              Blue Lens is <span className="text-primary">Public Health</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Trusted, transparent, real-time water quality data that empowers communities and protects public health
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/map">
                <Button size="lg" className="text-lg px-8 h-12 shadow-lg hover:shadow-xl transition-shadow">
                  Explore Water Quality
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/assistant">
                <Button size="lg" variant="outline" className="text-lg px-8 h-12">
                  Ask the AI Assistant
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Message Sections */}
      <CoreMessageSections />

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Comprehensive Water Safety Monitoring
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to understand and track water quality in your community
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Reveal delay={100}>
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <MapPin className="w-10 h-10 text-primary mb-2" />
                  <CardTitle>Interactive Map</CardTitle>
                  <CardDescription>
                    Visualize water quality across regions with real-time data and compliance status
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delay={200}>
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <AlertTriangle className="w-10 h-10 text-warning mb-2" />
                  <CardTitle>Violation Tracking</CardTitle>
                  <CardDescription>
                    Monitor active violations, pending investigations, and resolution timelines
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delay={300}>
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <TrendingUp className="w-10 h-10 text-success mb-2" />
                  <CardTitle>Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Track compliance trends, regional performance, and download detailed reports
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delay={400}>
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <MessageSquare className="w-10 h-10 text-accent mb-2" />
                  <CardTitle>AI Assistant</CardTitle>
                  <CardDescription>
                    Get instant answers about water safety, violations, and contamination risks
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delay={500}>
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Shield className="w-10 h-10 text-primary mb-2" />
                  <CardTitle>Compliance Status</CardTitle>
                  <CardDescription>
                    Real-time compliance monitoring with clear, easy-to-understand indicators
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delay={600}>
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CheckCircle2 className="w-10 h-10 text-success mb-2" />
                  <CardTitle>Trusted Data</CardTitle>
                  <CardDescription>
                    Official government datasets combined with AI to make information accessible
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Resident Focused Section */}
      <ResidentFocusedSection />

      {/* Call to Action */}
      <CallToActionSection />
    </div>
  );
}
