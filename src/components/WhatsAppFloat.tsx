import React from "react";
import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "@/utils/whatsapp";

const WhatsAppFloat = () => {
  const handleWhatsAppClick = () => {
    const message = "Hi! I'm interested in Royal Mabati products. Please tell me more.";
    openWhatsApp(message);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        className="group flex items-center bg-success hover:bg-success/90 text-success-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 whatsapp-pulse"
        aria-label="Chat with us on WhatsApp"
      >
        {/* Mobile: Icon only */}
        <div className="flex md:hidden items-center justify-center w-14 h-14">
          <MessageCircle size={24} />
        </div>
        
        {/* Desktop: Full button with text */}
        <div className="hidden md:flex items-center px-6 py-3 space-x-3">
          <MessageCircle size={24} />
          <div className="text-left">
            <div className="font-semibold text-sm">Talk to Us</div>
            <div className="text-xs opacity-90">We're online!</div>
          </div>
        </div>
        
        {/* Notification dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
      </button>
    </div>
  );
};

export default WhatsAppFloat;