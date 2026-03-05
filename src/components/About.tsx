import { useInView } from "@/hooks/use-in-view";
import aboutImg from "@/assets/about-restaurant.jpg";
import { Utensils, Clock, MapPin, Accessibility } from "lucide-react";

const highlights = [
  { icon: Utensils, label: "Multicuisine", desc: "Indian, Chinese, Continental & more" },
  { icon: Clock, label: "Open Late", desc: "Serving until 11:00 PM daily" },
  { icon: MapPin, label: "Easy Parking", desc: "Free parking for all guests" },
  { icon: Accessibility, label: "Accessible", desc: "Wheelchair friendly & family-oriented" },
];

const About = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="section-padding" aria-label="About us">
      <div ref={ref} className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className={`relative transition-all duration-700 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={aboutImg}
                alt="Interior of The Five Elements restaurant with warm ambient lighting"
                className="w-full h-[400px] md:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-gold rounded-xl p-4 hidden md:block">
              <p className="text-3xl font-display font-bold text-primary">16,466+</p>
              <p className="text-xs text-muted-foreground">Happy Guests</p>
            </div>
          </div>

          {/* Text */}
          <div className={`transition-all duration-700 delay-200 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Where Every Meal Becomes a <span className="text-gradient-gold italic">Celebration</span>
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground leading-relaxed mb-4">
              Nestled in the heart of Mahatma Nagar, Nashik, The Five Elements brings together the finest flavours from across India and the world. Our philosophy is rooted in the ancient concept of five elements — earth, water, fire, air, and space — each reflected in our carefully crafted dishes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              With a warm ambiance, friendly staff, and a menu that caters to every palate — from hearty non-veg curries to exquisite vegan creations — we've earned the trust of over 16,000 happy diners. Whether it's a family dinner, a date night, or a casual meal with friends, every visit is an experience.
            </p>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="glass rounded-xl p-4 hover:glass-gold transition-all duration-300">
                  <Icon className="text-primary mb-2" size={20} />
                  <p className="font-semibold text-foreground text-sm">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
