import React from "react";
import { Shield, Award, Users, Clock } from "lucide-react";
import aboutImage from "@/assets/about-us.jpg";
import { openWhatsApp } from "@/utils/whatsapp";

const AboutSection = () => {
  const handleLearnMore = () => {
    const message = "Hi! I'd like to learn more about Royal Mabati and your products.";
    openWhatsApp(message);
  };
  const stats = [
    {
      icon: Clock,
      value: "15+",
      label: "Years of Excellence",
      description: "Serving Kenya with quality roofing solutions"
    },
    {
      icon: Users,
      value: "50K+",
      label: "Happy Customers",
      description: "Satisfied homeowners across the country"
    },
    {
      icon: Shield,
      value: "25",
      label: "Year Warranty",
      description: "Comprehensive protection guarantee"
    },
    {
      icon: Award,
      value: "#1",
      label: "Mabati Brand",
      description: "Kenya's most trusted roofing brand"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="slide-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-gradient">Royal Mabati</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              For over 15 years, Royal Mabati has been Kenya's leading manufacturer 
              and distributor of premium quality roofing materials. We specialize in 
              providing durable, weather-resistant mabati solutions that protect 
              your most valuable investment - your home.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our commitment to excellence extends beyond just manufacturing. We provide 
              comprehensive roofing solutions including expert consultation, professional 
              installation guidance, and unmatched after-sales support. Every sheet of 
              mabati that leaves our facility is tested for quality and durability.
            </p>

            {/* Mission Points */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <Shield className="text-primary mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground">Quality Assurance</h4>
                  <p className="text-sm text-muted-foreground">Every product meets international standards for durability and performance.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="text-primary mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground">Innovation Excellence</h4>
                  <p className="text-sm text-muted-foreground">Continuous research and development for better roofing solutions.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Users className="text-primary mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground">Customer Focus</h4>
                  <p className="text-sm text-muted-foreground">Your satisfaction and peace of mind is our top priority.</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleLearnMore}
              className="inline-flex items-center px-6 py-3 hero-gradient text-white rounded-lg font-semibold shadow-glow hover:shadow-elegant transition-all duration-300 hover:scale-105"
            >
              Learn More About Us
            </button>
          </div>
          
          {/* Image and Stats */}
          <div className="fade-in-scale">
            <div className="relative">
              <img
                src={aboutImage}
                alt="Royal Mabati team and facility"
                className="w-full h-auto rounded-2xl shadow-elegant"
              />
              
              {/* Floating Stats */}
              <div className="absolute -bottom-8 -left-8 bg-card rounded-xl p-6 shadow-card border border-border/50">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Quality Guaranteed</div>
                </div>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 card-gradient rounded-xl border border-border/30 hover:shadow-card transition-all duration-300">
                  <stat.icon className="mx-auto text-primary mb-2" size={24} />
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;