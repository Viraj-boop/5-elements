import { Star, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Elegant multicuisine dining spread at The Five Elements restaurant"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Rating badge */}
        <div className="inline-flex items-center gap-2 glass-gold px-4 py-2 rounded-full mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < 4 ? "fill-primary text-primary" : "fill-primary/40 text-primary/40"}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-primary">4.4</span>
          <span className="text-xs text-muted-foreground">|</span>
          <span className="text-xs text-muted-foreground">16,466+ Reviews</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          Experience the{" "}
          <span className="text-gradient-gold italic">Five Elements</span>
          <br />
          of Taste
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 animate-fade-up font-body" style={{ animationDelay: "0.6s" }}>
          Nashik's premier multicuisine destination — where earth, water, fire, air & space unite on your plate.
        </p>

        <p className="text-sm text-muted-foreground mb-10 animate-fade-up" style={{ animationDelay: "0.7s" }}>
          Dine-in · Delivery · Takeaway &nbsp;|&nbsp; Open until 11:00 PM
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.8s" }}>
          <a href="#reservation" className="btn-gold px-8 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold">
            Reserve a Table
          </a>
          <a href="#menu" className="btn-outline-gold px-8 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold">
            Explore Menu
          </a>
          <a href="tel:08460433863" className="btn-outline-gold px-8 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold">
            Call Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float" aria-label="Scroll down">
        <ChevronDown className="text-primary/60" size={28} />
      </a>
    </section>
  );
};

export default Hero;
