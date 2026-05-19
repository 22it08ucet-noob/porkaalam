/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Utensils, 
  Calendar, 
  ChevronRight, 
  Sparkles, 
  Instagram, 
  Facebook, 
  Clock, 
  MapPin, 
  Phone,
  ArrowRight,
  Menu as MenuIcon,
  X,
  Leaf,
  Drumstick,
  Star,
  Award
} from "lucide-react";

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
  tag?: string;
  type: 'veg' | 'non-veg' | 'dessert' | 'drinks';
}

const MENU: MenuItem[] = [
  // --- NON-VEG ---
  {
    name: "Chettinad Kozhi Varuval",
    description: "Tender chicken pieces tossed in hand-pounded spices, peppercorns, and curry leaves.",
    price: "₹320",
    tag: "Signature",
    type: 'non-veg'
  },
  {
    name: "Thalappakatti Mutton Biryani",
    description: "The crown jewel of Dindigul. Seeraga Samba rice cooked with succulent lamb and heirloom spices.",
    price: "₹420",
    tag: "Popular",
    type: 'non-veg'
  },
  {
    name: "Mutton Chukka",
    description: "Dry-roasted goat meat with small onions, curry leaves, and crushed black pepper.",
    price: "₹450",
    tag: "Signature",
    type: 'non-veg'
  },
  {
    name: "Vanjaram Fish Fry",
    description: "King fish steaks marinated in a spicy masala and tawa-fried to perfection.",
    price: "₹480",
    tag: "Fresh Catch",
    type: 'non-veg'
  },
  {
    name: "Karaikudi Eral Masala",
    description: "Fresh coast prawns simmered in a robust fennel and coriander-based gravy.",
    price: "₹380",
    type: 'non-veg'
  },
  {
    name: "Chettinad Egg Masala",
    description: "Boiled eggs tossed in a thick, spicy gravy made with 18 hand-ground spices.",
    price: "₹240",
    type: 'non-veg'
  },
  {
    name: "Madurai Mutton Kari Dosa",
    description: "A thick rice crepe topped with a layer of egg and spicy minced mutton masala.",
    price: "₹350",
    type: 'non-veg'
  },

  // --- VEG ---
  {
    name: "Urulai Roast Royal",
    description: "Crispy baby potatoes marinated in a secret blend of Madurai spices and ghee.",
    price: "₹180",
    tag: "Must Try",
    type: 'veg'
  },
  {
    name: "Poondu Kulambu",
    description: "Whole garlic cloves slow-cooked in a tangy tamarind and toasted spice reduction.",
    price: "₹190",
    type: 'veg'
  },
  {
    name: "Gobi 65",
    description: "Crispy cauliflower florets tempered with yogurt, green chillies, and curry leaves.",
    price: "₹180",
    type: 'veg'
  },
  {
    name: "Madurai Bun Parotta",
    description: "Multi-layered, fluffy bread served with a spicy vegetable or meat salna.",
    price: "₹120",
    type: 'veg'
  },
  {
    name: "Vazhapoo Vadai",
    description: "Crunchy banana blossom fritters with a hint of fennel and ginger.",
    price: "₹140",
    type: 'veg'
  },
  {
    name: "Appam with Coconut Milk",
    description: "Lacy, fermented rice pancakes served with sweetened cardamom-infused coconut milk.",
    price: "₹160",
    type: 'veg'
  },
  {
    name: "Kathirikai Thokku",
    description: "Slow-cooked brinjals in a spicy, tangy masala base. Perfect with parotta.",
    price: "₹200",
    type: 'veg'
  },

  // --- DESSERTS ---
  {
    name: "Elaneer Payasam",
    description: "Chilled tender coconut cream with pearls of coconut meat and cardamom.",
    price: "₹180",
    tag: "Special",
    type: 'dessert'
  },
  {
    name: "Kavuni Arisi Halwa",
    description: "Ancient Forbidden Rice pudding with organic palm jaggery, coconut milk, and roasted nuts.",
    price: "₹150",
    tag: "Heirloom",
    type: 'dessert'
  },
  {
    name: "Madurai Jigarthanda",
    description: "The heart-cooler of Madurai. Hand-churned milk, almond resin, and sarsaparilla syrup.",
    price: "₹120",
    tag: "Classic",
    type: 'dessert'
  },
  {
    name: "Badam Halwa",
    description: "Rich, golden almond paste cooked with pure ghee and saffron strands.",
    price: "₹220",
    type: 'dessert'
  },
  {
    name: "Pani Puri Payasam",
    description: "A modern twist. Crisp puris filled with rich rabri and nutty garnish.",
    price: "₹190",
    type: 'dessert'
  },

  // --- DRINKS ---
  {
    name: "Nannari Sarbath",
    description: "Sarsaparilla root extract with fresh lime and chilled spring water.",
    price: "₹80",
    type: 'drinks'
  },
  {
    name: "Royal Rose Milk",
    description: "Fragrant rose extract blended with chilled full-cream milk and sabja seeds.",
    price: "₹90",
    type: 'drinks'
  },
  {
    name: "Panakam Supreme",
    description: "Traditional jaggery drink infused with dry ginger, cardamom, and a hint of lemon.",
    price: "₹60",
    type: 'drinks'
  },
  {
    name: "Kumbakonam Filter Coffee",
    description: "Strong decoction made from premium chicory-blended beans and foamy milk.",
    price: "₹50",
    type: 'drinks'
  },
  {
    name: "Mango Lassi Royale",
    description: "Thick yogurt blended with premium Alphonso mango pulp and cardamom.",
    price: "₹110",
    type: 'drinks'
  },
  {
    name: "Masala Buttermilk",
    description: "Chilled buttermilk spiced with ginger, green chilies, and fresh coriander.",
    price: "₹70",
    type: 'drinks'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenuType, setActiveMenuType] = useState<'all' | 'veg' | 'non-veg' | 'dessert' | 'drinks'>('all');
  const [reservationStatus, setReservationStatus] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAiAssistant, setShowAiAssistant] = useState(false);
  const [showAllItems, setShowAllItems] = useState(false);
  
  const filteredMenu = MENU.filter(item => 
    activeMenuType === 'all' || item.type === activeMenuType
  );

  const itemsToShow = showAllItems ? filteredMenu : filteredMenu.slice(0, 8);

  const handleReserve = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      setReservationStatus(result.message);
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setReservationStatus("Something went wrong. Please call us.");
    }
  };

  return (
    <div className="min-h-screen luxury-gradient text-[var(--color-paper)] sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Utensils className="text-[var(--color-gold)] w-6 h-6" />
            <span className="serif text-xl md:text-2xl font-semibold tracking-widest text-[var(--color-gold)] uppercase">PORKAALAM / பொற்காலம்</span>
          </div>
          
          <div className="hidden md:flex gap-8 items-center text-sm uppercase tracking-[0.2em] font-medium text-white/70">
            <a href="#about" className="hover:text-[var(--color-gold)] transition-colors">Our Story</a>
            <a href="#menu" className="hover:text-[var(--color-gold)] transition-colors">Menu</a>
            <button 
              onClick={() => setShowBookingModal(true)} 
              className="hover:text-[var(--color-gold)] transition-colors uppercase tracking-[0.2em]"
            >
              Reservations
            </button>
            <a href="#contact" className="hover:text-[var(--color-gold)] transition-colors">Contact</a>
          </div>

          <button 
            className="md:hidden text-[var(--color-gold)]"
            onClick={() => setIsMenuOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-0 z-[100] bg-[var(--color-charcoal)] p-8 flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-8 right-8" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="serif text-4xl">Our Story</a>
            <a href="#menu" onClick={() => setIsMenuOpen(false) } className="serif text-4xl">Menu</a>
            <a href="#reservations" onClick={() => setIsMenuOpen(false)} className="serif text-4xl">Reservations</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="serif text-4xl">Contact</a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center p-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="sans text-xs uppercase tracking-[0.5em] text-[var(--color-gold)] mb-6 block">The Golden Era of Tamil Flavors</span>
            <h1 className="serif text-7xl md:text-9xl mb-8 leading-tight">
              An Imperial <span className="italic font-light">Heritage</span>
            </h1>
            <p className="sans text-lg md:text-xl text-white/60 mb-12 max-w-xl mx-auto leading-relaxed">
              Step into the world of Porkaalam, where every bite is a legacy and every meal is a celebration of Tamil royalty.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <a href="#menu" className="bg-[var(--color-gold)] text-black px-10 py-5 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-[var(--color-gold-light)] transition-all flex items-center justify-center gap-2">
                Discover Menu <ArrowRight size={18} />
              </a>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="border border-white/20 px-10 py-5 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-white/5 transition-all text-center"
              >
                Book a Table
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <div className="relative">
             <div className="absolute -inset-4 border border-[var(--color-gold)]/20 rounded-2xl" />
             <img 
               src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Chef"
               className="rounded-xl relative z-10 w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <span className="sans text-[var(--color-gold)] uppercase tracking-[0.3em] text-xs mb-4 block">Our Heritage</span>
          <h2 className="serif text-5xl mb-8 font-medium">The Art of Madurai & Chettinad</h2>
          <div className="space-y-6 text-white/60 leading-relaxed text-lg">
            <p>
              Born from a passion for preserving the imperial culinary traditions of the Tamil kings, Porkaalam is where history meets the plate. 
            </p>
            <p>
              We source our spices directly from the hills of Kodaikanal and our rice from the fertile plains of the Cauvery. Every dish is a tribute to the grandmothers who guarded these recipes for generations.
            </p>
            <button className="serif text-[var(--color-gold)] border-b border-[var(--color-gold)]/30 pb-1 mt-4 hover:border-[var(--color-gold)] transition-all">
              Read Our Full Story
            </button>
          </div>
        </motion.div>
      </section>

      {/* Chef's Craft Section */}
      <section className="py-24 px-6 bg-black/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <span className="sans text-[var(--color-gold)] uppercase tracking-[0.3em] text-xs mb-4 block">The Process</span>
            <h2 className="serif text-5xl mb-12">Clay Pots & Slow Embers</h2>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { title: "Stone Ground Spices", desc: "No machines touch our masalas. They are hand-pounded to retain essential oils." },
                { title: "Clay Pot Cooking", desc: "Our gravies simmer for hours in traditional earthenware for earthy depth." },
                { title: "Organic Sourcing", desc: "Farm-to-table isn't a trend here; it's how we've always cooked." }
              ].map((item, i) => (
                <div key={i} className="space-y-4 p-8 border border-white/5 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
                  <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles size={20} className="text-[var(--color-gold)]" />
                  </div>
                  <h3 className="serif text-2xl text-[var(--color-gold)]">{item.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Dish Spotlight */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#1a1a1a] rounded-[3rem] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row gap-16 items-center">
             <div className="absolute top-0 right-0 p-12 text-[var(--color-gold)]/10">
               <Award size={200} />
             </div>
             
             <div className="w-full md:w-1/2 relative z-10">
                <span className="sans text-[var(--color-gold)] uppercase tracking-[0.3em] text-xs mb-4 block">Chef's Signature</span>
                <h2 className="serif text-5xl md:text-6xl mb-8">The Crown Biryani</h2>
                <p className="text-white/60 text-lg leading-relaxed mb-8">
                  Our Thalappakatti Mutton Biryani is more than just a dish; it's a 3-hour ritual. Cooked over slow wood-fire in small batches, infused with the juice of 24 whole spices and the richness of Seeraga Samba rice.
                </p>
                <div className="flex gap-12 border-t border-white/10 pt-8">
                   <div>
                     <span className="block text-[var(--color-gold)] serif text-3xl mb-1">24</span>
                     <span className="text-[10px] uppercase tracking-widest text-white/40">Imperial Spices</span>
                   </div>
                   <div>
                     <span className="block text-[var(--color-gold)] serif text-3xl mb-1">Slow</span>
                     <span className="text-[10px] uppercase tracking-widest text-white/40">Wood Fire</span>
                   </div>
                </div>
             </div>

             <div className="w-full md:w-1/2 relative group">
                <div className="absolute -inset-4 border border-[var(--color-gold)]/20 rounded-full scale-90 group-hover:scale-100 transition-transform duration-700" />
                <img 
                  src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  className="rounded-full aspect-square object-cover shadow-2xl relative z-10"
                  alt="Signature Biryani"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <div>
              <span className="sans text-[var(--color-gold)] uppercase tracking-[0.3em] text-xs mb-4 block">The Ambience</span>
              <h2 className="serif text-5xl font-medium">The Palace Grounds</h2>
            </div>
            <p className="text-white/40 max-w-sm text-sm">
              Our space is designed to reflect the architectural grandeur of the Chola and Pandya dynasties.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
            <div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group">
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Dining Area" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="serif text-2xl text-white">The Royal Hall</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl group">
              <img src="https://images.unsplash.com/photo-1550966842-30c2770848a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Chef Crafting" />
            </div>
            <div className="relative overflow-hidden rounded-2xl group">
              <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Dish Presentation" />
            </div>
            <div className="col-span-2 relative overflow-hidden rounded-2xl group">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Exterior" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="serif text-5xl md:text-6xl mb-6">The Selection</h2>
            <div className="flex justify-center flex-wrap gap-4 mb-12">
              {['all', 'veg', 'non-veg', 'dessert', 'drinks'].map((type) => (
                <button 
                  key={type}
                  onClick={() => setActiveMenuType(type as any)}
                  className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${
                    activeMenuType === type ? 'bg-[var(--color-gold)] text-black' : 'border border-white/10 hover:bg-white/5'
                  }`}
                >
                  {type === 'non-veg' ? 'Non-Veg' : type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-x-20 gap-y-12">
            {itemsToShow.map((item, idx) => (
              <motion.div 
                layout
                key={item.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group border-b border-white/5 pb-8"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <h3 className="serif text-2xl group-hover:text-[var(--color-gold)] transition-colors">{item.name}</h3>
                    {item.type === 'veg' ? <Leaf size={14} className="text-green-500" /> : <Drumstick size={14} className="text-red-500" />}
                    {item.tag && (
                      <span className="bg-white/5 text-[10px] px-2 py-0.5 rounded text-white/50 uppercase tracking-tighter">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <span className="serif text-xl font-medium text-[var(--color-gold)]">{item.price}</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed max-w-md">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
             <button 
               onClick={() => setShowAllItems(!showAllItems)}
               className="border border-[var(--color-gold)]/40 text-[var(--color-gold)] px-12 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-[var(--color-gold)] hover:text-black transition-all"
             >
               {showAllItems ? "Show Less" : "View Full Evening Menu"}
             </button>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservations" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 bg-white/5 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-12 md:p-20 flex flex-col justify-center border-r border-white/5">
            <h2 className="serif text-5xl mb-6 font-medium">Securing a Table</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              To ensure the highest quality of service, we recommend booking at least 48 hours in advance for dinner service.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white/80">
                <Clock className="w-5 h-5 text-[var(--color-gold)]" />
                <span className="text-sm">Tue - Sun: 12 PM - 11 PM</span>
              </div>
              <div className="flex items-center gap-4 text-white/80">
                <MapPin className="w-5 h-5 text-[var(--color-gold)]" />
                <span className="text-sm">KK Nagar, Madurai</span>
              </div>
              <div className="flex items-center gap-4 text-white/80">
                <Phone className="w-5 h-5 text-[var(--color-gold)]" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
            </div>
          </div>
          
          <div className="p-12 md:p-20 bg-white/5">
            <form className="space-y-6" onSubmit={handleReserve}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Date</label>
                  <input type="date" name="date" required className="w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--color-gold)] transition-colors text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Time</label>
                  <input type="time" name="time" required className="w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--color-gold)] transition-colors text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Full Name</label>
                <input type="text" name="name" required placeholder="Gautham Vasudev Menon" className="w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--color-gold)] transition-colors placeholder:text-white/20" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Email Address</label>
                <input type="email" name="email" required placeholder="guest@domain.com" className="w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--color-gold)] transition-colors placeholder:text-white/20" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Guests</label>
                <select name="guests" className="w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--color-gold)] transition-colors appearance-none">
                  <option className="bg-[#121212]">2 Guests</option>
                  <option className="bg-[#121212]">4 Guests</option>
                  <option className="bg-[#121212]">6 Guests</option>
                  <option className="bg-[#121212]">8+ (Call Us)</option>
                </select>
              </div>
              <button 
                type="submit"
                className="w-full bg-[var(--color-gold)] text-black py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[var(--color-gold-light)] transition-all disabled:opacity-50"
              >
                Confirm Request
              </button>
              {reservationStatus && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm text-[var(--color-gold)] mt-4 italic">
                  {reservationStatus}
                </motion.p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* AI Assistant FAB */}
      <div className="fixed bottom-8 right-8 z-[60]">
        <button 
          onClick={() => setShowAiAssistant(!showAiAssistant)}
          className="w-16 h-16 bg-[var(--color-gold)] text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group relative"
        >
          {showAiAssistant ? <X /> : <Sparkles />}
          <span className="absolute right-20 bg-black/80 text-white text-[10px] px-3 py-1 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Ask our Sommelier
          </span>
        </button>

        <AnimatePresence>
          {showAiAssistant && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="absolute bottom-20 right-0 w-[400px] bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 shadow-2xl"
            >
              <h3 className="serif text-2xl mb-4 text-[var(--color-gold)] flex items-center gap-2">
                <Sparkles size={18} /> Divine Recommendations
              </h3>
              <p className="text-sm text-white/50 mb-6">Tell us your mood or preference, and our AI chef will craft a personalized experience for you.</p>
              
              <AiRecommender />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#121212] border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden relative shadow-2xl"
            >
              <button 
                onClick={() => setShowBookingModal(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-5 h-full">
                <div className="md:col-span-2 bg-[#1a1a1a] p-10 flex flex-col justify-center border-r border-white/5">
                  <h3 className="serif text-3xl mb-6 text-[var(--color-gold)]">The Royal Seat</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-xs tracking-widest text-white/50">
                      <Clock size={16} />
                      <span>12 PM - 11 PM</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs tracking-widest text-white/50">
                      <MapPin size={16} />
                      <span>KK Nagar, Madurai</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs tracking-widest text-white/50">
                      <Phone size={16} />
                      <span>+91 98765 43210</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-3 p-10">
                  <form className="space-y-6" onSubmit={(e) => {
                    handleReserve(e);
                    setTimeout(() => setShowBookingModal(false), 2000);
                  }}>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-[var(--color-gold)]">Date</label>
                        <input type="date" name="date" required className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm outline-none focus:border-[var(--color-gold)] transition-colors" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-[var(--color-gold)]">Time</label>
                        <select name="time" required className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm outline-none focus:border-[var(--color-gold)] transition-colors appearance-none">
                          <option value="12:00">12:00 PM</option>
                          <option value="13:00">01:00 PM</option>
                          <option value="19:00">07:00 PM</option>
                          <option value="20:00">08:00 PM</option>
                          <option value="21:00">09:00 PM</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-[var(--color-gold)]">Guests</label>
                      <select name="guests" required className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm outline-none focus:border-[var(--color-gold)] transition-colors appearance-none">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-[var(--color-gold)]">Full Name</label>
                      <input type="text" name="name" required placeholder="Mandolin Shrinivas" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm outline-none focus:border-[var(--color-gold)] transition-colors placeholder:text-white/10" />
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[var(--color-gold)] text-black py-4 rounded-xl text-xs uppercase tracking-[0.2em] font-bold hover:bg-[var(--color-gold-light)] transition-all"
                    >
                      Enter the Palace
                    </button>

                    {reservationStatus && (
                      <p className="text-[10px] text-[var(--color-gold)] text-center animate-pulse">
                        {reservationStatus}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer id="contact" className="py-20 px-6 border-t border-white/5 bg-black/50 overflow-hidden relative">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <Utensils className="text-[var(--color-gold)] w-6 h-6" />
                <span className="serif text-2xl font-semibold tracking-widest text-[var(--color-gold)] uppercase">Porkaalam / பொற்காலம்</span>
              </div>
              <p className="text-white/40 text-sm max-w-xs leading-relaxed">
                Celebrating the golden era of Tamil gastronomy in its most imperial form.
              </p>
            </div>
            
            <div className="flex gap-12 text-center md:text-left">
              <div>
                 <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-6">Experience</h4>
                 <ul className="space-y-4 text-xs tracking-widest">
                   <li>Private Dining</li>
                   <li>Catering</li>
                   <li>Wine List</li>
                   <li>Events</li>
                 </ul>
              </div>
              <div>
                 <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-6">Social</h4>
                 <div className="flex gap-6">
                   <Instagram className="hover:text-[var(--color-gold)] cursor-pointer" />
                   <Facebook className="hover:text-[var(--color-gold)] cursor-pointer" />
                 </div>
              </div>
            </div>
         </div>
         
         <div className="mt-20 text-center text-[10px] uppercase tracking-[0.4em] text-white/10">
           © 2026 Porkaalam / பொற்காலம் Imperial Group. All Rights Reserved.
         </div>

         {/* Decorative element */}
         <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[var(--color-gold)]/10 blur-[100px] rounded-full" />
      </footer>
    </div>
  );
}

function AiRecommender() {
  const [pref, setPref] = useState('non-veg');
  const [mood, setMood] = useState('Celebration');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<any>(null);

  const getRec = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/gemini/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preference: pref, mood }),
      });
      const data = await res.json();
      setRecommendation(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <select 
          value={pref} 
          onChange={e => setPref(e.target.value)}
          className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs outline-none focus:border-[var(--color-gold)]"
        >
          <option value="non-veg">Non-Veg</option>
          <option value="veg">Vegetarian</option>
          <option value="vegan">Vegan</option>
        </select>
        <select 
          value={mood} 
          onChange={e => setMood(e.target.value)}
          className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs outline-none focus:border-[var(--color-gold)]"
        >
          <option value="Celebration">Celebration</option>
          <option value="Romantic">Romantic</option>
          <option value="Business">Business</option>
          <option value="Adventurous">Adventurous</option>
        </select>
      </div>

      <button 
        onClick={getRec}
        disabled={loading}
        className="w-full bg-white/5 border border-[var(--color-gold)]/40 text-[var(--color-gold)] py-3 rounded-full text-[10px] uppercase tracking-widest hover:bg-[var(--color-gold)] hover:text-black transition-all flex items-center justify-center gap-2"
      >
        {loading ? "Chef is thinking..." : "Get Divine Pairing"}
      </button>

      {recommendation && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="mt-6 space-y-4 border-t border-white/10 pt-6"
        >
          <div>
            <span className="text-[10px] text-[var(--color-gold)] uppercase tracking-widest block mb-1 underline">Appetizer</span>
            <p className="font-semibold text-sm">{recommendation.appetizer.name}</p>
            <p className="text-xs text-white/50">{recommendation.appetizer.desc}</p>
          </div>
          <div>
            <span className="text-[10px] text-[var(--color-gold)] uppercase tracking-widest block mb-1 underline">Grand Entrée</span>
            <p className="font-semibold text-sm">{recommendation.main.name}</p>
            <p className="text-xs text-white/50">{recommendation.main.desc}</p>
          </div>
          <div>
            <span className="text-[10px] text-[var(--color-gold)] uppercase tracking-widest block mb-1 underline">The Finish</span>
            <p className="font-semibold text-sm">{recommendation.dessert.name}</p>
            <p className="text-xs text-white/50">{recommendation.dessert.desc}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
