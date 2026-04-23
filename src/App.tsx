import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionHeader from './components/SectionHeader';
import CategoryCard from './components/CategoryCard';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AIAdvisor from './components/AIAdvisor';
import { CATEGORIES, PRODUCTS, REVIEWS } from './constants';
import PromotionBanner from './components/PromotionBanner';
import { Star, Quote, MapPin, Phone, MessageCircle } from 'lucide-react';

export default function App() {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const topPicks = PRODUCTS.filter(p => p.isTopPick);
  const newArrivals = PRODUCTS.filter(p => p.isNew);

  return (
    <div className="min-h-screen bg-brand-neutral selection:bg-brand-accent selection:text-brand-dark">
      <AnimatePresence>
        {isBannerVisible && (
          <PromotionBanner onClose={() => setIsBannerVisible(false)} />
        )}
      </AnimatePresence>
      <Navbar isBannerVisible={isBannerVisible} />
      <Hero />

      {/* Featured Categories */}
      <section id="categories" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <SectionHeader 
          title="Curated Collections" 
          subtitle="Explore the Boutique" 
          center 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.slice(0, 3).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Top Picks */}
      <section id="shop" className="py-24 bg-brand-pink bg-opacity-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeader 
            title="Our Top Selections" 
            subtitle="Professional Essentials" 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {topPicks.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Us Banner */}
      <section id="about" className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="flex-1 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 aspect-square rounded-3xl overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1560869713-7d0a29430039?auto=format&fit=crop&q=80&w=1200" 
                  alt="Beauty and Salon" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-accent rounded-full -z-0 opacity-20 blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-brand-gold rounded-full -z-0 opacity-10 blur-3xl" />
            </div>
            
            <div className="flex-1 space-y-8">
              <SectionHeader 
                title="Kitale's Finest Beauty Destination" 
                subtitle="The Bestlady Story" 
              />
              <p className="text-lg font-light leading-loose text-neutral-600">
                Founded with a passion for excellence, Bestlady Boutique has grown to be Kitale's 
                most trusted source for salon and beauty essentials. We believe that every professional 
                deserves the best tools, and every individual deserves to feel luxurious.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <h4 className="text-3xl font-display font-bold text-brand-gold mb-2">500+</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-neutral-400">Products</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-brand-gold mb-2">2k+</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-neutral-400">Happy Clients</p>
                </div>
              </div>
              <button className="bg-brand-dark text-white px-10 py-5 rounded-full font-bold tracking-widest text-xs uppercase hover:bg-brand-gold transition-all">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Horizontal Scroll */}
      <section className="py-24 bg-brand-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeader 
            title="Freshly Restocked" 
            subtitle="New Arrivals" 
            dark 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Services / Bulk Supply */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <SectionHeader 
            title="Beyond Just Products" 
            subtitle="Extra Services" 
            center 
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
            {[
              { icon: Store, title: 'Bulk Salon Supply', desc: 'Special wholesale rates for professional salons and barbershops across Kitale.' },
              { icon: MessageCircle, title: 'Expert Consultations', desc: 'Get professional recommendations tailored for your hair and skin type.' },
              { icon: Star, title: 'Loyalty Rewards', desc: 'Join our member program for exclusive discounts and early access to new stock.' }
            ].map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-3xl bg-brand-neutral border border-brand-pink hover:border-brand-gold transition-all group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-md group-hover:bg-brand-gold group-hover:text-white transition-all">
                  <s.icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-serif font-bold mb-4">{s.title}</h4>
                <p className="text-neutral-500 font-light text-sm leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-pink/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeader 
            title="What Our Clients Say" 
            subtitle="Testimonials" 
            center 
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-brand-pink relative"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-accent/30" />
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-neutral-600 italic font-light leading-loose mb-8">
                  "{review.comment}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} alt={review.user} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold text-sm tracking-widest">{review.user}</h5>
                    <span className="text-[10px] text-neutral-400 uppercase">Verified Customer</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <SectionHeader 
                title="Get in Touch" 
                subtitle="Visit or Call Us" 
              />
              <div className="space-y-10 mt-12">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-brand-pink rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="text-brand-gold w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold uppercase tracking-widest text-xs mb-2">Location</h5>
                    <p className="text-neutral-600 font-light">
                      Main Street Business Complex, Ground Floor<br />
                      Kitale Town, Kenya
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-brand-pink rounded-full flex items-center justify-center shrink-0">
                    <Phone className="text-brand-gold w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold uppercase tracking-widest text-xs mb-2">WhatsApp / Phone</h5>
                    <p className="text-neutral-600 font-light">+254 700 000 000</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-16 aspect-video rounded-3xl overflow-hidden bg-neutral-100 grayscale hover:grayscale-0 transition-all duration-700">
                 <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
                  alt="Location" 
                  className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-brand-pink">
                      <span className="text-xs font-bold tracking-tighter">CENTRAL KITALE</span>
                    </div>
                 </div>
              </div>
            </div>

            <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-brand-pink">
              <h3 className="text-3xl font-display font-medium mb-8">Send an Inquiry</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Full Name</label>
                    <input type="text" className="w-full bg-neutral-50 border-none rounded-xl px-4 py-4 focus:ring-1 focus:ring-brand-gold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Phone (WhatsApp)</label>
                    <input type="text" className="w-full bg-neutral-50 border-none rounded-xl px-4 py-4 focus:ring-1 focus:ring-brand-gold" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Interested In</label>
                  <select className="w-full bg-neutral-50 border-none rounded-xl px-4 py-4 focus:ring-1 focus:ring-brand-gold">
                    <option>Hair Products / Wigs</option>
                    <option>Nail Supplies</option>
                    <option>Skincare</option>
                    <option>Salon Equipment</option>
                    <option>Bulk Supply</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Your Message</label>
                  <textarea rows={4} className="w-full bg-neutral-50 border-none rounded-xl px-4 py-4 focus:ring-1 focus:ring-brand-gold" />
                </div>
                <button className="w-full bg-brand-dark text-white py-5 rounded-full font-bold tracking-widest text-xs uppercase hover:bg-brand-gold transition-all shadow-xl">
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <AIAdvisor />
    </div>
  );
}

// Utility for Store Icon that was missed in imports
function Store({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
      <path d="M2 7h20" />
      <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7" />
    </svg>
  );
}

