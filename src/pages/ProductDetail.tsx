import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, MessageCircle, Shield, Star, Truck, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/types/product";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { openWhatsApp, callPhone } from "@/utils/whatsapp";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'd like to order ${product.name}.

Product Details:
- Name: ${product.name}
- Price: KSh ${product.price}/meter
- Free Delivery: Yes

Please provide:
1. Total cost estimate
2. Delivery timeline
3. Installation options

Thank you!`;
    
    openWhatsApp(message);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-6 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="fade-in-scale">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto rounded-2xl shadow-elegant"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isOnSale && (
                  <Badge variant="destructive" className="font-semibold">SALE!</Badge>
                )}
                {product.isLimitedOffer && (
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">LIMITED OFFER</Badge>
                )}
                {product.freeDelivery && (
                  <Badge variant="outline" className="bg-success text-success-foreground border-success">
                    <Truck size={12} className="mr-1" />
                    Free Delivery
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="slide-in-up">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-accent text-accent" />
              ))}
              <span className="text-muted-foreground ml-2">(4.9) - 127 Reviews</span>
            </div>
            
            {/* Price */}
            <div className="mb-8">
              <div className="text-sm text-muted-foreground mb-2">Starting from</div>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-primary">KSh {product.price.toLocaleString()}</span>
                <span className="text-lg text-muted-foreground">/ meter</span>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
              {product.description}
            </p>
            
            {/* Features */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check size={16} className="text-success flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Colors */}
            {product.colors && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Available Colors</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color, index) => (
                    <Badge key={index} variant="outline" className="px-3 py-1">
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="space-y-4 mb-8">
              <Button 
                size="lg" 
                className="w-full hero-gradient text-white shadow-glow hover:shadow-elegant transition-all duration-300 hover:scale-105"
                onClick={handleWhatsAppOrder}
              >
                <MessageCircle size={20} className="mr-2" />
                Order via WhatsApp
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full border-primary/30 hover:border-primary hover:bg-primary/5"
                onClick={callPhone}
              >
                <Phone size={20} className="mr-2" />
                Call for Quote: +254 752 148 982
              </Button>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">Technical Specifications</h2>
          
          <Card className="shadow-card border-border/30">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-border/30 last:border-b-0">
                    <span className="font-medium text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="font-semibold text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Warranty & Quality Assurance */}
        <div className="mt-16">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6 shadow-card border-border/30">
              <Shield className="mx-auto text-primary mb-4" size={48} />
              <h3 className="font-bold text-lg mb-2">Quality Assured</h3>
              <p className="text-sm text-muted-foreground">
                KEBS certified and ISO quality standards
              </p>
            </Card>
            
            <Card className="text-center p-6 shadow-card border-border/30">
              <Truck className="mx-auto text-success mb-4" size={48} />
              <h3 className="font-bold text-lg mb-2">Free Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Nationwide delivery at no extra cost
              </p>
            </Card>
            
            <Card className="text-center p-6 shadow-card border-border/30">
              <Star className="mx-auto text-accent mb-4" size={48} />
              <h3 className="font-bold text-lg mb-2">Expert Support</h3>
              <p className="text-sm text-muted-foreground">
                Professional installation guidance
              </p>
            </Card>
          </div>
        </div>
      </div>
      
      <WhatsAppFloat />
    </div>
  );
};

export default ProductDetail;