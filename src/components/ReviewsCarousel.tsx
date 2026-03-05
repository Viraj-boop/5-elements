import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Absolutely loved the ambiance and the food! The Butter Chicken is to die for. Staff was very friendly and attentive. Will definitely come back!",
    date: "2 weeks ago",
  },
  {
    name: "Rahul Deshmukh",
    rating: 4,
    text: "Great place for family dinner. Wide variety of options for both veg and non-veg. The Paneer Tikka was perfectly spiced. Parking is convenient too.",
    date: "1 month ago",
  },
  {
    name: "Ankita Joshi",
    rating: 5,
    text: "Best restaurant in Nashik! We celebrated our anniversary here and the staff made it so special. The Mutton Biryani is outstanding.",
    date: "3 weeks ago",
  },
  {
    name: "Vishal Patil",
    rating: 4,
    text: "Good food quality with reasonable pricing. The Chocolate Lava Cake is a must-try! The ambiance is warm and welcoming for families.",
    date: "1 week ago",
  },
  {
    name: "Sneha Kulkarni",
    rating: 5,
    text: "As a vegan, I was thrilled with the options available. The chefs even customised a dish for me. Truly exceptional service!",
    date: "4 days ago",
  },
];

const ReviewsCarousel = () => {
  const [current, setCurrent] = useState(0);
  const { ref, isInView } = useInView();

  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1));

  // Show 1 on mobile, 3 on desktop
  const getVisibleReviews = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(reviews[(current + i) % reviews.length]);
    }
    return visible;
  };

  return (
    <section id="reviews" className="section-padding" aria-label="Customer reviews">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Reviews</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            What Our <span className="text-gradient-gold italic">Guests</span> Say
          </h2>
          <div className="divider-gold mx-auto" />
        </div>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {getVisibleReviews().map((review, i) => (
              <div
                key={`${review.name}-${i}`}
                className={`glass rounded-xl p-6 transition-all duration-500 ${i === 0 ? "block" : "hidden md:block"}`}
              >
                <Quote className="text-primary/20 mb-4" size={32} />
                <p className="text-foreground/80 text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className={j < review.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}
                    />
                  ))}
                </div>
                <p className="font-display font-semibold text-foreground text-sm">{review.name}</p>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="glass p-2 rounded-full hover:glass-gold transition-all" aria-label="Previous review">
              <ChevronLeft className="text-primary" size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-primary w-6" : "bg-muted-foreground/30"}`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="glass p-2 rounded-full hover:glass-gold transition-all" aria-label="Next review">
              <ChevronRight className="text-primary" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
