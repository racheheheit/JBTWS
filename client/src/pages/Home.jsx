import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Mountain,
  Stethoscope,
  GraduationCap,
  Users,
  MapPin,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/contentData';

/* ─── Banner slide data ─── */
const bannerSlides = [
  {
    src: '/assets/cultural_dance_2.jpg',
    labelEn: 'Traditional Jaunsari Folk Dance & Heritage Attire',
    labelHi: 'पारंपरिक जौनसारी लोक नृत्य एवं सांस्कृतिक वेशभूषा',
    position: 'center 40%',
  },
  {
    src: '/assets/cultural_dance_1.jpg',
    labelEn: 'Traditional Harul Folk Dance — Community Celebration',
    labelHi: 'पारंपरिक हारुल लोक नृत्य — सामुदायिक उत्सव',
    position: 'center 45%',
  },
  {
    src: '/assets/banner_2.jpg',
    labelEn: 'Traditional Jaunsari Folk Dance & Music Troupes',
    labelHi: 'पारंपरिक जौनसारी लोक नृत्य एवं संगीत दल',
    position: 'center 35%',
  },
  {
    src: '/assets/banner_3.jpg',
    labelEn: 'Cultural Heritage Gathering & Traditional Attire',
    labelHi: 'सांस्कृतिक धरोहर सम्मेलन एवं पारंपरिक वेशभूषा',
    position: 'center 45%',
  },
  {
    src: '/assets/banner_1.jpg',
    labelEn: 'Community Celebration at Red Fort, Delhi',
    labelHi: 'लाल किला, दिल्ली में सामुदायिक उत्सव',
    position: 'center 25%',
  },
];

