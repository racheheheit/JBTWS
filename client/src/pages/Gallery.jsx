import React, { useState, useEffect, useMemo } from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from '../components/common/SectionHeading';
import { ImagePlaceholder } from '../components/common/ImagePlaceholder';
import { LightboxModal } from '../components/common/LightboxModal';
import { api } from '../services/api';

export const Gallery = () => {
  const { isHindi } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeYear, setActiveYear] = useState('ALL');
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      const res = await api.getGallery();
      if (res.success && res.data) {
        setGalleryItems(res.data);
      }
      setLoading(false);
    };
    fetchGallery();
  }, []);

  const categories = [
    'ALL',
    'HEALTHCARE',
    'COMMUNITY',
    'CULTURE',
    'EDUCATION',
    'PEOPLE',
    'FESTIVALS',
    'TEMPLES'
  ];

  const availableYears = useMemo(() => {
    const yearSet = new Set(
      galleryItems.map((item) => String(item.year || '2023'))
    );
    return ['ALL', ...Array.from(yearSet).sort((a, b) => Number(b) - Number(a))];
  }, [galleryItems]);

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      const itemYear = String(item.year || '2023');
      const matchesCat = activeCategory === 'ALL' || item.category === activeCategory;
      const matchesYear = activeYear === 'ALL' || itemYear === activeYear;
      return matchesCat && matchesYear;
    });
  }, [galleryItems, activeCategory, activeYear]);

  // Group filtered items by year (descending) while keeping global flat index for Lightbox navigation
  const groupedByYear = useMemo(() => {
    const groups = new Map();
    filteredItems.forEach((item, flatIdx) => {
      const yr = String(item.year || '2023');
      if (!groups.has(yr)) groups.set(yr, []);
      groups.get(yr).push({ item, flatIdx });
    });
    return Array.from(groups.entries()).sort(
      ([yrA], [yrB]) => Number(yrB) - Number(yrA)
    );
  }, [filteredItems]);

  const currentSelectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  const handleNext = () => {
    if (selectedIndex !== null && selectedIndex < filteredItems.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  const handlePrev = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const getYearHeading = (yr) => {
    if (yr === '2023') {
      return isHindi
        ? '2023 — स्वास्थ्य अभियान, प्रवास औषधि वितरण एवं सामुदायिक चित्र'
        : '2023 — Chalda Maharaj Pravas Medicine Drive & Community Archive';
    }
    if (yr === '2022') {
      return isHindi
        ? '2007–2022 — पूर्व निःशुल्क स्वास्थ्य शिविर अभिलेख'
        : '2007–2022 — Historical Free Medical Camps Record';
    }
    return isHindi ? `वर्ष ${yr} संग्रह` : `Year ${yr} Archive`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      <SectionHeading
        badge="PHOTO ARCHIVE"
        badgeHindi="फोटो संग्रह"
        title="Jaunsar-Bawar Visual Gallery"
        titleHindi="जौनसार-बावर फोटो एवं दस्तावेज़ गैलरी"
        subtitle="Documented photographs of traditional temples, folk heritage, medical camps, press clippings, classroom support, and community gatherings segregated by year."
        subtitleHindi="मंदिरों, लोक नृत्यों, स्वास्थ्य शिविरों, समाचार कतरनों, कक्षाओं और सामुदायिक आयोजनों का वर्षवार सचित्र संग्रह।"
      />

      {/* Year & Category Filters */}
      <div className="space-y-4">
        {/* Year Segregation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5D6E6A] mr-1 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#C98A18]" />
            {isHindi ? 'वर्ष:' : 'Year:'}
          </span>
          {availableYears.map((yr) => (
            <button
              key={yr}
              onClick={() => {
                setActiveYear(yr);
                setSelectedIndex(null);
              }}
              className={`px-4 py-1.5 text-xs font-mono font-bold rounded-full border transition-all ${
                activeYear === yr
                  ? 'bg-[#C98A18] text-white border-[#C98A18] shadow'
                  : 'bg-[#F5F2EA] text-[#162B28] border-[#EAE5D8] hover:bg-[#EAE5D8]'
              }`}
            >
              {yr === 'ALL'
                ? isHindi
                  ? 'सभी वर्ष'
                  : 'ALL YEARS'
                : yr === '2022'
                  ? '2007–2022'
                  : yr}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeCategory === cat
                  ? 'bg-[#162B28] text-[#F0B941] border-[#F0B941]/40 shadow'
                  : 'bg-white text-[#5D6E6A] border-[#EAE5D8] hover:bg-[#F5F2EA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Year-Segregated Sections */}
      {loading ? (
        <div className="text-center py-12 text-xs text-[#5D6E6A]">Loading gallery...</div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-12 text-xs text-[#5D6E6A]">
          {isHindi
            ? 'इस वर्ष या श्रेणी में कोई चित्र उपलब्ध नहीं है।'
            : 'No gallery items available for the selected year and category.'}
        </div>
      ) : (
        <div className="space-y-12">
          {groupedByYear.map(([yr, entries]) => (
            <section key={yr} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE5D8]">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#162B28] text-[#F0B941] text-xs font-mono font-bold">
                    {yr === '2022' ? '2007–2022' : yr}
                  </span>
                  <h3 className={`text-lg sm:text-xl font-bold text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                    {getYearHeading(yr)}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#5D6E6A]">
                  {entries.length} {isHindi ? 'चित्र' : entries.length === 1 ? 'photo' : 'photos'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {entries.map(({ item, flatIdx }) =>
                  item.image ? (
                    <div
                      key={item._id || flatIdx}
                      onClick={() => setSelectedIndex(flatIdx)}
                      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#EAE5D8] shadow-xs hover:shadow-xl transition-all duration-300 aspect-[4/3] bg-[#162B28]"
                    >
                      <img
                        src={item.image}
                        alt={isHindi ? item.titleHindi || item.title : item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#162B28]/85 border border-[#F0B941]/30 text-[10px] font-mono font-bold text-[#F0B941]">
                        {item.year || '2023'}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#10201E]/90 via-[#10201E]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#F0B941]">
                          {item.category}
                        </span>
                        <h4 className="text-sm font-bold text-white leading-snug">
                          {isHindi ? item.titleHindi || item.title : item.title}
                        </h4>
                      </div>
                    </div>
                  ) : (
                    <ImagePlaceholder
                      key={item._id || flatIdx}
                      tag={`[GALLERY: ${item.category}]`}
                      title={item.title}
                      titleHindi={item.titleHindi}
                      category={item.category}
                      aspectRatio="aspect-[4/3]"
                      showViewBtn={true}
                      onClick={() => setSelectedIndex(flatIdx)}
                    />
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={selectedIndex !== null}
        onClose={() => setSelectedIndex(null)}
        item={currentSelectedItem}
        onNext={selectedIndex < filteredItems.length - 1 ? handleNext : null}
        onPrev={selectedIndex > 0 ? handlePrev : null}
      />
    </div>
  );
};
