import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductsSection />
      <AboutSection />
      <WhyChooseUs />
      <WhatsAppFloat />
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-xl font-bold mb-4">Royal Mabati</h3>
              <p className="text-primary-foreground/80 mb-4 leading-relaxed">
                Kenya's premier manufacturer and distributor of high-quality mabati roofing solutions. 
                Protecting homes with excellence for over 15 years.
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-sm">📞</span>
                <span>+254 752 148 982</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Box Profile</li>
                <li>Versatile</li>
                <li>Romantile</li>
                <li>Corrugated Iron Sheet</li>
                <li>Royal Alu-Zinc</li>
                <li>Royal Tile</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Free Consultation</li>
                <li>Free Delivery</li>
                <li>Installation Guidance</li>
                <li>Quality Warranty</li>
                <li>Customer Support</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-sm text-primary-foreground/60">
              © 2024 Royal Mabati. All rights reserved. | Quality roofing solutions for Kenya.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
