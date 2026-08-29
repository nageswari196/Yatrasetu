import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Compass, Map, ShieldCheck, Cpu, RefreshCw, Calendar, ArrowRight, Star, AlertTriangle, 
  UserCheck, Search, Sparkles, MapPin, IndianRupee, Users, CheckCircle2, HeartHandshake,
  Quote, ThumbsUp, Shield, MessageSquare, ExternalLink, Zap
} from 'lucide-react';
import { pageVariants, staggerContainer, itemFadeUp } from '../animations/variants';

// Featured Indian Destinations Data
const FEATURED_DESTINATIONS = [
  { id: 'hampi', name: 'Hampi', state: 'Karnataka', category: 'Heritage', avgBudgetPerDay: 1800, rating: 4.8, img: '/hampi_ruins.jpg', tag: 'UNESCO Site' },
  { id: 'araku', name: 'Araku Valley', state: 'Andhra Pradesh', category: 'Hill Station', avgBudgetPerDay: 1600, rating: 4.7, img: '/araku_valley.jpg', tag: 'Coffee Gardens' },
  { id: 'coorg', name: 'Coorg', state: 'Karnataka', category: 'Hill Station', avgBudgetPerDay: 2200, rating: 4.9, img: '/coorg_hills.jpg', tag: 'Spices & Waterfalls' },
  { id: 'tirupati', name: 'Tirupati', state: 'Andhra Pradesh', category: 'Spiritual', avgBudgetPerDay: 1400, rating: 4.8, img: '/tirupati_temple.jpg', tag: 'Sacred Shrine' },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', category: 'Spiritual', avgBudgetPerDay: 1500, rating: 4.9, img: '/varanasi_ghats.jpg', tag: 'Ganga Ghats' },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', category: 'Heritage', avgBudgetPerDay: 2500, rating: 4.8, img: '/jaipur_palace.jpg', tag: 'Pink City Forts' }
];

