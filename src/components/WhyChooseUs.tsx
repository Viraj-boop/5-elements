import { useInView, useCountUp } from "@/hooks/use-in-view";
import { Award, Users, Clock, ThumbsUp } from "lucide-react";

const stats = [
  { icon: Users, value: 16466, suffix: "+", label: "Happy Guests" },
  { icon: Award, value: 4, suffix: ".4 ★", label: "Average Rating" },
  { icon: Clock, value: 8, suffix: "+", label: "Years Serving" },
  { icon: ThumbsUp, value: 98, suffix: "%", label: "Satisfaction" },
];

const reasons = [
  { title: "Authentic Flavours", desc: "Each dish is crafted using traditional recipes with the freshest local ingredients from Nashik's farms." },
  { title: "Warm Ambiance", desc: "Our elegant interiors and warm lighting create the perfect setting for any occasion." },
  { title: "Family Friendly", desc: "Spacious seating, veg & vegan options, and a welcoming atmosphere for all ages." },
  { title: "Expert Chefs", desc: "Our culinary team brings decades of experience across Indian, Chinese, and Continental cuisines." },
];

const WhyChooseUs = () => {
  const { ref, isInView } = useInView();

  return (
    <section className="section-padding relative overflow-hidden" aria-label="Why choose us">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div ref={ref} className="container mx-auto relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            More Than Just a <span className="text-gradient-gold italic">Restaurant</span>
          </h2>
          <div className="divider-gold mx-auto" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <StatCard key={label} icon={Icon} value={value} suffix={suffix} label={label} isInView={isInView} />
          ))}
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`glass rounded-xl p-6 hover:glass-gold transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100 + 300}ms` }}
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function StatCard({ icon: Icon, value, suffix, label, isInView }: {
  icon: typeof Users; value: number; suffix: string; label: string; isInView: boolean;
}) {
  const count = useCountUp(value, 2000, isInView);
  return (
    <div className="glass-gold rounded-xl p-6 text-center">
      <Icon className="text-primary mx-auto mb-3" size={28} />
      <p className="text-2xl md:text-3xl font-display font-bold text-foreground">
        {count}{suffix}
      </p>
      <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default WhyChooseUs;