export const Home = () => {
  const { isHindi } = useLanguage();

  /* Banner / slideshow state */
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideTimer = useRef(null);

  const startSlideTimer = () => {
    clearInterval(slideTimer.current);
    slideTimer.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % bannerSlides.length);
    }, 4000);
  };

  useEffect(() => {
    startSlideTimer();
    return () => clearInterval(slideTimer.current);
  }, []);

  const goToSlide = (idx) => {
    setCurrentSlide(idx);
    startSlideTimer();
  };
  const prevSlide = () => goToSlide((currentSlide - 1 + bannerSlides.length) % bannerSlides.length);
  const nextSlide = () => goToSlide((currentSlide + 1) % bannerSlides.length);

  const featureStrip = [
    {
      to: '/culture',
      icon: Mountain,
      iconBg: 'bg-[#1B4D3E]/10 text-[#1B4D3E]',
      titleEn: 'Rich Heritage',
      titleHi: 'समृद्ध धरोहर',
      subEn: 'Traditions, art & culture',
      subHi: 'परंपराएं, लोक कला एवं संस्कृति',
    },
    {
      to: '/healthcare',
      icon: Stethoscope,
      iconBg: 'bg-[#A83232]/10 text-[#A83232]',
      titleEn: 'Free Medical Camps',
      titleHi: 'निःशुल्क चिकित्सा शिविर',
      subEn: 'Healthcare & medicine aid',
      subHi: 'स्वास्थ्य जांच एवं दवा वितरण',
    },
    {
      to: '/education',
      icon: GraduationCap,
      iconBg: 'bg-[#F0B941]/20 text-[#B87B14]',
      titleEn: 'Youth & Education',
      titleHi: 'शिक्षा एवं युवा',
      subEn: 'Mentorship & learning tools',
      subHi: 'मार्गदर्शन एवं शिक्षण सहयोग',
    },
    {
      to: '/events',
      icon: Users,
      iconBg: 'bg-[#1B4D3E]/10 text-[#1B4D3E]',
      titleEn: 'Vibrant Community',
      titleHi: 'सशक्त समुदाय',
      subEn: 'United across generations',
      subHi: 'दिल्ली एवं जौनसार-बावर से जुड़ाव',
    },
  ];

  const highlightCards = [
    {
      to: '/culture',
      image: '/assets/cultural_dance_1.jpg',
      icon: Sparkles,
      titleEn: 'Harul Folk Dance',
      titleHi: 'हारुल लोक नृत्य',
      subEn: 'Rhythms of the Hills',
      subHi: 'जौनसार की सांस्कृतिक धरोहर',
    },
    {
      to: '/culture',
      image: '/assets/cultural_dance_2.jpg',
      icon: Mountain,
      titleEn: 'Traditional Attire',
      titleHi: 'पारंपरिक वेशभूषा',
      subEn: 'Identity in Every Thread',
      subHi: 'गौरवशाली लोक पहचान',
    },
    {
      to: '/healthcare',
      image: '/assets/medical_camp.jpg',
      icon: Stethoscope,
      titleEn: 'Medical Camps',
      titleHi: 'स्वास्थ्य सेवाएं',
      subEn: '17+ Free Health Drives',
      subHi: 'निःशुल्क डॉक्टर परामर्श एवं जांच',
    },
    {
      to: '/education',
      image: '/assets/education_classroom.jpg',
      icon: GraduationCap,
      titleEn: 'Classroom Support',
      titleHi: 'शिक्षा एवं मार्गदर्शन',
      subEn: 'Empowering Young Minds',
      subHi: 'विद्यार्थियों हेतु अध्ययन सहयोग',
    },
  ];

  const quickFacts = [
    {
      icon: MapPin,
      labelEn: 'Native Region',
      labelHi: 'मूल क्षेत्र',
      valueEn: 'Jaunsar-Bawar (Uttarakhand)',
      valueHi: 'जौनसार-बावर (उत्तराखंड)',
    },
    {
      icon: Users,
      labelEn: 'Community Network',
      labelHi: 'समुदाय केंद्र',
      valueEn: 'Delhi NCR & Uttarakhand',
      valueHi: 'दिल्ली एनसीआर एवं उत्तराखंड',
    },
    {
      icon: ShieldCheck,
      labelEn: 'Registration',
      labelHi: 'पंजीकरण',
      valueEn: 'Societies Registration Act, 1860',
      valueHi: 'सोसायटी पंजीकरण अधिनियम, 1860',
    },
    {
      icon: HeartHandshake,
      labelEn: 'Key Initiatives',
      labelHi: 'प्रमुख पहल',
      valueEn: 'Healthcare, Education & Culture',
      valueHi: 'स्वास्थ्य, शिक्षा एवं संस्कृति',
    },
  ];

  return (
    <div className="bg-[#FCFBF7] pb-16">
      {/* ================================================== */}
      {/* 1. HERO SECTION (Compact, bright & refined)        */}
      {/* ================================================== */}
      <section
        id="hero"
        className="relative w-full bg-gradient-to-b from-[#FFFFFF] via-[#FCF8EE] to-[#F4EFE1] overflow-hidden pt-4 sm:pt-5 pb-0 border-b border-[#EAE3D2]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-5 h-[2px] bg-[#F0B941] rounded-full" />
            <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#C98A18]">
              {isHindi ? 'जौनसार बावर • दिल्ली' : 'JAUNSAR BAWAR • DELHI'}
            </span>
            <span className="w-5 h-[2px] bg-[#F0B941] rounded-full" />
          </div>

          {/* Smaller, refined Title — "JBTWS DELHI" */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold tracking-wide text-[#162B28] leading-tight mb-1 select-none">
            {isHindi ? siteContent.org.titleHi : siteContent.org.titleEn}
          </h1>

          {/* Emerald-pine italic subtitle */}
          <p className="text-[11px] sm:text-xs md:text-sm font-serif italic font-semibold text-[#1B4D3E] mb-1.5">
            {isHindi ? siteContent.org.nameHi : siteContent.org.nameEn}
          </p>

          {/* Compact two-line tagline */}
          <p className="text-sm sm:text-base md:text-lg font-serif font-medium text-[#2D3B38] tracking-tight leading-snug max-w-xl mx-auto mb-1">
            {isHindi
              ? 'परंपरा का संरक्षण। समुदाय का सशक्तिकरण।'
              : 'Preserving Heritage. Empowering Communities.'}
          </p>
        </div>

        {/* Hero artwork — compact transparent illustration */}
        <div className="w-full relative z-0 mt-1 max-w-3xl mx-auto px-4 flex justify-center">
          <img
            src="/assets/hero_art_transparent.png"
            alt="Jaunsar-Bawar Heritage Architecture Scene"
            className="w-full max-h-[135px] sm:max-h-[165px] md:max-h-[190px] object-contain block mx-auto -mb-1"
          />
        </div>
      </section>

      {/* ================================================== */}
      {/* 2. IMAGE BANNER / SLIDESHOW (Compact & crisp)      */}
      {/* ================================================== */}
      <section id="banner" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
        <div className="relative overflow-hidden rounded-2xl shadow-[0_14px_38px_-12px_rgba(22,43,40,0.18)] border border-[#E6DFCE] bg-[#162B28] aspect-[16/9] sm:aspect-[21/9] max-h-[280px] sm:max-h-[325px] md:max-h-[360px]">
          {/* Slides */}
          {bannerSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {slide.src ? (
                <img
                  src={slide.src}
                  alt={slide.labelEn}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: slide.position || 'center' }}
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${slide.color}ee 0%, ${slide.color}99 60%, #162B28cc 100%)`,
                  }}
                >
                  <Camera className="w-14 h-14 text-white/30 mb-3" />
                  <p className="text-white/60 text-sm font-mono tracking-widest uppercase">
                    {isHindi ? slide.labelHi : slide.labelEn}
                  </p>
                </div>
              )}

              {/* Caption bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#11211E]/85 via-[#11211E]/35 to-transparent px-5 sm:px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F0B941] shrink-0" />
                  <p className="text-white text-sm sm:text-base md:text-lg font-serif font-medium drop-shadow-xs">
                    {isHindi ? slide.labelHi : slide.labelEn}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Arrow controls */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#162B28]/55 hover:bg-[#162B28]/85 border border-white/20 text-white flex items-center justify-center transition-all backdrop-blur-xs"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#162B28]/55 hover:bg-[#162B28]/85 border border-white/20 text-white flex items-center justify-center transition-all backdrop-blur-xs"
            aria-label="Next slide"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-3.5 right-5 z-20 flex items-center gap-1.5">
            {bannerSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === currentSlide
                    ? 'w-6 h-2 bg-[#F0B941]'
                    : 'w-2 h-2 bg-white/45 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* 3. FOUR-PILLAR BRIGHT FEATURE STRIP                */}
      {/* ================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10">
        <div className="bg-white border border-[#EAE5D8] rounded-2xl shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE5D8] overflow-hidden">
          {featureStrip.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                to={item.to}
                className="group flex items-center gap-3.5 px-5 py-4 hover:bg-[#FCF9F0] transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${item.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-serif font-bold text-[#162B28] group-hover:text-[#1B4D3E] transition-colors truncate">
                    {isHindi ? item.titleHi : item.titleEn}
                  </h3>
                  <p className="text-xs text-[#5D6E6A] truncate">
                    {isHindi ? item.subHi : item.subEn}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Main body content sections */}
      <div className="space-y-16 md:space-y-20 mt-12 md:mt-16">
        {/* ================================================== */}
        {/* 4. ABOUT SECTION (With Quick Facts Panel)          */}
        {/* ================================================== */}
        <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Main Card */}
            <div className="lg:col-span-7 bg-white border border-[#EAE5D8] rounded-3xl p-7 sm:p-10 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-7 h-[2px] bg-[#F0B941] rounded-full" />
                  <span className="text-xs font-mono font-bold tracking-widest text-[#C98A18] uppercase">
                    {isHindi ? 'समिति का परिचय' : 'ABOUT OUR SAMITI'}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-[#162B28] leading-tight">
                  {isHindi ? siteContent.about.headingHi : siteContent.about.headingEn}
                </h2>

                <p className="text-sm sm:text-base text-[#2F3D3A] leading-relaxed font-sans">
                  {isHindi ? siteContent.about.introHi : siteContent.about.introEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-mono font-bold text-white bg-[#1B4D3E] hover:bg-[#143A2E] rounded-full transition-all shadow-sm"
                >
                  <span>{isHindi ? 'हमारे बारे में जानें' : 'Learn More'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/get-involved"
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-mono font-bold text-[#162B28] bg-[#F0B941] hover:bg-[#F7C85C] rounded-full transition-all shadow-sm"
                >
                  <span>{isHindi ? 'सदस्य बनें' : 'Get Involved'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Warm Cream Facts Card */}
            <div className="lg:col-span-5 bg-[#F5F2EA] border border-[#E6DFCE] rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                {quickFacts.map((fact, idx) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-3.5 ${
                        idx !== quickFacts.length - 1 ? 'pb-3.5 border-b border-[#E4DDD0]' : ''
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#E6DFCE] flex items-center justify-center text-[#1B4D3E] shrink-0 shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5D6E6A]">
                          {isHindi ? fact.labelHi : fact.labelEn}
                        </p>
                        <p className="text-sm font-serif font-semibold text-[#162B28]">
                          {isHindi ? fact.valueHi : fact.valueEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* 5. CELEBRATING OUR ROOTS (4-Card Highlight Row)    */}
        {/* ================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-[2px] bg-[#F0B941] rounded-full" />
              <span className="text-xs font-mono font-bold tracking-widest text-[#C98A18] uppercase">
                {isHindi ? 'संस्कृति एवं सेवा' : 'CULTURE & COMMUNITY'}
              </span>
              <span className="w-6 h-[2px] bg-[#F0B941] rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-[#162B28]">
              {isHindi ? 'हमारी विरासत और पहल' : 'Celebrating Our Roots'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlightCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Link
                  key={idx}
                  to={card.to}
                  className="group relative overflow-hidden rounded-2xl border border-[#EAE5D8] shadow-xs hover:shadow-xl transition-all duration-300 aspect-[4/3] bg-[#162B28]"
                >
                  <img
                    src={card.image}
                    alt={card.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10201E]/90 via-[#10201E]/25 to-transparent flex items-end p-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F0B941] text-[#162B28] flex items-center justify-center shrink-0 shadow">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-serif font-bold text-white leading-tight">
                          {isHindi ? card.titleHi : card.titleEn}
                        </h3>
                        <p className="text-[11px] text-[#DCE7E4]">
                          {isHindi ? card.subHi : card.subEn}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ================================================== */}
        {/* 6. EXPLORE GALLERY CALLOUT BANNER                  */}
        {/* ================================================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#162B28] via-[#1B4237] to-[#162B28] border border-[#2A5349] px-6 sm:px-10 py-10 text-center shadow-lg">
            <div className="max-w-xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-[#F0B941] rounded-full" />
                <span className="text-[11px] font-mono font-bold tracking-widest text-[#F0B941] uppercase">
                  {isHindi ? 'फोटो संग्रह' : 'EXPLORE THE BEAUTY'}
                </span>
                <span className="w-6 h-[2px] bg-[#F0B941] rounded-full" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-white">
                {isHindi ? 'गैलरी देखें' : 'Visual Gallery'}
              </h2>
              <p className="text-xs sm:text-sm text-[#D3E2DE]">
                {isHindi
                  ? 'जौनसारी संस्कृति, पारंपरिक उत्सवों, चिकित्सा शिविरों और सामुदायिक आयोजनों की झलकियां।'
                  : 'Explore memorable moments of Jaunsari culture, traditional folk arts, healthcare camps, and community gatherings.'}
              </p>
              <div className="pt-2">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-mono font-bold text-[#162B28] bg-[#F0B941] hover:bg-[#F7C85C] transition-all shadow"
                >
                  <span>{isHindi ? 'गैलरी खोलें' : 'View Gallery'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