// Real Human Testimonials
const TESTIMONIALS = [
  {
    name: 'Priya & Rahul Sharma',
    city: 'Bengaluru',
    trip: '3 Days in Hampi',
    saved: 'Saved ₹4,200',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    comment: 'YatraSetu showed us a verified heritage homestay right near Virupaksha temple for half the price of big OTA apps. The budget progress bar gave us complete peace of mind!',
    rating: 5
  },
  {
    name: 'Anish K. Kulkarni',
    city: 'Hyderabad',
    trip: 'Araku Valley Weekend',
    saved: 'Saved ₹2,800',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    comment: 'The FASTag toll & fuel calculator was spot on for our drive up the Eastern Ghats. Being able to toggle and remove optional guide charges kept us strictly under budget.',
    rating: 5
  },
  {
    name: 'Sneha Reddy',
    city: 'Chennai',
    trip: 'Tirupati Family Pilgrimage',
    saved: 'Saved ₹3,500',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    comment: 'The AI Concierge booked our stay, meals, and local auto tariff seamlessly. No hidden fees or inflated surge rates!',
    rating: 5
  }
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  
  // Interactive Hero Search Form State
  const [startingCity, setStartingCity] = useState('Hyderabad');
  const [destination, setDestination] = useState('');
  const [budgetLimit, setBudgetLimit] = useState(15000);
  const [travelersCount, setTravelersCount] = useState(2);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('username');
    if (token) {
      setIsLoggedIn(true);
      setUsername(user || 'Traveler');
    }
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const targetDest = destination.trim() || 'Hampi';
    const searchParams = {
      startingLocation: startingCity,
      destination: targetDest,
      daysCount: 3,
      travelersCount: travelersCount,
      budgetLimit: budgetLimit
    };
    localStorage.setItem('travexa_search', JSON.stringify(searchParams));
    navigate('/planner');
  };

  const handleSelectFeatured = (destName) => {
    const searchParams = {
      startingLocation: startingCity,
      destination: destName,
      daysCount: 3,
      travelersCount: travelersCount,
      budgetLimit: budgetLimit
    };
    localStorage.setItem('travexa_search', JSON.stringify(searchParams));
    navigate('/planner');
  };

  const filteredDestinations = activeCategory === 'All' 
    ? FEATURED_DESTINATIONS 
    : FEATURED_DESTINATIONS.filter(d => d.category === activeCategory);

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-12 sm:space-y-16 py-6 max-w-6xl mx-auto px-4 sm:px-6"
    >
      
      {/* 1. COMPACT HERO SECTION WITH REAL HUMAN PROOF & INTEGRATED TRIP FINDER */}
      <motion.section 
        aria-label="Hero Section"
        className="rounded-3xl overflow-hidden relative shadow-2xl border"
        style={{ borderColor: 'var(--border-default)' }}
      >
        {/* Background Image Layer with Dark Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/india_travel_hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-[2px] z-0" />

        <div className="relative z-10 py-12 px-5 sm:px-10 max-w-4xl mx-auto text-center space-y-6">
          
          {/* Human Social Proof Badge */}
          <motion.div 
            variants={itemFadeUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md border"
            style={{ 
              background: 'var(--bg-elevated)', 
              color: 'var(--brand-primary)', 
              borderColor: 'var(--border-default)' 
            }}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Trusted by 45,000+ Travelers across India 🇮🇳</span>
          </motion.div>
          
          {/* Main Title & Subhead */}
          <div className="space-y-2">
            <motion.h1 
              variants={itemFadeUp}
              className="text-4xl sm:text-6xl font-black tracking-tight text-white"
            >
              Plan Your Dream Trip <br className="hidden sm:inline" />
              <span style={{ color: 'var(--brand-primary)' }}>Strictly Within Your Budget.</span>
            </motion.h1>

            <motion.p 
              variants={itemFadeUp}
              className="text-sm sm:text-base font-medium max-w-2xl mx-auto text-slate-300 leading-relaxed"
            >
              Transparent costs, verified homestays, FASTag toll math, and AI budget recovery — built for Indian travelers.
            </motion.p>
          </div>

          {/* Compact Multi-field Search Bar */}
          <motion.form 
            variants={itemFadeUp}
            onSubmit={handleHeroSearch}
            className="p-3 rounded-2xl shadow-2xl border text-left grid grid-cols-1 sm:grid-cols-4 gap-2.5"
            style={{ 
              backgroundColor: 'rgba(20, 20, 24, 0.92)', 
              borderColor: 'var(--border-default)',
              backdropFilter: 'blur(16px)'
            }}
          >
            {/* Field 1: Starting City */}
            <div className="p-2.5 rounded-xl border flex flex-col justify-center" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}>
              <label htmlFor="startingCityInput" className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Starting From</label>
              <input 
                id="startingCityInput"
                name="startingCityInput"
                type="text"
                value={startingCity}
                onChange={(e) => setStartingCity(e.target.value)}
                placeholder="e.g. Hyderabad"
                className="bg-transparent text-xs font-bold focus:outline-none text-white mt-0.5"
              />
            </div>

            {/* Field 2: Destination */}
            <div className="p-2.5 rounded-xl border flex flex-col justify-center" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}>
              <label htmlFor="destinationInput" className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Destination</label>
              <input 
                id="destinationInput"
                name="destinationInput"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Hampi, Araku, Coorg"
                className="bg-transparent text-xs font-bold focus:outline-none text-amber-400 mt-0.5"
              />
            </div>

            {/* Field 3: Budget Limit */}
            <div className="p-2.5 rounded-xl border flex flex-col justify-center" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}>
              <label htmlFor="budgetLimitInput" className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Budget (₹)</label>
              <input 
                id="budgetLimitInput"
                name="budgetLimitInput"
                type="number"
                min="1000"
                step="1000"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(parseInt(e.target.value) || 10000)}
                className="bg-transparent text-xs font-black focus:outline-none text-emerald-400 mt-0.5"
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="py-3 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg"
              style={{ background: 'var(--brand-primary)', color: 'var(--text-on-brand)' }}
            >
              <Search className="w-4 h-4" /> Start Plan
            </button>
          </motion.form>

          {/* Quick Destination Pills */}
          <motion.div variants={itemFadeUp} className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium">Quick Pick:</span>
            {['Hampi', 'Araku Valley', 'Coorg', 'Tirupati', 'Varanasi', 'Jaipur'].map(chip => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setDestination(chip);
                  handleSelectFeatured(chip);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all hover:border-amber-500 hover:text-amber-400 text-slate-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-default)' }}
              >
                {chip}
              </button>
            ))}
          </motion.div>

        </div>
      </motion.section>

      {/* 2. HUMAN SOCIAL PROOF IMPACT STATS STRIP */}
      <motion.section 
        variants={itemFadeUp}
        className="rounded-2xl p-4 sm:p-6 border shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}
      >
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Travel Savings</span>
          <p className="text-2xl font-black" style={{ color: 'var(--brand-primary)' }}>₹1.84 Crore+</p>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Verified Partners</span>
          <p className="text-2xl font-black" style={{ color: 'var(--text-heading)' }}>1,250+ Stays</p>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Trust Score Average</span>
          <p className="text-2xl font-black text-emerald-500">98.4% Rating</p>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Indian Routes Covered</span>
          <p className="text-2xl font-black" style={{ color: 'var(--text-heading)' }}>340+ Corridors</p>
        </div>
      </motion.section>

      {/* 3. USER SNAPSHOT OR WELCOME */}
      {isLoggedIn && (
        <motion.section 
          variants={itemFadeUp}
          className="rounded-2xl p-6 space-y-4 border shadow-sm"
          style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}
        >
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--text-heading)' }}>
              <UserCheck className="w-5 h-5" style={{ color: 'var(--brand-primary)' }} /> Welcome back, {username}!
            </h3>
            <button 
              onClick={() => navigate('/dashboard')} 
              className="text-xs font-extrabold uppercase tracking-wider text-amber-500 hover:underline flex items-center gap-1"
            >
              Go to Dashboard <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
              <span className="text-[10px] uppercase font-bold text-slate-400">Active Trip</span>
              <p className="text-base font-extrabold mt-1" style={{ color: 'var(--text-heading)' }}>Hyderabad ➔ Hampi</p>
            </div>
            <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
              <span className="text-[10px] uppercase font-bold text-slate-400">Total Budget</span>
              <p className="text-base font-extrabold mt-1 text-emerald-500">₹15,000</p>
            </div>
            <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
              <span className="text-[10px] uppercase font-bold text-slate-400">Current Cost</span>
              <p className="text-base font-extrabold mt-1 text-amber-500">₹12,600</p>
            </div>
            <div className="p-4 rounded-xl border flex items-center justify-between" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Status</span>
                <p className="text-xs font-bold mt-0.5 text-emerald-500">🟢 Comfortable</p>
              </div>
              <button 
                onClick={() => navigate('/results')}
                className="px-3 py-1.5 rounded text-xs font-bold"
                style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--text-on-brand)' }}
              >
                View Breakdown
              </button>
            </div>
          </div>
        </motion.section>
      )}

      {/* 4. COMPACT TABBED DESTINATION EXPLORER */}
      <motion.section variants={staggerContainer} className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Curated Indian Destinations</span>
            <h3 className="text-2xl font-extrabold mt-0.5" style={{ color: 'var(--text-heading)' }}>Explore Top Places by Category</h3>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}>
            {['All', 'Heritage', 'Hill Station', 'Spiritual'].map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                  activeCategory === cat 
                    ? 'bg-amber-500 text-slate-950 shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Compact Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDestinations.map(dest => (
            <motion.div 
              key={dest.id}
              variants={itemFadeUp}
              className="group rounded-2xl overflow-hidden border shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}
            >
              <div className="relative h-40 overflow-hidden bg-slate-950">
                <img 
                  src={dest.img} 
                  alt={dest.name} 
                  loading="lazy" 
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <span className="absolute top-2.5 left-2.5 text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-slate-900/80 text-amber-400 border border-amber-500/30">
                  {dest.tag}
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-end">
                  <div>
                    <h4 className="text-lg font-black text-white">{dest.name}</h4>
                    <p className="text-[11px] text-slate-300 font-medium">{dest.state}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-slate-900/80 px-2 py-0.5 rounded">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {dest.rating}
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-center text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>Daily Est. Cost</span>
                  <span className="font-extrabold" style={{ color: 'var(--brand-primary)' }}>₹{dest.avgBudgetPerDay.toLocaleString()} / day</span>
                </div>
                <button 
                  type="button"
                  onClick={() => handleSelectFeatured(dest.name)}
                  className="w-full py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-default)', color: 'var(--text-heading)' }}
                >
                  Plan Trip To {dest.name} <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. COMPACT HUMAN COMPARISON MATRIX (OLD vs YATRASETU) */}
      <motion.section variants={staggerContainer} className="space-y-6">
        <div className="text-center space-y-1">
          <h3 className="text-2xl font-extrabold" style={{ color: 'var(--text-heading)' }}>Why Indian Travelers Choose YatraSetu</h3>
          <p className="text-xs text-slate-400">Side-by-side comparison of traditional booking apps vs budget-first planning.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Traditional App Box */}
          <motion.div 
            variants={itemFadeUp}
            className="rounded-2xl p-6 space-y-4 border"
            style={{ backgroundColor: 'rgba(244, 63, 94, 0.04)', borderColor: 'rgba(244, 63, 94, 0.2)' }}
          >
            <div className="flex items-center gap-2 font-extrabold text-rose-500 text-sm">
              <AlertTriangle className="w-4 h-4" /> Traditional Booking Apps
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">❌ Forces booking room first before knowing food & transport costs</li>
              <li className="flex items-center gap-2">❌ Hidden service charges & inflated holiday surge rates</li>
              <li className="flex items-center gap-2">❌ If total exceeds budget, you have to cancel everything manually</li>
              <li className="flex items-center gap-2">❌ Unverified photos and paid promotional listing rank</li>
            </ul>
          </motion.div>

          {/* YatraSetu Way Box */}
          <motion.div 
            variants={itemFadeUp}
            className="rounded-2xl p-6 space-y-4 border"
            style={{ backgroundColor: 'rgba(16, 185, 129, 0.04)', borderColor: 'rgba(16, 185, 129, 0.2)' }}
          >
            <div className="flex items-center gap-2 font-extrabold text-emerald-400 text-sm">
              <ShieldCheck className="w-4 h-4" /> The YatraSetu Way
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">✅ Set your budget limit upfront — every service fits into your limit</li>
              <li className="flex items-center gap-2">✅ Transparent FASTag toll, fuel, and meal cost estimates</li>
              <li className="flex items-center gap-2">✅ 1-Click Budget Recovery automatically swaps options to stay on budget</li>
              <li className="flex items-center gap-2">✅ Explainable 98% Trust Score with physical location verification</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* 6. REAL HUMAN REVIEWS & TESTIMONIALS */}
      <motion.section variants={staggerContainer} className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Verified Traveler Feedback</span>
          <h3 className="text-2xl font-extrabold" style={{ color: 'var(--text-heading)' }}>Loved by Real Travelers Across India</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={idx}
              variants={itemFadeUp}
              className="rounded-2xl p-5 border flex flex-col justify-between space-y-4 shadow-sm"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {t.saved}
                  </span>
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t" style={{ borderColor: 'var(--border-default)' }}>
                <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover border border-amber-500/30" />
                <div>
                  <h4 className="text-xs font-bold text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-400">{t.city} • {t.trip}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 7. HUMAN SUPPORT & GUARANTEE BANNER */}
      <motion.section 
        variants={itemFadeUp}
        className="rounded-2xl p-6 sm:p-8 text-center space-y-4 border shadow-xl relative overflow-hidden"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-default)' }}
      >
        <div className="max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl font-black text-white">Ready to Plan Your Next Indian Holiday?</h3>
          <p className="text-xs text-slate-300">No hidden fees, no surge surprises. Transparent costs calculated upfront.</p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <button 
            onClick={() => navigate('/plan')}
            className="px-8 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
            style={{ background: 'var(--brand-primary)', color: 'var(--text-on-brand)' }}
          >
            Start Planning Now <ArrowRight className="w-4 h-4" />
          </button>
          <button 
            onClick={() => navigate('/chat')}
            className="px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)', color: 'var(--text-heading)' }}
          >
            <Cpu className="w-4 h-4 text-amber-500" /> Talk to AI Assistant
          </button>
        </div>
      </motion.section>

    </motion.div>
  );
}
