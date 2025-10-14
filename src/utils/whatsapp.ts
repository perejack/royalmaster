import { toast } from "sonner";

const PHONE_NUMBER = "254752148982";

export const openWhatsApp = (message: string) => {
  try {
    // Clean the message to avoid encoding issues
    const cleanMessage = message.replace(/[^\w\s\-.,!?()]/g, '');
    
    // Try multiple WhatsApp URL formats
    const urls = [
      `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(cleanMessage)}`,
      `https://web.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodeURIComponent(cleanMessage)}`,
      `whatsapp://send?phone=${PHONE_NUMBER}&text=${encodeURIComponent(cleanMessage)}`
    ];
    
    // Try opening WhatsApp, with fallbacks
    let opened = false;
    
    for (const url of urls) {
      try {
        const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
        if (newWindow && !newWindow.closed) {
          opened = true;
          break;
        }
      } catch (error) {
        console.warn(`Failed to open WhatsApp with URL: ${url}`, error);
        continue;
      }
    }
    
    if (!opened) {
      // If all WhatsApp methods fail, show manual instructions
      showManualWhatsAppInstructions(cleanMessage);
    }
    
  } catch (error) {
    console.error('WhatsApp integration error:', error);
    showManualWhatsAppInstructions(message);
  }
};

const showManualWhatsAppInstructions = (message: string) => {
  toast.error("WhatsApp blocked by your network", {
    description: "Please manually contact us",
    action: {
      label: "Copy Number",
      onClick: () => {
        navigator.clipboard.writeText(`+${PHONE_NUMBER}`).then(() => {
          toast.success("Phone number copied!", {
            description: "Now open WhatsApp manually and paste the number"
          });
        }).catch(() => {
          toast.info(`Call or WhatsApp: +${PHONE_NUMBER}`, {
            description: "Message: " + message.substring(0, 100),
            duration: 10000
          });
        });
      }
    },
    duration: 8000
  });
};

export const callPhone = () => {
  try {
    window.open(`tel:+${PHONE_NUMBER}`, '_self');
  } catch (error) {
    toast.info(`Call us at: +${PHONE_NUMBER}`, {
      description: "Click to copy the number",
      action: {
        label: "Copy",
        onClick: () => {
          navigator.clipboard.writeText(`+${PHONE_NUMBER}`).then(() => {
            toast.success("Phone number copied!");
          });
        }
      }
    });
  }
};