// CHANGES: Fix1 layout, Fix2 single CTA, Fix3 English-only, Fix4 before/after video

import { useState, ChangeEvent, FormEvent } from "react";
import { 
  Sparkles, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Heart, 
  ShieldCheck, 
  Menu, 
  X,
  Play,
  Award,
  ChevronDown
} from "lucide-react";

// Use custom generated brand image paths
const heroImage = "/src/assets/images/barkwell_hero_1780484542704.png";
const afterImage = "/src/assets/images/barkwell_after_1780484559823.png";

// Interfaces for our interactive Before/After client showcase
interface SuccessStory {
  id: string;
  dogName: string;
  breed: string;
  programName: string;
  age: string;
  description: string;
  dataRatio: "landscape" | "portrait";
  beforeVideo?: string;
  beforeImage?: string; // empty means use the mandated placeholder
  afterVideo?: string;
  afterImage?: string; // empty or path
}

export default function App() {
  // Navigation active state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Success Stories Data covering both Image Fallbacks and Video Capabilities
  const successStories: SuccessStory[] = [
    {
      id: "oliver",
      dogName: "Oliver",
      breed: "Golden Retriever",
      programName: "Weight Loss & Muscle Tone",
      age: "6 Years Old",
      description: "Oliver was struggling with a 12kg excess weight that put heavy stress on his back hips. Using our monitored calorie-graded exercises and custom hydrotherapy, Oliver safely shed the burden, restoring his youthful, lightweight mobility.",
      dataRatio: "landscape", // 16:9
      beforeImage: "", // Mandated placeholder triggered
      afterImage: afterImage // Custom premium generated image
    },
    {
      id: "rusty",
      dogName: "Rusty",
      breed: "Cocker Spaniel",
      programName: "Hydrotherapy & Joint Care",
      age: "8 Years Old",
      description: "Mild arthritis had slowed Rusty's spirited nature. Our team structured low-impact aquatic resistance sessions to rebuild supporting musculature. His post-therapy stride is light, confident, and entirely pain-free.",
      dataRatio: "portrait", // 9:16
      beforeVideo: "https://assets.mixkit.co/videos/preview/mixkit-dog-running-in-the-grass-11721-large.mp4",
      afterVideo: "https://assets.mixkit.co/videos/preview/mixkit-playful-dog-catching-a-ball-in-deep-snow-43956-large.mp4"
    },
    {
      id: "luna",
      dogName: "Luna",
      breed: "French Bulldog",
      programName: "Active Ageing & Musculoskeletal Rehab",
      age: "10 Years Old",
      description: "Slowing down was not an option for Luna. With cognitive mental stimulation and gentle range-of-motion stretching exercises, Luna improved her spinal coordination and daily active alertness.",
      dataRatio: "landscape", // 16:9
      beforeVideo: "https://www.w3schools.com/html/mov_bbb.mp4", // HTML standard fallback video
      afterImage: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800" // Unsplash healthy dog
    }
  ];

  // Selected Success Story Tab
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const activeStory = successStories[activeStoryIdx];

  // Video hover state to hide standard play symbol overlay locally
  const [isHoveringBeforeVideo, setIsHoveringBeforeVideo] = useState(false);
  const [isHoveringAfterVideo, setIsHoveringAfterVideo] = useState(false);

  // Form Booking State (English Only)
  const [formData, setFormData] = useState({
    fullName: "",
    emailAddress: "",
    phoneNumber: "",
    dogName: "",
    dogBreed: "",
    serviceInterested: "Weight & Vitality Management",
    message: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.emailAddress.trim()) errors.emailAddress = "Email address is required";
    if (!formData.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
    if (!formData.dogName.trim()) errors.dogName = "Dog's name is required";
    if (!formData.dogBreed.trim()) errors.dogBreed = "Dog's breed is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitted(true);
  };

  const resetFormSubmit = () => {
    setFormData({
      fullName: "",
      emailAddress: "",
      phoneNumber: "",
      dogName: "",
      dogBreed: "",
      serviceInterested: "Weight & Vitality Management",
      message: ""
    });
    setIsSubmitted(false);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div id="website-container" className="max-w-[1440px] mx-auto bg-cream-bg min-h-screen flex flex-col relative shadow-xl overflow-x-hidden antialiased selection:bg-primary-green selection:text-white">
      
      {/* HEADER & NAVIGATION */}
      <nav id="header-nav" className="sticky top-0 bg-cream-bg/95 backdrop-blur-md z-40 border-b border-primary-green/10 px-6 py-4 md:px-12 md:py-6 transition-all duration-300">
        <div className="flex items-center justify-between">
          
          {/* Logo Brandmark */}
          <button onClick={() => scrollToSection("hero")} className="flex items-center gap-3 cursor-pointer group text-left">
            <div className="w-[42px] h-[42px] rounded-full bg-primary-green flex items-center justify-center text-accent-gold shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-5 h-5 fill-accent-gold" />
            </div>
            <div>
              <span className="block font-serif text-xl md:text-2xl font-bold text-primary-green tracking-wide leading-none">
                Barkwell Studio
              </span>
              <span className="block text-[10px] uppercase font-mono tracking-widest text-[#8b7d6b] mt-1 pr-1">
                Lighter • Healthier • Happier
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("purpose")} className="text-sm font-medium text-warm-brown hover:text-primary-green transition-colors cursor-pointer">
              Our Purpose
            </button>
            <button onClick={() => scrollToSection("services")} className="text-sm font-medium text-warm-brown hover:text-primary-green transition-colors cursor-pointer">
              Services
            </button>
            <button onClick={() => scrollToSection("before-after")} className="text-sm font-medium text-warm-brown hover:text-primary-green transition-colors cursor-pointer">
              Success Stories
            </button>
            <button onClick={() => scrollToSection("process")} className="text-sm font-medium text-warm-brown hover:text-primary-green transition-colors cursor-pointer">
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection("booking")} 
              className="bg-primary-green hover:bg-[#2a4a1c] text-white font-medium text-sm px-6 py-2.5 rounded-[28px] shadow-sm transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              Book Free Consultation
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden text-primary-green focus:outline-none p-1 pointer-events-auto"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-cream-bg border-b border-primary-green/10 px-6 py-6 space-y-4 shadow-lg animate-fade-in">
            <button onClick={() => scrollToSection("purpose")} className="block w-full text-left py-2 text-base font-semibold text-warm-brown hover:text-primary-green">
              Our Purpose
            </button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left py-2 text-base font-semibold text-warm-brown hover:text-primary-green">
              Services
            </button>
            <button onClick={() => scrollToSection("before-after")} className="block w-full text-left py-2 text-base font-semibold text-warm-brown hover:text-primary-green">
              Success Stories
            </button>
            <button onClick={() => scrollToSection("process")} className="block w-full text-left py-2 text-base font-semibold text-warm-brown hover:text-primary-green">
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection("booking")} 
              className="block w-full text-center bg-primary-green hover:bg-[#2a4a1c] text-white font-semibold py-3.5 rounded-[28px]"
            >
              Book Free Consultation
            </button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative px-6 py-16 md:px-12 md:py-24 bg-gradient-to-b from-cream-bg to-card-white/50 border-b border-primary-green/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary-green/5 text-primary-green px-4 py-1.5 rounded-full border border-primary-green/10">
              <Award className="w-4 h-4 text-accent-gold" />
              <span className="text-xs font-semibold tracking-wider uppercase font-mono">Leicestershire&apos;s Dog Wellness Authority</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-green leading-tight tracking-tight">
              Helping Dogs Live Lighter, Healthier and Happier Lives
            </h1>

            <p className="text-base md:text-lg text-[#554e46] leading-relaxed">
              We specialize in personalized weight therapy, therapeutic water rehabilitation, and tailored musculoskeletal joint care. Give your companion the gift of graceful movement, restored vitality, and lasting comfort.
            </p>

            <div className="flex flex-col items-start gap-4">
              {/* MANDATED SINGLE CTA ONLY (FIX 2) */}
              <button 
                onClick={() => scrollToSection("booking")}
                className="w-full sm:w-auto bg-primary-green hover:bg-[#2a4a1c] text-white font-semibold font-sans tracking-wide rounded-[28px] px-8 py-3.5 text-base shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-300 pointer-events-auto cursor-pointer text-center"
              >
                Book Free Consultation
              </button>

              {/* SECONDARY PLAIN TEXT LINK BELOW CTA */}
              <button 
                onClick={() => scrollToSection("services")}
                className="text-primary-green hover:text-[#2a4a1c] font-semibold text-sm underline-offset-4 hover:underline transition-all mt-1 pl-2 flex items-center gap-1.5 cursor-pointer"
              >
                <span>↓ See how it works</span>
              </button>
            </div>
          </div>

          {/* Right Image Column (FIX 1 Aspect Ratio and cover guidelines) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border-4 border-card-white shadow-xl hover:shadow-2xl transition-all duration-500 group">
              <img 
                src={heroImage} 
                alt="Happy healthy Golden Retriever walking outside at golden hour" 
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/9] object-cover object-center transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute bottom-6 right-6 bg-card-white/95 backdrop-blur-xs px-5 py-3 rounded-xl shadow-md border border-[#E9E1CD]">
                <p className="font-serif text-sm font-bold text-primary-green leading-tight">Barkwell Leicester</p>
                <p className="text-[10px] text-warm-brown font-mono tracking-wider mt-0.5">ESTABLISHED 2021</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CORE BRAND VALUES / PROOF BANNER */}
      <section id="purpose" className="bg-[#FAF7F0] py-12 px-6 md:px-12 border-b border-primary-green/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-cream-bg/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-accent-gold/10 flex items-center justify-center text-accent-gold shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-primary-green mb-1">Veterinary Backed</h3>
              <p className="text-sm text-[#6C6356] leading-relaxed">Every fitness plan and nutritional benchmark is tailored to your Vet&apos;s guidelines.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-cream-bg/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary-green/10 flex items-center justify-center text-primary-green shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-primary-green mb-1">Leicester Owned Studio</h3>
              <p className="text-sm text-[#6C6356] leading-relaxed">Spacious, calming, stress-free dog gym and care spa designed for dog temperaments.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-cream-bg/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-warm-brown/10 flex items-center justify-center text-warm-brown shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-primary-green mb-1">Tailored Musculoskeletal Diagnostics</h3>
              <p className="text-sm text-[#6C6356] leading-relaxed">No generic routines. Your companion is evaluated based on breed, gait complexity, and age.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="px-6 py-20 md:px-12 md:py-24 bg-cream-bg">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-accent-gold uppercase block">Specialist Modalities</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-green">
            Tailored Wellness Plans for Your Companion
          </h2>
          <div className="h-[2px] w-16 bg-accent-gold mx-auto"></div>
          <p className="text-[#654e46] text-base leading-relaxed">
            From overweight seniors to active therapy recoveries, our accredited Leicester therapists manage recovery with compassion and state-of-the-art conditioning grids.
          </p>
        </div>

        {/* 3 Columns Grid of Services (Satisfies aspects in Fix 1: w-full, aspect 4:3, cover, position center) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-card-white rounded-2xl overflow-hidden border border-primary-green/5 shadow-md flex flex-col hover:shadow-lg transition-shadow group">
            <div className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800" 
                alt="Active healthy dog running outdoors" 
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-accent-gold uppercase font-semibold">Weight Journey</span>
                <h3 className="font-serif text-xl font-bold text-primary-green">Weight & Vitality Management</h3>
                <p className="text-sm text-[#6C6356] leading-relaxed">
                  Accredited dietary planning combined with monitored cardio-gym circuits to help your dog run lighter. Reduces load on vital joints and supports cardiac stamina.
                </p>
              </div>
              <button onClick={() => scrollToSection("booking")} className="text-primary-green hover:text-[#2a4a1c] text-sm font-semibold mt-6 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform self-start">
                Plan weight programs <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-card-white rounded-2xl overflow-hidden border border-primary-green/5 shadow-md flex flex-col hover:shadow-lg transition-shadow group">
            <div className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800" 
                alt="Accredited Dog joint care stretching session" 
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#8b5e3c] uppercase font-semibold">Mobility Range</span>
                <h3 className="font-serif text-xl font-bold text-primary-green">Arthritis & Joint Support</h3>
                <p className="text-sm text-[#6C6356] leading-relaxed">
                  Designed for canine companions dealing with structural hip dysplasia, stiff elbows, and chronic age stiffness. Uses low-impact resistance and passive physical stretching.
                </p>
              </div>
              <button onClick={() => scrollToSection("booking")} className="text-primary-green hover:text-[#2a4a1c] text-sm font-semibold mt-6 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform self-start">
                Alleviate joint pain <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-card-white rounded-2xl overflow-hidden border border-primary-green/5 shadow-md flex flex-col hover:shadow-lg transition-shadow group">
            <div className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=800" 
                alt="Peaceful older senior dog looking up" 
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-primary-green uppercase font-semibold">Senior Care</span>
                <h3 className="font-serif text-xl font-bold text-primary-green">Active Ageing & Senior Care</h3>
                <p className="text-sm text-[#6C6356] leading-relaxed">
                  Supportive conditioning for senior dogs. Slow, customized stretches, neural cognitive puzzles, and targeted muscle activation to allow them to explore the world with ease.
                </p>
              </div>
              <button onClick={() => scrollToSection("booking")} className="text-primary-green hover:text-[#2a4a1c] text-sm font-semibold mt-6 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform self-start">
                Support senior years <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* BEFORE / AFTER STORIES SECTION (FIX 4 A & B) */}
      <section id="before-after" className="px-6 py-20 md:px-12 md:py-24 bg-card-white/60 border-t border-b border-primary-green/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text panel & Tab Switcher */}
          <div className="lg:col-span-4 space-y-6">
            <div className="inline-block bg-accent-gold/15 text-[#886a34] px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-mono">
              Therapeutic Transformation Stories
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-green leading-tight">
              Real Transformations, Genuine Results
            </h2>
            <p className="text-sm text-[#654e46] leading-relaxed">
              Every dog has a pathway back to lightness. Select our clinical study transformations below to review before & after images or multi-media video records.
            </p>

            {/* Stories Tab switcher selectors */}
            <div className="space-y-3.5 pt-4">
              {successStories.map((story, idx) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStoryIdx(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                    activeStoryIdx === idx 
                      ? "bg-primary-green border-primary-green text-white shadow-md shadow-primary-green/10" 
                      : "bg-[#FDFAF4] border-[#E9E1CD] text-[#554e46] hover:bg-[#F4F0E6]"
                  }`}
                >
                  <div>
                    <h4 className="font-serif text-base font-bold tracking-tight">
                      {story.dogName}
                    </h4>
                    <p className={`text-xs mt-0.5 ${activeStoryIdx === idx ? "text-[#E6EADB]" : "text-[#7E7465]"}`}>
                      {story.breed} • {story.programName}
                    </p>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${activeStoryIdx === idx ? "translate-x-1 text-accent-gold" : "text-[#7E7465] group-hover:translate-x-1"}`} />
                </button>
              ))}
            </div>
          </div>

          {/* SIDE-BY-SIDE GRID COLLATING BEFORE & AFTER CARDS FOR SELECTED SUCCESS STORY (FIX 4) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="p-4 bg-cream-bg/40 rounded-2xl border border-primary-green/10">
              
              {/* Responsive layout: Grid on desktop (2 cols), stacked on mobile (1 col) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* BEFORE CARD */}
                <div 
                  className="relative rounded-xl overflow-hidden shadow-lg border border-[#E9E1CD] group flex flex-col justify-between bg-white text-left" 
                  data-ratio={activeStory.dataRatio}
                >
                  <div className={`relative w-full ${activeStory.dataRatio === "portrait" ? "aspect-[9/16]" : "aspect-[16/9]"} bg-[#e0d8c4] overflow-hidden`}>
                    
                    {/* EITHER Video playback OR Image fallback logic */}
                    {activeStory.beforeVideo ? (
                      <div 
                        className="relative w-full h-full"
                        onMouseEnter={() => setIsHoveringBeforeVideo(true)}
                        onMouseLeave={() => setIsHoveringBeforeVideo(false)}
                      >
                        <video 
                          src={activeStory.beforeVideo}
                          autoPlay 
                          muted 
                          loop 
                          playsInline
                          className="w-full h-full object-cover object-center"
                        />
                        {/* Play symbol overlay (▶) disappearing on hover/play (FIX 4B) */}
                        <div className={`absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${isHoveringBeforeVideo ? "opacity-0" : "opacity-100"}`}>
                          <div className="w-12 h-12 rounded-full bg-card-white/90 shadow-lg flex items-center justify-center text-primary-green">
                            <Play className="w-5 h-5 fill-primary-green translate-x-0.5 text-primary-green" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Image / Placeholder logic (FIX 4A)
                      activeStory.beforeImage ? (
                        <img 
                          src={activeStory.beforeImage} 
                          alt={`Dog ${activeStory.dogName} before Barkwell wellness programme`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        // Standardized #e0d8c4 background fallback WITH required badges
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-[#e0d8c4]">
                          <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center text-warm-brown mb-2">
                            <Clock className="w-5 h-5" />
                          </div>
                          <span className="font-serif text-sm font-bold text-warm-brown uppercase tracking-wider block">Initial Assessment Status</span>
                          <span className="text-xs text-[#7e7465] mt-1">Pre-treatment condition index: {activeStory.age}</span>
                        </div>
                      )
                    )}

                    {/* BEFORE PILL BADGES (FIX 4) */}
                    <div className="absolute top-4 left-4 bg-accent-gold text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest leading-none">
                      BEFORE
                    </div>

                    {/* MANDATED OVERLAY CAPTION (FIX 4A bottom-left dark, semi-transparent pill badge) */}
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider leading-none">
                      BEFORE • Week 0
                    </div>

                  </div>
                </div>

                {/* AFTER CARD */}
                <div 
                  className="relative rounded-xl overflow-hidden shadow-lg border border-[#E9E1CD] group flex flex-col justify-between bg-white text-left"
                  data-ratio={activeStory.dataRatio}
                >
                  <div className={`relative w-full ${activeStory.dataRatio === "portrait" ? "aspect-[9/16]" : "aspect-[16/9]"} bg-primary-green/5 overflow-hidden`}>
                    
                    {/* EITHER Video playback OR Image fallback logic */}
                    {activeStory.afterVideo ? (
                      <div 
                        className="relative w-full h-full"
                        onMouseEnter={() => setIsHoveringAfterVideo(true)}
                        onMouseLeave={() => setIsHoveringAfterVideo(false)}
                      >
                        <video 
                          src={activeStory.afterVideo}
                          autoPlay 
                          muted 
                          loop 
                          playsInline
                          className="w-full h-full object-cover object-center"
                        />
                        {/* Play symbol overlay (▶) disappearing on hover/play (FIX 4B) */}
                        <div className={`absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${isHoveringAfterVideo ? "opacity-0" : "opacity-100"}`}>
                          <div className="w-12 h-12 rounded-full bg-card-white/90 shadow-lg flex items-center justify-center text-primary-green">
                            <Play className="w-5 h-5 fill-primary-green translate-x-0.5 text-primary-green" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      // High-quality image representation or backup image
                      activeStory.afterImage ? (
                        <img 
                          src={activeStory.afterImage} 
                          alt={`Dog ${activeStory.dogName} after Barkwell wellness programme`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-103"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#E5EADB] flex items-center justify-center">
                          <span className="text-xs text-primary-green text-center">Missing recovery records</span>
                        </div>
                      )
                    )}

                    {/* AFTER PILL BADGE (FIX 4, background #3b5c2a, text AFTER) */}
                    <div className="absolute top-4 left-4 bg-primary-green text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest leading-none">
                      AFTER
                    </div>

                    {/* AFTER STAGE BADGE FOR BALANCED PRESENTATION */}
                    <div className="absolute bottom-4 left-4 bg-primary-green/80 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider leading-none">
                      AFTER • Week 12
                    </div>

                  </div>
                </div>

              </div>
              
              {/* Highlight story details below before/after grid */}
              <div className="mt-6 p-6 bg-card-white rounded-xl border border-[#E9E1CD] text-left">
                <span className="text-xs uppercase font-mono text-accent-gold font-bold block mb-1">Clinical Case Review</span>
                <h4 className="font-serif text-lg font-bold text-primary-green flex items-center gap-2">
                  {activeStory.dogName}&apos;s Program: {activeStory.programName}
                </h4>
                <p className="text-xs text-warm-brown mt-0.5">{activeStory.breed} • {activeStory.age}</p>
                <p className="text-sm text-[#6C6356] leading-relaxed mt-3">
                  {activeStory.description}
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS / OUR PROCESS */}
      <section id="process" className="px-6 py-20 md:px-12 md:py-24 bg-cream-bg">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-accent-gold uppercase block">The Wellness Journey</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-green">The Four-Stage Barkwell Pathway</h2>
          <div className="h-[2px] w-16 bg-accent-gold mx-auto"></div>
          <p className="text-sm text-[#654e46] leading-relaxed">
            Every rehabilitation is certified and verified step-by-step. Let us guide your dog smoothly from initial assessment to healthy energy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          <div className="text-center space-y-4 relative group">
            <div className="w-16 h-16 rounded-full bg-primary-green text-accent-gold text-lg font-bold font-mono mx-auto flex items-center justify-center shadow-md relative z-10 transition-transform duration-350 group-hover:scale-105">
              1
            </div>
            <h3 className="font-serif text-lg font-bold text-primary-green">Free Consultation</h3>
            <p className="text-xs text-[#6C6356] leading-relaxed">
              We chat about your dog&apos;s daily routine, weight metrics, joint tightness signals, and vet instructions.
            </p>
          </div>

          <div className="text-center space-y-4 relative group">
            <div className="w-16 h-16 rounded-full bg-primary-green text-accent-gold text-lg font-bold font-mono mx-auto flex items-center justify-center shadow-md relative z-10 transition-transform duration-350 group-hover:scale-105">
              2
            </div>
            <h3 className="font-serif text-lg font-bold text-primary-green">Gait & Mobility Scan</h3>
            <p className="text-xs text-[#6C6356] leading-relaxed">
              Our therapists perform customized gait scanning to document muscle imbalances, limb loads, and joint extension limitations.
            </p>
          </div>

          <div className="text-center space-y-4 relative group">
            <div className="w-16 h-16 rounded-full bg-primary-green text-accent-gold text-lg font-bold font-mono mx-auto flex items-center justify-center shadow-md relative z-10 transition-transform duration-350 group-hover:scale-105">
              3
            </div>
            <h3 className="font-serif text-lg font-bold text-primary-green">Accredited Sessions</h3>
            <p className="text-xs text-[#6C6356] leading-relaxed">
              We guide your dog through non-impact hydrotherapy, precision dog-gym target exercises, and calorie adjustments.
            </p>
          </div>

          <div className="text-center space-y-4 relative group">
            <div className="w-16 h-16 rounded-full bg-primary-green text-accent-gold text-lg font-bold font-mono mx-auto flex items-center justify-center shadow-md relative z-10 transition-transform duration-350 group-hover:scale-105">
              4
            </div>
            <h3 className="font-serif text-lg font-bold text-primary-green">Thriving Results</h3>
            <p className="text-xs text-[#6C6356] leading-relaxed">
              Return to natural walks, staircase climbing comfort, and long-term joint health with a lighter body weight.
            </p>
          </div>

        </div>
      </section>

      {/* BOOK YOUR SPOT SECTION (FIX 3 - ENGLISH ONLY + AUDITED) */}
      <section id="booking" className="px-6 py-20 md:px-12 md:py-24 bg-card-white border-t border-primary-green/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch items-center">
          
          {/* Info side */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-primary-green uppercase bg-[#E5EADB] px-3.5 py-1 rounded-full">
                Consultation Request Form
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-green leading-tight">
                Schedule Your Free Consultation Today
              </h2>
              <div className="h-[2px] w-12 bg-accent-gold"></div>
              <p className="text-sm text-[#554e46] leading-relaxed">
                Take the leading step toward your dog&apos;s wellness journey. Fill out our English-only reservation request below, and a registered therapist will get in touch to confirm your dog&apos;s consultation slot.
              </p>
            </div>

            <div className="space-y-4 bg-cream-bg/40 p-6 rounded-2xl border border-primary-green/5">
              <p className="text-xs font-mono tracking-widest uppercase font-semibold text-[#8b5e3c]">Visit Our Leicester Sanctuary</p>
              
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-green shrink-0" />
                <span className="text-xs text-[#554e46]">Queens Road, Clarendon Park, Leicester, LE2 1TU</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-green shrink-0" />
                <span className="text-xs text-[#554e46]">0116 285 4321</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-green shrink-0" />
                <span className="text-xs text-[#554e46]">hello@barkwellstudio.co.uk</span>
              </div>
            </div>
          </div>

          {/* Form container side (ENGLISH ONLY AUDITED - FIX 3) */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF7F0] rounded-2xl p-6 md:p-10 border border-[#E9E1CD] shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-accent-gold"></div>
              
              {isSubmitted ? (
                // SUCCESS STATE (FIX 3 ENGLISH ONLY SUCCESS MESSAGE)
                <div id="booking-success-message" className="text-center py-12 px-4 space-y-6 animate-fade-in">
                  <div className="w-20 h-20 bg-primary-green/10 text-primary-green rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-primary-green">Consultation Planned</h3>
                    {/* Confirmation message exactly as requested in FIX 3 */}
                    <p className="text-sm font-sans text-[#6C6356]">
                      Thank you! We&apos;ll be in touch within 24 hours.
                    </p>
                  </div>
                  <button 
                    onClick={resetFormSubmit}
                    className="mt-4 px-6 py-2.5 bg-primary-green hover:bg-[#2a4a1c] text-white hover:shadow-md transform hover:-translate-y-0.5 rounded-[28px] text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer text-center"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                // BOOKING FORM (FIX 3 FORM FIELDS STANDARDISED)
                <form onSubmit={handleFormSubmit} className="space-y-6 text-left" id="consultation-form">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        id="fullName" 
                        name="fullName" 
                        value={formData.fullName}
                        onChange={handleFormChange}
                        placeholder="e.g. Eleanor Vance" 
                        className={`w-full bg-white text-sm font-sans border rounded-lg px-4 py-3 placeholder-[#6C6356]/40 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green transition-colors ${formErrors.fullName ? "border-red-400 focus:ring-red-400" : "border-[#E9E1CD]"}`}
                      />
                      {formErrors.fullName && <p className="text-red-500 text-[10px] mt-0.5 font-sans">{formErrors.fullName}</p>}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5">
                      <label htmlFor="emailAddress" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="email" 
                        id="emailAddress" 
                        name="emailAddress" 
                        value={formData.emailAddress}
                        onChange={handleFormChange}
                        placeholder="e.g. eleanor@example.co.uk" 
                        className={`w-full bg-white text-sm font-sans border rounded-lg px-4 py-3 placeholder-[#6C6356]/40 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green transition-colors ${formErrors.emailAddress ? "border-red-400 focus:ring-red-400" : "border-[#E9E1CD]"}`}
                      />
                      {formErrors.emailAddress && <p className="text-red-500 text-[10px] mt-0.5 font-sans">{formErrors.emailAddress}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label htmlFor="phoneNumber" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="tel" 
                        id="phoneNumber" 
                        name="phoneNumber" 
                        value={formData.phoneNumber}
                        onChange={handleFormChange}
                        placeholder="e.g. 07911 123456" 
                        className={`w-full bg-white text-sm font-sans border rounded-lg px-4 py-3 placeholder-[#6C6356]/40 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green transition-colors ${formErrors.phoneNumber ? "border-red-400 focus:ring-red-400" : "border-[#E9E1CD]"}`}
                      />
                      {formErrors.phoneNumber && <p className="text-red-500 text-[10px] mt-0.5 font-sans">{formErrors.phoneNumber}</p>}
                    </div>

                    {/* Dog's Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="dogName" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                        Dog&apos;s Name <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        id="dogName" 
                        name="dogName" 
                        value={formData.dogName}
                        onChange={handleFormChange}
                        placeholder="e.g. Oliver" 
                        className={`w-full bg-white text-sm font-sans border rounded-lg px-4 py-3 placeholder-[#6C6356]/40 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green transition-colors ${formErrors.dogName ? "border-red-400 focus:ring-red-400" : "border-[#E9E1CD]"}`}
                      />
                      {formErrors.dogName && <p className="text-red-500 text-[10px] mt-0.5 font-sans">{formErrors.dogName}</p>}
                    </div>

                    {/* Dog's Breed */}
                    <div className="space-y-1.5">
                      <label htmlFor="dogBreed" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                        Dog&apos;s Breed <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        id="dogBreed" 
                        name="dogBreed" 
                        value={formData.dogBreed}
                        onChange={handleFormChange}
                        placeholder="e.g. Golden Retriever" 
                        className={`w-full bg-white text-sm font-sans border rounded-lg px-4 py-3 placeholder-[#6C6356]/40 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green transition-colors ${formErrors.dogBreed ? "border-red-400 focus:ring-red-400" : "border-[#E9E1CD]"}`}
                      />
                      {formErrors.dogBreed && <p className="text-red-500 text-[10px] mt-0.5 font-sans">{formErrors.dogBreed}</p>}
                    </div>
                  </div>

                  {/* Service Interested In [dropdown] */}
                  <div className="space-y-1.5 relative">
                    <label htmlFor="serviceInterested" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                      Service Interested In
                    </label>
                    <div className="relative">
                      <select 
                        id="serviceInterested" 
                        name="serviceInterested"
                        value={formData.serviceInterested}
                        onChange={handleFormChange}
                        className="w-full bg-white text-sm font-sans border border-[#E9E1CD] rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green appearance-none pr-10 cursor-pointer"
                      >
                        <option value="Weight & Vitality Management">Weight & Vitality Management</option>
                        <option value="Arthritis & Joint Support">Arthritis & Joint Support</option>
                        <option value="Active Ageing & Senior Dog Care">Active Ageing & Senior Dog Care</option>
                        <option value="Anxiety & Physical Rehab Coaching">Anxiety & Physical Rehab Coaching</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#554e46]">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Message (optional) */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#554e46]">
                      Message (optional)
                    </label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={3}
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Share details about your dog's gait, dietary needs, or exercise limitations." 
                      className="w-full bg-white text-sm font-sans border border-[#E9E1CD] rounded-lg px-4 py-3 placeholder-[#6C6356]/40 focus:outline-none focus:ring-1 focus:ring-primary-green focus:border-primary-green transition-colors resize-y"
                    ></textarea>
                  </div>

                  {/* Form Submission Button with correct target CTA text (FIX 3) */}
                  <button 
                    type="submit" 
                    className="w-full bg-primary-green hover:bg-[#2a4a1c] text-white hover:text-[#FAF7F0] font-semibold tracking-wide py-4.5 rounded-[28px] focus:outline-none shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-center text-sm md:text-base leading-none block font-sans"
                  >
                    Book My Free Consultation
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="bg-primary-green text-cream-bg py-16 px-6 md:px-12 border-t-2 border-accent-gold/20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4 text-left">
            <h3 className="font-serif text-2xl font-bold text-accent-gold">Barkwell Studio</h3>
            <p className="text-xs text-[#E1D8CB] leading-relaxed">
              Leicestershire&apos;s leading accredited canine physical rehabilitation, dietary pacing, and muscle restoration sanctuary. Built to make dogs live lighter and happier.
            </p>
          </div>

          <div className="space-y-4 text-left">
            <h4 className="font-serif text-lg font-bold text-white">Our Specialties</h4>
            <ul className="text-xs space-y-2.5 text-[#E1D8CB]">
              <li>Weight Management Therapy</li>
              <li>Veterinary Certified Joint Support</li>
              <li>Squeaky Gait Stretching Protocols</li>
              <li>Senior Cognitive & Strength Workouts</li>
            </ul>
          </div>

          <div className="space-y-4 text-left">
            <h4 className="font-serif text-lg font-bold text-white">Leicester Location</h4>
            <p className="text-xs text-[#E1D8CB] leading-relaxed">
              Queens Road, Clarendon Park,<br />
              Leicester, LE2 1TU
            </p>
            <p className="text-xs text-accent-gold font-mono">0116 285 4321</p>
          </div>

          <div className="space-y-4 text-left">
            <h4 className="font-serif text-lg font-bold text-white">Opening Times</h4>
            <div className="text-xs space-y-2 text-[#E1D8CB]">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Mon • Fri</span>
                <span>08:30 – 19:00</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Saturday</span>
                <span>09:00 – 16:30</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-accent-gold font-semibold uppercase">By Vet Appointment</span>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-[#FAF7F0]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#D0C2B1] tracking-wider uppercase font-mono">
          <p>© {new Date().getFullYear()} Barkwell Studio Ltd. Registered in England & Wales.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accreditations</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
