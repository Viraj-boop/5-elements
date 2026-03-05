import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import aboutImg from "@/assets/about-restaurant.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const images = [
  { src: gallery1, alt: "Outdoor dining at The Five Elements" },
  { src: gallery2, alt: "Chef preparing dishes in the kitchen" },
  { src: gallery3, alt: "Family dinner celebration" },
  { src: gallery4, alt: "Traditional thali spread" },
  { src: aboutImg, alt: "Elegant restaurant interior" },
  { src: heroBg, alt: "Multicuisine food spread" },
];

const GalleryGrid = () => {
  const { ref, isInView } = useInView();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding" aria-label="Photo gallery">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Gallery</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            A Glimpse Into Our <span className="text-gradient-gold italic">World</span>
          </h2>
          <div className="divider-gold mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`relative rounded-xl overflow-hidden group cursor-pointer transition-all duration-700 ${
                i === 0 ? "md:row-span-2" : ""
              } ${isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{ transitionDelay: `${i * 100}ms`, minHeight: i === 0 ? "300px" : "200px" }}
              aria-label={`View ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium uppercase tracking-wider">View</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label="Image lightbox"
        >
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
          />
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-foreground text-2xl font-light"
            aria-label="Close lightbox"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
};

export default GalleryGrid;
