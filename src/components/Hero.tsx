import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/hero-house.jpg";
import { callPhone } from "@/utils/whatsapp";

const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background to-muted/30 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,119,198,0.3),transparent)] dark:bg-[radial-gradient(ellipse_at_top,rgba(120,119,198,0.1),transparent)]" />
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Content */}
        <div className="slide-in-up">
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-current" />
              ))}
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              Kenya's #1 Mabati Brand
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Premium{" "}
            <span className="text-gradient">Mabati Roofing</span>{" "}
            Solutions for Your Dream Home
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Discover Kenya's finest collection of high-quality mabati roofing sheets. 
            From corrugated iron to elegant tile profiles, we provide durable, 
            weather-resistant solutions that protect and beautify your home.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="hero-gradient text-white shadow-glow hover:shadow-elegant transition-all duration-300 hover:scale-105"
              onClick={scrollToProducts}
            >
              Explore Products
              <ArrowRight size={20} className="ml-2" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 hover:border-primary hover:bg-primary/5 transition-smooth"
              onClick={callPhone}
            >
              Call for Quote
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border/50">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Quality Assured</div>
            </div>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="fade-in-scale floating-animation">
          <div className="relative">
            <img
              src={heroImage}
              alt="Beautiful house with Royal Mabati roofing"
              className="w-full h-auto rounded-2xl shadow-elegant"
            />
            
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold shadow-lg animate-bounce">
              Free Delivery!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;