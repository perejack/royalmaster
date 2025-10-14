import React from "react";
import { Shield, Truck, Star, Headphones, Award, Wrench } from "lucide-react";
import { openWhatsApp, callPhone } from "@/utils/whatsapp";

const WhyChooseUs = () => {
  const handleConsultation = () => {
    const message = "Hi! I'd like to get a free consultation for my roofing project.";
    openWhatsApp(message);
  };
  const features = [
    {
      icon: Shield,
      title: "Premium Quality Materials",
      description: "All our mabati sheets are manufactured using the finest galvanized steel with advanced protective coatings for maximum durability.",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Truck,
      title: "Free Nationwide Delivery",
      description: "Enjoy complimentary delivery across Kenya for all orders. We ensure your mabati arrives safely and on time at your doorstep.",
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: Star,
      title: "Industry-Leading Warranty",
      description: "Confidence in our products backed by comprehensive warranties up to 25 years, ensuring your investment is protected.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Headphones,
      title: "Expert Customer Support",
      description: "Our experienced team provides professional guidance from product selection to installation support and after-sales service.",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: Award,
      title: "Certified Excellence",
      description: "ISO certified manufacturing processes and KEBS approved products ensure you receive only the highest quality roofing materials.",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: Wrench,
      title: "Professional Installation",
      description: "Access to our network of certified installers who ensure proper installation for optimal performance and warranty compliance.",
      gradient: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 slide-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="text-gradient">Royal Mabati</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover what sets us apart as Kenya's most trusted mabati brand. 
            Our commitment to excellence ensures you get the best value for your investment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 card-gradient rounded-2xl border border-border/30 shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 fade-in-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon with Gradient Background */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={24} />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 shadow-card border border-border/30">
            <h3 className="text-2xl font-bold mb-4">Ready to Experience the Difference?</h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Join thousands of satisfied customers who have chosen Royal Mabati for their roofing needs. 
              Get started with a free consultation today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleConsultation}
                className="inline-flex items-center px-8 py-3 hero-gradient text-white rounded-lg font-semibold shadow-glow hover:shadow-elegant transition-all duration-300 hover:scale-105"
              >
                Get Free Consultation
              </button>
              
              <button
                onClick={callPhone}
                className="inline-flex items-center px-8 py-3 bg-background border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Call +254 752 148 982
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;