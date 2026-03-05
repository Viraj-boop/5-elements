import { useInView } from "@/hooks/use-in-view";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

const ContactLocation = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="contact" className="section-padding" aria-label="Contact and location">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Find Us</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Visit <span className="text-gradient-gold italic">The Five Elements</span>
          </h2>
          <div className="divider-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className={`rounded-2xl overflow-hidden h-[350px] md:h-[450px] transition-all duration-700 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.0!2d73.7867!3d19.9975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sThe+Five+Elements!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Five Elements location on Google Maps"
            />
          </div>

          {/* Contact info */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <div className="glass rounded-xl p-6 flex items-start gap-4">
              <MapPin className="text-primary shrink-0 mt-1" size={22} />
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Address</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Lane No 744/1, Near City Centre Mall, Mahatma Nagar, Untwadi Road, Untwadi, Nashik-422008, Maharashtra, India
                </p>
              </div>
            </div>

            <div className="glass rounded-xl p-6 flex items-start gap-4">
              <Phone className="text-primary shrink-0 mt-1" size={22} />
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Phone</h3>
                <a href="tel:08460433863" className="text-sm text-primary hover:text-gold-light transition-colors">
                  08460433863
                </a>
              </div>
            </div>

            <div className="glass rounded-xl p-6 flex items-start gap-4">
              <Clock className="text-primary shrink-0 mt-1" size={22} />
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Mon – Sun: 11:00 AM – 11:00 PM
                </p>
              </div>
            </div>

            <div className="glass rounded-xl p-6 flex items-start gap-4">
              <Mail className="text-primary shrink-0 mt-1" size={22} />
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">Email</h3>
                <a href="mailto:info@thefiveelements.in" className="text-sm text-primary hover:text-gold-light transition-colors">
                  info@thefiveelements.in
                </a>
              </div>
            </div>

            {/* Quick CTA */}
            <div className="flex gap-3">
              <a href="tel:08460433863" className="flex-1 btn-gold text-center py-3 rounded-full text-sm uppercase tracking-wider font-semibold">
                Call Now
              </a>
              <a
                href="https://wa.me/918460433863?text=Hi!%20I'd%20like%20to%20make%20a%20reservation%20at%20The%20Five%20Elements."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-outline-gold text-center py-3 rounded-full text-sm uppercase tracking-wider font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactLocation;
