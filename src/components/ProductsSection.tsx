import React from "react";
import ProductCard from "./ProductCard";
import { products } from "@/types/product";
import { openWhatsApp } from "@/utils/whatsapp";

const ProductsSection = () => {
  const handleConsultation = () => {
    const message = "Hi! I need help choosing the right mabati for my project. Can you assist me?";
    openWhatsApp(message);
  };
  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 slide-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Premium <span className="text-gradient">Mabati Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of high-quality mabati roofing solutions, 
            designed to meet every architectural style and budget requirement.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="fade-in-scale">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 shadow-card">
            <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
            <p className="text-muted-foreground mb-6">
              Our roofing experts are here to help you find the perfect mabati solution for your project.
            </p>
            <button
              onClick={handleConsultation}
              className="inline-flex items-center px-6 py-3 bg-success text-success-foreground rounded-lg font-semibold hover:bg-success/90 transition-colors"
            >
              Get Expert Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;