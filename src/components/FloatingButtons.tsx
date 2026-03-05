import { Phone, MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/918460433863?text=Hi!%20I'd%20like%20to%20enquire%20about%20The%20Five%20Elements."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-500 flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="text-foreground" size={24} />
      </a>
      <a
        href="tel:08460433863"
        className="w-14 h-14 rounded-full btn-gold flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Call The Five Elements"
      >
        <Phone className="text-background" size={22} />
      </a>
    </div>
  );
};

export default FloatingButtons;
