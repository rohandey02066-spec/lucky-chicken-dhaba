import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllMenuItems, useGetShopInfo } from "@/hooks/useQueries";
import { ChefHat, Clock, Flame, MapPin, Phone, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { MenuItem } from "./backend.d";

// ── Fallback menu items (shown while backend loads or if empty) ─────────────
const FALLBACK_MENU: MenuItem[] = [
  {
    id: 1n,
    name: "Butter Chicken",
    description:
      "Tender chicken in a rich, velvety tomato-cream sauce with aromatic spices and a hint of kasuri methi. Our signature dish.",
    category: "Chicken",
    price: 220n,
  },
  {
    id: 2n,
    name: "Chicken Gavthi",
    description:
      "Authentic country-style chicken slow-cooked in traditional masala. Farm-fresh desi chicken with bold rustic flavors.",
    category: "Special",
    price: 280n,
  },
  {
    id: 3n,
    name: "Sekelu Chicken",
    description:
      "Marinated chicken pieces grilled on skewers over hot charcoal. Smoky, charred, and bursting with tandoor spices.",
    category: "Grill",
    price: 260n,
  },
  {
    id: 4n,
    name: "Mamna",
    description:
      "Classic dhaba-style chicken preparation cooked in whole spices and onion-tomato masala. A local favorite for generations.",
    category: "Chicken",
    price: 240n,
  },
  {
    id: 5n,
    name: "Tandoori Chicken",
    description:
      "Half chicken marinated overnight in yoghurt and spices, roasted in a clay tandoor. Served with mint chutney and onions.",
    category: "Grill",
    price: 320n,
  },
  {
    id: 6n,
    name: "Chicken Masala",
    description:
      "Hearty dhaba-style chicken in a thick, spiced onion-tomato gravy. Best enjoyed with butter roti fresh from the tawa.",
    category: "Chicken",
    price: 230n,
  },
];

// ── Item image mapping ─────────────────────────────────────────────────────
const ITEM_IMAGES: Record<string, string> = {
  "Butter Chicken": "/assets/generated/butter-chicken.dim_600x400.jpg",
  "Chicken Gavthi": "/assets/generated/gavthi-chicken.dim_600x400.jpg",
  "Sekelu Chicken": "/assets/generated/sekelu-chicken.dim_600x400.jpg",
  Mamna: "/assets/generated/mamna-chicken.dim_600x400.jpg",
};

function getItemImage(name: string): string | null {
  return ITEM_IMAGES[name] ?? null;
}

function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    Chicken: "bg-amber-100 text-amber-800 border-amber-200",
    Special: "bg-red-100 text-red-800 border-red-200",
    Grill: "bg-orange-100 text-orange-800 border-orange-200",
  };
  return map[category] ?? "bg-stone-100 text-stone-700 border-stone-200";
}

// ── Hero Section ────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <header
      data-ocid="hero.section"
      className="relative w-full min-h-[520px] md:min-h-[600px] flex items-end overflow-hidden"
    >
      {/* Hero image */}
      <img
        src="/assets/generated/hero-banner.dim_1200x500.jpg"
        alt="Lucky Chicken Dhaba ambiance"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />

      {/* Gradient overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Floating decorative elements */}
      <div className="absolute top-8 right-8 md:top-12 md:right-16 opacity-30">
        <Flame className="w-16 h-16 text-amber-300" strokeWidth={1} />
      </div>
      <div className="absolute top-10 left-8 md:top-16 md:left-12 opacity-20">
        <ChefHat className="w-12 h-12 text-amber-200" strokeWidth={1} />
      </div>

      {/* Hero content */}
      <div className="relative z-10 w-full px-6 md:px-12 pb-12 md:pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Lucky tag */}
          <div className="animate-fade-in-up mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-200 text-sm font-body tracking-widest uppercase">
              <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
              Navsari's Finest
              <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
            </span>
          </div>

          {/* Shop name */}
          <h1 className="animate-fade-in-up-delay-1 font-display text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-3">
            <span className="text-amber-300">Lucky</span>{" "}
            <span className="italic">Chicken</span>
            <br />
            <span className="text-3xl md:text-4xl lg:text-5xl font-bold not-italic text-amber-100/90">
              Dhaba
            </span>
          </h1>

          {/* Tagline */}
          <p className="animate-fade-in-up-delay-2 font-body text-lg md:text-xl text-amber-100/80 mb-6 max-w-xl">
            Authentic flavors, open fires &amp; the warmth of a real dhaba —
            right here in Navsari.
          </p>

          {/* Address */}
          <div className="animate-fade-in-up-delay-3 flex items-start gap-2 text-amber-200/70 font-body text-sm md:text-base">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" />
            <span>Front of Fork and Spoon, Italva Road, Navsari</span>
          </div>
        </div>
      </div>

      {/* Decorative bottom wave */}
      <div
        className="absolute bottom-0 left-0 right-0 h-8 bg-dhaba-cream"
        style={{
          clipPath: "ellipse(55% 100% at 50% 100%)",
        }}
      />
    </header>
  );
}

