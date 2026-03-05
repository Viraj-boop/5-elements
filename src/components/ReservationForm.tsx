import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { toast } from "sonner";

const ReservationForm = () => {
  const { ref, isInView } = useInView();
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", guests: "2" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "").slice(-10))) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    toast.success(
      `Table reserved! We'll see you on ${form.date} at ${form.time}. A confirmation will be sent to your phone.`,
      { duration: 6000 }
    );
    setForm({ name: "", phone: "", date: "", time: "", guests: "2" });
  };

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  // Get tomorrow's date as min
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <section id="reservation" className="section-padding relative overflow-hidden" aria-label="Reserve a table">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div ref={ref} className="container mx-auto relative z-10 max-w-2xl">
        <div className={`text-center mb-10 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Reservation</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Book Your <span className="text-gradient-gold italic">Table</span>
          </h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="text-muted-foreground">Secure your perfect dining experience. We recommend booking in advance for weekends and holidays.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`glass rounded-2xl p-6 md:p-8 space-y-5 transition-all duration-700 delay-200 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="res-name" className="block text-sm text-muted-foreground mb-1.5 uppercase tracking-wider">Full Name *</label>
              <input
                id="res-name"
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                maxLength={100}
                className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label htmlFor="res-phone" className="block text-sm text-muted-foreground mb-1.5 uppercase tracking-wider">Phone Number *</label>
              <input
                id="res-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                maxLength={15}
                className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                placeholder="10-digit number"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-5">
            <div>
              <label htmlFor="res-date" className="block text-sm text-muted-foreground mb-1.5 uppercase tracking-wider">Date *</label>
              <input
                id="res-date"
                type="date"
                value={form.date}
                min={minDate}
                onChange={(e) => update("date", e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="res-time" className="block text-sm text-muted-foreground mb-1.5 uppercase tracking-wider">Time *</label>
              <input
                id="res-time"
                type="time"
                value={form.time}
                onChange={(e) => update("time", e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="res-guests" className="block text-sm text-muted-foreground mb-1.5 uppercase tracking-wider">Guests</label>
              <select
                id="res-guests"
                value={form.guests}
                onChange={(e) => update("guests", e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-gold py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold disabled:opacity-50"
          >
            {isSubmitting ? "Reserving..." : "Confirm Reservation"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ReservationForm;
