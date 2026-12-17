import React, { useState, useEffect, useMemo } from 'react';
import { Calendar as CalendarIcon, MapPin, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from '../components/common/SectionHeading';
import { ImagePlaceholder } from '../components/common/ImagePlaceholder';
import { LightboxModal } from '../components/common/LightboxModal';
import { api } from '../services/api';

const YEAR_FILTERS = [
  { id: 'ALL', labelEn: 'All Years', labelHi: 'सभी वर्ष' },
  { id: '2023', labelEn: '2023', labelHi: '2023' },
  { id: '2020-2022', labelEn: '2020–2022', labelHi: '2020–2022' },
  { id: '2015-2019', labelEn: '2015–2019', labelHi: '2015–2019' },
  { id: '2010-2014', labelEn: '2010–2014', labelHi: '2010–2014' },
  { id: '2007-2009', labelEn: '2007–2009', labelHi: '2007–2009' }
];

const extractYear = (evt) => {
  if (evt.year) return String(evt.year);
  const match = String(evt.date || '').match(/\d{4}/);
  return match ? match[0] : '2023';
};

const matchesYearFilter = (yrStr, filterId) => {
  const y = Number(yrStr);
  if (filterId === 'ALL') return true;
  if (filterId === '2023') return y === 2023;
  if (filterId === '2020-2022') return y >= 2020 && y <= 2022;
  if (filterId === '2015-2019') return y >= 2015 && y <= 2019;
  if (filterId === '2010-2014') return y >= 2010 && y <= 2014;
  if (filterId === '2007-2009') return y >= 2007 && y <= 2009;
  return true;
};

export const Events = () => {
  const { isHindi } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeYearFilter, setActiveYearFilter] = useState('ALL');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEventsData = async () => {
      setLoading(true);
      const res = await api.getEvents();
      if (res.success && res.data) {
        setEvents(res.data);
      }
      setLoading(false);
    };
    fetchEventsData();
  }, []);

  const categories = ['All', 'Healthcare', 'Education', 'Culture', 'Environment'];

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const catMatch = activeCategory === 'All' || e.category === activeCategory;
      const yrMatch = matchesYearFilter(extractYear(e), activeYearFilter);
      return catMatch && yrMatch;
    });
  }, [events, activeCategory, activeYearFilter]);

  const groupedByYear = useMemo(() => {
    const map = new Map();
    filteredEvents.forEach((evt) => {
      const yr = extractYear(evt);
      if (!map.has(yr)) map.set(yr, []);
      map.get(yr).push(evt);
    });
    return Array.from(map.entries()).sort(([a], [b]) => Number(b) - Number(a));
  }, [filteredEvents]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      <SectionHeading
        badge="ORGANIZATIONAL EVENTS"
        badgeHindi="कार्यक्रम एवं आयोजन"
        title="Community Events & Programs"
        titleHindi="सामुदायिक कार्यक्रम एवं गतिविधियां"
        subtitle="Explore documented health camps, cultural festivals, educational drives, and community dialogues segregated by year (2007–2023)."
        subtitleHindi="वर्ष 2007 से 2023 तक के स्वास्थ्य शिविरों, सांस्कृतिक उत्सवों, शिक्षा अभियानों और संवाद सम्मेलनों का वर्षवार विवरण।"
      />

      {/* Year & Category Filters */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5D6E6A] mr-1 flex items-center gap-1">
            <CalendarIcon className="w-3.5 h-3.5 text-[#C98A18]" />
            {isHindi ? 'वर्ष:' : 'Year:'}
          </span>
          {YEAR_FILTERS.map((yf) => (
            <button
              key={yf.id}
              onClick={() => setActiveYearFilter(yf.id)}
              className={`px-4 py-1.5 text-xs font-mono font-bold rounded-full border transition-all ${
                activeYearFilter === yf.id
                  ? 'bg-[#C98A18] text-white border-[#C98A18] shadow'
                  : 'bg-[#F5F2EA] text-[#162B28] border-[#EAE5D8] hover:bg-[#EAE5D8]'
              }`}
            >
              {isHindi ? yf.labelHi : yf.labelEn}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all ${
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

      {/* Year-Segregated Event Sections */}
      {loading ? (
        <div className="text-center py-12 text-xs text-[#5D6E6A]">Loading events...</div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-12 text-xs text-[#5D6E6A]">
          {isHindi ? 'इस श्रेणी में कोई कार्यक्रम उपलब्ध नहीं है।' : 'No events available in this category yet.'}
        </div>
      ) : (
        <div className="space-y-12">
          {groupedByYear.map(([yr, yearEvents]) => (
            <section key={yr} className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#EAE5D8]">
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-[#162B28] text-[#F0B941] text-xs font-mono font-bold">
                    {yr}
                  </span>
                  <h3 className={`text-lg sm:text-xl font-bold text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                    {isHindi ? `वर्ष ${yr} के कार्यक्रम` : `${yr} Programs & Drives`}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#5D6E6A]">
                  {yearEvents.length} {isHindi ? 'आयोजन' : yearEvents.length === 1 ? 'event' : 'events'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {yearEvents.map((evt) => (
                  <div
                    key={evt._id}
                    onClick={() =>
                      setSelectedEvent({
                        title: evt.title,
                        titleHindi: evt.titleHindi,
                        category: evt.category,
                        year: yr,
                        image: evt.image && !evt.image.startsWith('/images/placeholders/') ? evt.image : undefined,
                        tag: `[EVENT: ${evt.title.toUpperCase()}]`,
                        description: evt.description,
                        descriptionHindi: evt.descriptionHindi,
                        location: isHindi ? evt.locationHindi || evt.location : evt.location
                      })
                    }
                    className="bg-white border border-[#EAE5D8] rounded-2xl overflow-hidden card-editorial flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      {evt.image && !evt.image.startsWith('/images/placeholders/') ? (
                        <div className="aspect-video bg-[#162B28] overflow-hidden relative">
                          <img
                            src={evt.image}
                            alt={isHindi ? evt.titleHindi : evt.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <ImagePlaceholder
                          tag={`[EVENT: ${evt.title.toUpperCase()}]`}
                          title={evt.title}
                          titleHindi={evt.titleHindi}
                          category={evt.category}
                          aspectRatio="aspect-video"
                        />
                      )}
                      <div className="p-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 text-[10px] uppercase font-bold text-[#1B4D3E] bg-[#F5F2EA] border border-[#EAE5D8] rounded-md">
                            {evt.category}
                          </span>
                          {evt.date && (
                            <span className="text-[11px] text-[#5D6E6A] flex items-center gap-1 font-mono">
                              <CalendarIcon className="w-3 h-3 text-[#1B4D3E]" />
                              {evt.date}
                            </span>
                          )}
                          {(evt.beneficiariesDisplayEn || evt.beneficiariesDisplayHi) && (
                            <span className="text-[11px] text-[#C98A18] flex items-center gap-1 font-mono font-semibold">
                              <Users className="w-3 h-3" />
                              {isHindi ? evt.beneficiariesDisplayHi : evt.beneficiariesDisplayEn}
                            </span>
                          )}
                        </div>

                        <h4 className={`h3-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                          {isHindi ? evt.titleHindi : evt.title}
                        </h4>

                        <p className="text-xs text-[#5D6E6A] leading-relaxed line-clamp-3">
                          {isHindi ? evt.descriptionHindi : evt.description}
                        </p>

                        <div className="pt-2 text-xs text-[#5D6E6A] flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#F0B941] shrink-0" />
                          <span>{isHindi ? evt.locationHindi || evt.location : evt.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <LightboxModal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        item={selectedEvent}
      />
    </div>
  );
};
