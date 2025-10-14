import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Truck } from "lucide-react";
import { Product } from "@/types/product";
import { Link } from "react-router-dom";
import { openWhatsApp } from "@/utils/whatsapp";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const handleQuickOrder = () => {
    const message = `Hi! I'm interested in ${product.name}. Price: KSh ${product.price}/meter. Please send more details.`;
    openWhatsApp(message);
  };

  return (
    <Card className="group overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 card-gradient border-border/50">
      <div className="relative overflow-hidden">
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isOnSale && (
            <Badge variant="destructive" className="font-semibold">
              SALE!
            </Badge>
          )}
          {product.isLimitedOffer && (
            <Badge variant="secondary" className="bg-accent text-accent-foreground font-semibold">
              LIMITED OFFER
            </Badge>
          )}
        </div>
        
        {/* Free Delivery Badge */}
        {product.freeDelivery && (
          <div className="absolute top-3 right-3">
            <Badge variant="outline" className="bg-success text-success-foreground border-success">
              <Truck size={12} className="mr-1" />
              Free Delivery
            </Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-6">
        {/* Product Title */}
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-accent text-accent" />
          ))}
          <span className="text-sm text-muted-foreground ml-2">(4.9)</span>
        </div>
        
        {/* Description */}
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Price */}
        <div className="flex items-baseline space-x-2 mb-6">
          <span className="text-sm text-muted-foreground">Starting from</span>
        </div>
        <div className="flex items-center space-x-2 mb-6">
          <span className="text-2xl font-bold text-primary">
            KSh {product.price.toLocaleString()}
          </span>
          <span className="text-sm text-muted-foreground">/ meter</span>
        </div>
        
        {/* Actions */}
        <div className="flex flex-col gap-2">
          <Link to={`/product/${product.id}`}>
            <Button 
              className="w-full hero-gradient text-white hover:shadow-glow transition-all duration-300"
            >
              View Details
            </Button>
          </Link>
          
          <Button 
            variant="outline" 
            className="w-full border-success text-success hover:bg-success hover:text-success-foreground"
            onClick={handleQuickOrder}
          >
            Quick Order via WhatsApp
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;