// ── Info Strip ─────────────────────────────────────────────────────────────
function InfoStrip() {
  return (
    <section className="bg-dhaba-earth text-amber-100">
      <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm font-body">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Open Daily: 11 AM – 11 PM</span>
        </div>
        <div className="hidden sm:block w-px h-4 bg-amber-700" />
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-amber-400" />
          <span>Call for Takeaway & Party Orders</span>
        </div>
        <div className="hidden sm:block w-px h-4 bg-amber-700" />
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-amber-400" />
          <span>Italva Road, Navsari</span>
        </div>
      </div>
    </section>
  );
}

// ── Menu Card ───────────────────────────────────────────────────────────────
interface MenuCardProps {
  item: MenuItem;
  index: number;
}

function MenuCard({ item, index }: MenuCardProps) {
  const image = getItemImage(item.name);

  return (
    <motion.article
      data-ocid={`menu.item.${index}`}
      className="card-hover bg-card rounded-2xl overflow-hidden shadow-md border border-border group cursor-default"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.08,
        ease: "easeOut",
      }}
    >
      {/* Image area */}
      <div className="relative h-44 overflow-hidden bg-muted">
        {image ? (
          <img
            src={image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
            <ChefHat className="w-12 h-12 text-amber-300" strokeWidth={1} />
          </div>
        )}
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full border font-body ${getCategoryColor(item.category)}`}
          >
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-bold text-foreground leading-tight">
            {item.name}
          </h3>
          {/* Price */}
          <div className="shrink-0">
            <span className="price-badge text-white text-sm font-bold font-body px-3 py-1 rounded-full inline-block">
              ₹{Number(item.price)}
            </span>
          </div>
        </div>
        <p className="text-muted-foreground text-sm font-body leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

// ── Skeleton Card ───────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-md border border-border">
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-7 w-16 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
}

// ── Menu Section ────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Chicken", "Special", "Grill"];

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: menuItems, isLoading } = useGetAllMenuItems();

  // Use backend data if available and non-empty, else fallback
  const allItems: MenuItem[] =
    menuItems && menuItems.length > 0 ? menuItems : FALLBACK_MENU;

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [allItems, activeCategory]);

  // Derive available categories from actual items
  const availableCategories = useMemo(() => {
    const cats = new Set(allItems.map((i) => i.category));
    return CATEGORIES.filter((c) => c === "All" || cats.has(c));
  }, [allItems]);

  return (
    <section
      data-ocid="menu.section"
      className="py-16 px-4 md:px-6 bg-dhaba-cream"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-10">
          <div className="spice-divider mb-6">
            <span className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground">
              Our Menu
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-foreground mb-3">
            What's <span className="text-dhaba-red italic">Cooking</span> Today
          </h2>
          <p className="font-body text-muted-foreground max-w-md mx-auto text-base">
            Every dish crafted fresh, every day — with spices that tell a story
            and flavors you won't forget.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid="menu.tab"
              onClick={() => setActiveCategory(cat)}
              className={`
                px-5 py-2 rounded-full font-body font-semibold text-sm transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
                ${
                  activeCategory === cat
                    ? "bg-dhaba-earth text-amber-100 shadow-md scale-105"
                    : "bg-white text-muted-foreground hover:bg-muted border border-border hover:scale-105"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="menu.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((key) => (
              <SkeletonCard key={key} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filteredItems.length === 0 && (
          <div
            data-ocid="menu.empty_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <ChefHat
                className="w-9 h-9 text-muted-foreground"
                strokeWidth={1.5}
              />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-1">
              Nothing here yet
            </h3>
            <p className="font-body text-muted-foreground text-sm">
              No items in <strong>{activeCategory}</strong> category right now.
              Check back soon!
            </p>
          </div>
        )}

        {/* Menu grid */}
        {!isLoading && filteredItems.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {filteredItems.map((item, idx) => (
                <MenuCard key={String(item.id)} item={item} index={idx + 1} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

// ── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      data-ocid="footer.section"
      className="bg-dhaba-earth text-amber-100"
    >
      {/* Main footer */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-display text-3xl font-black text-amber-300 mb-2">
              Lucky Chicken
              <span className="block text-lg font-bold text-amber-200/70 not-italic">
                Dhaba
              </span>
            </h3>
            <p className="font-body text-sm text-amber-200/60 leading-relaxed">
              Bringing the authentic taste of the dhaba to your table — with
              every bite steeped in tradition and spice.
            </p>
          </div>

          {/* Info */}
          <div className="col-span-1">
            <h4 className="font-body font-semibold text-amber-300 text-xs tracking-widest uppercase mb-4">
              Find Us
            </h4>
            <div className="space-y-2 text-sm font-body text-amber-200/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Front of Fork and Spoon,
                  <br />
                  Italva Road, Navsari
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Open Daily: 11 AM – 11 PM</span>
              </div>
            </div>
          </div>

          {/* Tagline block */}
          <div className="col-span-1">
            <h4 className="font-body font-semibold text-amber-300 text-xs tracking-widest uppercase mb-4">
              Our Promise
            </h4>
            <div className="space-y-2">
              {["Fresh Every Day", "Real Spices, Real Fire", "Local Love"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-body text-amber-200/70"
                  >
                    <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-amber-900/40">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-body text-amber-200/40">
          <span>
            © {year} Lucky Chicken Dhaba, Navsari. All rights reserved.
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-300 transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-dhaba-cream">
      <HeroSection />
      <InfoStrip />
      <main className="flex-1">
        <MenuSection />
      </main>
      <Footer />
    </div>
  );
}
