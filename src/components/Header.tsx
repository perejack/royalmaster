import React from "react";
import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import royalLogo from "@/assets/royal-mabati-logo.png";
import { Link } from "react-router-dom";
import { callPhone } from "@/utils/whatsapp";

const Header = () => {
  const phoneNumber = "+254752148982";

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "#products" },
    { name: "About", href: "#about" },
    { name: "Why Choose Us", href: "#why-choose-us" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b shadow-card">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 transition-smooth hover:opacity-80">
          <img 
            src={royalLogo} 
            alt="Royal Mabati" 
            className="h-8 w-auto"
          />
          <span className="text-xl font-bold text-gradient">Royal Mabati</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-muted-foreground hover:text-primary transition-smooth font-medium"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Phone Number - Desktop */}
        <div className="hidden md:flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center space-x-2 border-primary/20 hover:border-primary hover:bg-primary/5"
            onClick={callPhone}
          >
            <Phone size={16} />
            <span className="font-medium">{phoneNumber}</span>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center space-x-3 md:hidden">
          {/* Phone Number - Mobile */}
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-1 px-2"
            onClick={callPhone}
          >
            <Phone size={18} className="text-primary" />
            <span className="text-sm font-medium text-primary">Call</span>
          </Button>

          {/* Mobile Menu Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="p-2">
                <Menu size={20} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-6">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-muted-foreground hover:text-primary transition-smooth py-2"
                  >
                    {item.name}
                  </a>
                ))}
                
                {/* Phone Number in Mobile Menu */}
                <div className="pt-4 border-t">
                  <Button
                    className="w-full flex items-center space-x-2"
                    onClick={callPhone}
                  >
                    <Phone size={18} />
                    <span>Call {phoneNumber}</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;