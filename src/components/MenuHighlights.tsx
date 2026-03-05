import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import menuStarter from "@/assets/menu-starter.jpg";
import menuMain from "@/assets/menu-main.jpg";
import menuDessert from "@/assets/menu-dessert.jpg";
import menuBeverage from "@/assets/menu-beverage.jpg";

type Category = "starters" | "mains" | "desserts" | "beverages";

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  veg: boolean;
  tag?: string;
}

const categories: { key: Category; label: string; image: string }[] = [
  { key: "starters", label: "Starters", image: menuStarter },
  { key: "mains", label: "Main Course", image: menuMain },
  { key: "desserts", label: "Desserts", image: menuDessert },
  { key: "beverages", label: "Beverages", image: menuBeverage },
];

const menuItems: Record<Category, MenuItem[]> = {
  starters: [
    { name: "Paneer Tikka", desc: "Marinated cottage cheese grilled to perfection with spices", price: "₹289", veg: true, tag: "Bestseller" },
    { name: "Chicken Lollipop", desc: "Crispy fried chicken drumettes with spicy sauce", price: "₹329", veg: false, tag: "Popular" },
    { name: "Veg Manchurian", desc: "Golden fried vegetable balls in tangy Manchurian sauce", price: "₹249", veg: true },
    { name: "Tandoori Prawns", desc: "Jumbo prawns marinated in tandoori spices, chargrilled", price: "₹449", veg: false },
  ],
  mains: [
    { name: "Butter Chicken", desc: "Tender chicken in rich, creamy tomato-butter gravy", price: "₹379", veg: false, tag: "Signature" },
    { name: "Dal Makhani", desc: "Slow-cooked black lentils in buttery, smoky gravy", price: "₹269", veg: true, tag: "Must Try" },
    { name: "Mutton Biryani", desc: "Fragrant basmati rice layered with spiced mutton", price: "₹429", veg: false },
    { name: "Paneer Butter Masala", desc: "Cottage cheese cubes in luscious tomato cream sauce", price: "₹299", veg: true },
  ],
  desserts: [
    { name: "Gulab Jamun", desc: "Warm milk dumplings soaked in rose-cardamom syrup", price: "₹149", veg: true, tag: "Classic" },
    { name: "Chocolate Lava Cake", desc: "Warm chocolate cake with molten center, served with ice cream", price: "₹229", veg: true },
    { name: "Rasmalai", desc: "Soft paneer discs in saffron-infused chilled milk", price: "₹179", veg: true },
    { name: "Brownie Sundae", desc: "Fudgy brownie topped with vanilla ice cream & hot fudge", price: "₹249", veg: true },
  ],
  beverages: [
    { name: "Masala Chai", desc: "Traditional spiced Indian tea brewed to perfection", price: "₹79", veg: true },
    { name: "Mango Lassi", desc: "Creamy yogurt blended with Alphonso mango pulp", price: "₹149", veg: true, tag: "Refreshing" },
    { name: "Cold Coffee", desc: "Chilled coffee blended with ice cream and chocolate", price: "₹179", veg: true },
    { name: "Fresh Lime Soda", desc: "Zesty lime with soda, mint & a touch of chaat masala", price: "₹99", veg: true },
  ],
};

const MenuHighlights = () => {
  const [active, setActive] = useState<Category>("starters");
  const { ref, isInView } = useInView();

  const activeCategory = categories.find((c) => c.key === active)!;

  return (
    <section id="menu" className="section-padding relative" aria-label="Menu highlights">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">Our Menu</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Crafted with <span className="text-gradient-gold italic">Passion</span>
          </h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            From aromatic starters to decadent desserts, every dish tells a story of flavour, tradition, and innovation.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                active === cat.key
                  ? "btn-gold"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden h-[300px] md:h-auto">
            <img
              src={activeCategory.image}
              alt={`${activeCategory.label} at The Five Elements`}
              className="w-full h-full object-cover transition-all duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          {/* Items */}
          <div className="space-y-4">
            {menuItems[active].map((item, i) => (
              <div
                key={item.name}
                className="glass rounded-xl p-5 hover:glass-gold transition-all duration-300 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-3 h-3 rounded-sm border-2 ${item.veg ? "border-green-500" : "border-red-500"}`}>
                        <span className={`block w-1.5 h-1.5 rounded-full m-[1px] ${item.veg ? "bg-green-500" : "bg-red-500"}`} />
                      </span>
                      <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="text-[10px] uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <p className="font-display font-bold text-primary text-lg whitespace-nowrap">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
