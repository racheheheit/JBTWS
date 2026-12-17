import React, { useState } from 'react';
import {
  Stethoscope,
  Pill,
  Eye,
  FileText,
  CheckCircle2,
  Calendar,
  MapPin,
  Users,
  HeartPulse,
  Camera
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/contentData';
import {
  historicalMedicalCamps,
  drive2023Phases,
  camps2023GalleryItems,
  archivalTableGalleryItem
} from '../data/medicalCampsData';
import { SectionHeading } from '../components/common/SectionHeading';
import { LightboxModal } from '../components/common/LightboxModal';

const YEAR_BUCKETS = [
  { id: 'ALL', labelEn: 'All Years (2007–2023)', labelHi: 'सभी वर्ष (2007–2023)' },
  { id: '2023', labelEn: '2023 (Special Drive)', labelHi: '2023 (विशेष अभियान)' },
  { id: '2020-2022', labelEn: '2020–2022', labelHi: '2020–2022' },
  { id: '2015-2019', labelEn: '2015–2019', labelHi: '2015–2019' },
  { id: '2010-2014', labelEn: '2010–2014', labelHi: '2010–2014' },
  { id: '2007-2009', labelEn: '2007–2009', labelHi: '2007–2009' }
];

const matchesBucket = (yearStr, bucket) => {
  const y = Number(yearStr);
  if (bucket === 'ALL') return true;
  if (bucket === '2023') return y === 2023;
  if (bucket === '2020-2022') return y >= 2020 && y <= 2022;
  if (bucket === '2015-2019') return y >= 2015 && y <= 2019;
  if (bucket === '2010-2014') return y >= 2010 && y <= 2014;
  if (bucket === '2007-2009') return y >= 2007 && y <= 2009;
  return true;
};

export const Healthcare = () => {
  const { isHindi } = useLanguage();
  const [selectedBucket, setSelectedBucket] = useState('ALL');
  const [lightboxList, setLightboxList] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (items, index = 0) => {
    setLightboxList(items);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setLightboxList([]);
  };

  const filteredCamps = historicalMedicalCamps.filter((c) =>
    matchesBucket(c.year, selectedBucket)
  );

  const healthcarePhotos2023 = camps2023GalleryItems.filter(
    (item) => item.category === 'HEALTHCARE'
  );

  const maxBeneficiaries = 3954; // Peak recorded camp: Dasau 2019

  const impactStats = [
    {
      icon: <Calendar className="w-5 h-5 text-[#F0B941]" />,
      value: '2007–2023',
      labelEn: '17 Years of Service',
      labelHi: '17 वर्षों की निरंतर सेवा'
    },
    {
      icon: <Users className="w-5 h-5 text-[#F0B941]" />,
      value: '33,924+',
      labelEn: 'Documented Beneficiaries',
      labelHi: 'पंजीकृत लाभार्थी (2007–2022)'
    },
    {
      icon: <HeartPulse className="w-5 h-5 text-[#F0B941]" />,
      value: '40+ Centres',
      labelEn: '2020–21 Multi-Centre Aid',
      labelHi: '2020–21 बहु-केंद्र सहायता'
    },
    {
      icon: <MapPin className="w-5 h-5 text-[#F0B941]" />,
      value: 'Dasau & Ghanta',
      labelEn: '2023 Chalda Pravas Drive',
      labelHi: '2023 चालदा प्रवास औषधि वितरण'
    }
  ];

  const healthServices = [
    {
      titleEn: 'Free Specialist Consultations',
      titleHi: 'निःशुल्क विशेषज्ञ डॉक्टर परामर्श',
      descEn:
        'Consultations with practicing medical specialists for general health, eye care, and blood pressure control.',
      descHi:
        'सामान्य स्वास्थ्य, नेत्र चिकित्सा और रक्तचाप नियंत्रण के लिए विशेषज्ञ डॉक्टरों द्वारा परामर्श।',
      icon: <Stethoscope className="w-5 h-5 text-[#1B4D3E]" />
    },
    {
      titleEn: 'Free Medicine Distribution',
      titleHi: 'मुफ्त आवश्यक दवा वितरण',
      descEn:
        'Distribution of prescribed medicines and women’s sanitary napkins free of charge during medical camps and temple health drives.',
      descHi:
        'चिकित्सा शिविरों एवं स्वास्थ्य केंद्रों पर मरीजों तथा श्रद्धालुओं को आवश्यक दवाओं और सेनेटरी नैपकिन का निःशुल्क वितरण।',
      icon: <Pill className="w-5 h-5 text-[#A83232]" />
    },
    {
      titleEn: 'Diagnostic Health Screenings',
      titleHi: 'स्वास्थ्य जांच एवं स्क्रीनिंग',
      descEn:
        'Diagnostic screenings covering blood pressure, eye vision testing, and basic health metrics.',
      descHi: 'रक्तचाप, दृष्टि परीक्षण और मौलिक स्वास्थ्य मानकों की जांच।',
      icon: <Eye className="w-5 h-5 text-[#C98A18]" />
    }
  ];

  const activeLightboxItem =
    lightboxIndex !== null && lightboxList[lightboxIndex]
      ? lightboxList[lightboxIndex]
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      <SectionHeading
        badge="HEALTHCARE INITIATIVES"
        badgeHindi="स्वास्थ्य सेवाएं"
        title="Healthcare for the Community"
        titleHindi="समुदाय के लिए निःशुल्क स्वास्थ्य सेवाएं"
        subtitle="Organizing free medical checkup camps, specialist doctor consultations, and medicine distribution across Jaunsar-Bawar and Delhi since 2007."
        subtitleHindi="वर्ष 2007 से जौनसार-बावर और दिल्ली में निःशुल्क चिकित्सा शिविर, विशेषज्ञ परामर्श और दवा वितरण अभियानों का निरंतर संचालन।"
      />

      {/* FEATURE SECTION: 17TH FREE MEDICAL CAMP */}
      <div className="bg-gradient-to-br from-[#162B28] to-[#1B3F36] border border-[#2A5349] text-[#FCFBF7] rounded-3xl p-8 md:p-12 shadow-xl space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#F0B941] bg-[#1B4D3E]/60 border border-[#F0B941]/30 rounded-full">
              {isHindi ? siteContent.medicalCamp17.tagHi : siteContent.medicalCamp17.tagEn}
            </span>

            <h2 className={`h2-title text-[#FCFBF7] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
              {isHindi ? siteContent.medicalCamp17.titleHi : siteContent.medicalCamp17.titleEn}
            </h2>

            <p className="text-sm sm:text-base text-[#DCE7E4] leading-relaxed">
              {isHindi ? siteContent.medicalCamp17.descHi : siteContent.medicalCamp17.descEn}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {(isHindi ? siteContent.medicalCamp17.pointsHi : siteContent.medicalCamp17.pointsEn).map(
                (pt, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#FCFBF7]">
                    <CheckCircle2 className="w-4 h-4 text-[#F0B941] shrink-0" />
                    <span>{pt}</span>
                  </div>
                )
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() =>
                  openLightbox(
                    [
                      {
                        title: '17th Free Medical Camp Doctor Consultations',
                        titleHindi: '17वां निःशुल्क चिकित्सा शिविर - डॉक्टर परामर्श',
                        category: 'Medical Camp Archive',
                        year: '2023',
                        image: '/assets/medical_camp.jpg',
                        description:
                          'Specialist doctors and volunteers providing health checkups, consultations, and distributing free medicines to children and community families during the JBTWS medical camp.',
                        descriptionHindi:
                          'जौनसार बावर जनजातीय कल्याण समिति, दिल्ली द्वारा आयोजित निःशुल्क चिकित्सा शिविर में विशेषज्ञ डॉक्टरों द्वारा बच्चों व जरूरतमंद परिवारों का स्वास्थ्य परीक्षण एवं दवा वितरण।',
                        location: 'Delhi'
                      },
                      camps2023GalleryItems[9],
                      camps2023GalleryItems[4]
                    ],
                    0
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold text-[#162B28] bg-[#F0B941] hover:bg-[#F7C85C] rounded-full transition-all shadow"
              >
                <FileText className="w-4 h-4" />
                <span>{isHindi ? 'शिविर पोस्टर एवं विवरण देखें' : 'View Camp Poster & Details'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              onClick={() =>
                openLightbox(
                  [
                    {
                      title: '17th Free Medical Camp Doctor Consultations',
                      titleHindi: '17वां निःशुल्क चिकित्सा शिविर - डॉक्टर परामर्श',
                      category: 'Medical Camp Archive',
                      year: '2023',
                      image: '/assets/medical_camp.jpg',
                      description:
                        'Specialist doctors and volunteers providing health checkups, consultations, and distributing free medicines to children and community families during the JBTWS medical camp.',
                      descriptionHindi:
                        'जौनसार बावर जनजातीय कल्याण समिति, दिल्ली द्वारा आयोजित निःशुल्क चिकित्सा शिविर में विशेषज्ञ डॉक्टरों द्वारा बच्चों व जरूरतमंद परिवारों का स्वास्थ्य परीक्षण एवं दवा वितरण।',
                      location: 'Delhi'
                    }
                  ],
                  0
                )
              }
              className="group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#F0B941]/40 shadow-xl hover:shadow-2xl transition-all duration-300 aspect-[4/3] bg-black/20"
            >
              <img
                src="/assets/medical_camp.jpg"
                alt="Free Medical Camp Checkup by JBTWS Doctors"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#162B28]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <span className="text-xs font-semibold text-[#162B28] bg-[#F0B941] px-3.5 py-1.5 rounded-full shadow">
                  {isHindi ? 'बड़ा चित्र देखें' : 'Click to View Full Photo'}
                </span>
              </div>
              <div className="absolute top-3 left-3 bg-[#162B28]/85 backdrop-blur-xs text-[#F0B941] text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border border-[#F0B941]/30">
                {isHindi ? 'चिकित्सा शिविर' : 'Free Medical Camp'}
              </div>
            </div>
          </div>
        </div>

        {/* Summary Impact Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#2A5349]">
          {impactStats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#122623]/70 border border-[#2A5349] rounded-2xl p-4 flex items-center gap-3"
            >
              <div className="p-2.5 rounded-xl bg-[#1B4D3E]/70 shrink-0">{stat.icon}</div>
              <div>
                <p className="text-base sm:text-lg font-serif font-bold text-[#FCFBF7] leading-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] text-[#B8CCC7]">
                  {isHindi ? stat.labelHi : stat.labelEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION: YEAR-BY-YEAR HISTORICAL CAMPS ARCHIVE (2007–2023) */}
      <section id="camp-history" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#C98A18] bg-[#F5F2EA] border border-[#EAE5D8] rounded-full inline-block">
              {isHindi ? 'वर्षवार शिविर अभिलेख (2007–2023)' : 'YEAR-WISE ARCHIVE (2007–2023)'}
            </span>
            <h3 className={`h2-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
              {isHindi
                ? 'पूर्व निःशुल्क स्वास्थ्य शिविर एवं लाभार्थी विवरण'
                : 'Previous Free Medical Camps by Year'}
            </h3>
            <p className="text-xs sm:text-sm text-[#5D6E6A] leading-relaxed">
              {isHindi
                ? 'वर्ष 2007 में बुल्हाड़ से आरंभ होकर जौनसार-बावर के विभिन्न क्षेत्रों में आयोजित वार्षिक स्वास्थ्य शिविरों एवं 2023 के विशेष औषधि वितरण का वर्षवार विवरण।'
                : 'Complete year-by-year record of JBTWS annual free medical camps across Jaunsar-Bawar starting from Bulhad (2007) through Lakhsyar (2022) and the 2023 Chalda Maharaj Pravas medicine drives.'}
            </p>
          </div>

          <button
            onClick={() => openLightbox([archivalTableGalleryItem], 0)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-[#162B28] bg-[#F5F2EA] hover:bg-[#EAE5D8] border border-[#D8C28B] rounded-full transition-colors self-start md:self-auto"
          >
            <FileText className="w-4 h-4 text-[#C98A18]" />
            <span>{isHindi ? 'मूल शिविर तालिका चित्र देखें' : 'View Archival Camp Table'}</span>
          </button>
        </div>

        {/* Year Range Segregator Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {YEAR_BUCKETS.map((bucket) => (
            <button
              key={bucket.id}
              onClick={() => setSelectedBucket(bucket.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all ${
                selectedBucket === bucket.id
                  ? 'bg-[#162B28] text-[#F0B941] border-[#F0B941]/40 shadow'
                  : 'bg-white text-[#5D6E6A] border-[#EAE5D8] hover:bg-[#F5F2EA]'
              }`}
            >
              {isHindi ? bucket.labelHi : bucket.labelEn}
            </button>
          ))}
        </div>

        {/* Segregated Year Table */}
        <div className="bg-white border border-[#EAE5D8] rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 bg-[#F5F2EA] border-b border-[#EAE5D8] flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-mono font-bold text-[#162B28] uppercase tracking-wider">
              {isHindi
                ? 'निःशुल्क स्वास्थ्य शिविर — वर्षवार सूची'
                : 'Free Medical Camps — Year-Wise Registry'}
            </h4>
            <span className="text-xs font-mono text-[#5D6E6A]">
              {isHindi
                ? `प्रदर्शित वर्ष: ${filteredCamps.length}`
                : `Showing ${filteredCamps.length} Year(s)`}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#FCFBF7] text-[#5D6E6A] font-mono text-[11px] uppercase tracking-wider border-b border-[#EAE5D8]">
                <tr>
                  <th className="px-6 py-3.5">{isHindi ? 'वर्ष' : 'Year'}</th>
                  <th className="px-6 py-3.5">{isHindi ? 'शिविर / स्थान' : 'Camp Location'}</th>
                  <th className="px-6 py-3.5">{isHindi ? 'संस्करण एवं स्वरूप' : 'Initiative'}</th>
                  <th className="px-6 py-3.5 text-right">{isHindi ? 'लाभार्थी सं०' : 'Beneficiaries'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE5D8]">
                {filteredCamps.map((camp) => {
                  const pct = camp.beneficiaries
                    ? Math.round((camp.beneficiaries / maxBeneficiaries) * 100)
                    : 0;
                  return (
                    <tr
                      key={camp.year}
                      className="hover:bg-[#FCF9F0] transition-colors align-middle"
                    >
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#162B28] text-[#F0B941] font-mono font-bold text-xs">
                          {camp.year}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-serif font-bold text-[#162B28]">
                          {isHindi ? camp.locationHi : camp.locationEn}
                        </div>
                        {camp.datesEn && (
                          <div className="text-[11px] text-[#5D6E6A] mt-0.5">
                            {isHindi ? camp.datesHi : camp.datesEn}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-[#1B4D3E] text-xs">
                          {isHindi ? camp.editionHi : camp.editionEn}
                        </div>
                        <div className="text-[11px] text-[#5D6E6A] mt-0.5">
                          {isHindi ? camp.typeHi : camp.typeEn}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {camp.beneficiaries ? (
                          <div className="inline-flex flex-col items-end gap-1 min-w-[110px]">
                            <span className="font-mono font-bold text-[#162B28]">
                              {isHindi ? camp.beneficiariesDisplayHi : camp.beneficiariesDisplayEn}
                            </span>
                            <div className="w-24 h-1.5 bg-[#EAE5D8] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#1B4D3E] rounded-full"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="inline-block px-2.5 py-1 rounded-md bg-[#F5F2EA] border border-[#EAE5D8] text-[11px] font-mono text-[#5D6E6A]">
                            {isHindi ? camp.beneficiariesDisplayHi : camp.beneficiariesDisplayEn}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-3.5 bg-[#F5F2EA]/70 border-t border-[#EAE5D8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D6E6A]">
            <span>
              {isHindi
                ? 'वर्ष 2020 एवं 2021 में महामारी परिस्थितियों के कारण 16 व 25/30 केन्द्रों पर विकेंद्रीकृत सहायता दी गई।'
                : 'In 2020 and 2021, decentralized medical support was extended across 16 and 25/30 centres respectively.'}
            </span>
            <span className="font-mono font-semibold text-[#1B4D3E]">
              {isHindi ? 'कुल दर्ज लाभार्थी (2007–2022): 33,924' : 'Total Recorded (2007–2022): 33,924'}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION: 2023 CHALDA MAHARAJ PRAVAS MEDICINE & SANITARY PAD DRIVE */}
      <section id="drive-2023" className="space-y-8 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#1B4D3E] bg-[#F5F2EA] border border-[#EAE5D8] rounded-full inline-block">
            {isHindi ? 'वर्ष 2023 • विशेष स्वास्थ्य अभियान' : 'YEAR 2023 • SPECIAL HEALTHCARE DRIVE'}
          </span>
          <h3 className={`h2-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
            {isHindi
              ? 'चालदा महाराज प्रवास स्थल (दसऊ एवं घणता) पर निःशुल्क दवा वितरण'
              : '2023 Free Medicines & Sanitary Pads at Chalda Maharaj Pravas'}
          </h3>
          <p className="text-xs sm:text-sm text-[#5D6E6A] leading-relaxed">
            {isHindi
              ? 'वर्ष 2023 में एक शिविर के स्थान पर श्री चालदा महासू महाराज के प्रवास स्थलों—दसऊ (9 जून) एवं घणता (25 जून)—पर मंदिर समितियों के माध्यम से स्वास्थ्य केंद्रों को आवश्यक दवाइयां एवं सेनेटरी पैड सौंपे गए ताकि श्रद्धालुओं व ग्रामीणों को निरंतर लाभ मिल सके।'
              : 'In June 2023, instead of a single two-day camp, JBTWS Delhi delivered comprehensive medicines and women’s sanitary napkins via temple committees to the health centres at Dasau (9 June) and Ghanta (25 June), where Shri Chalda Mahasu Maharaj was residing.'}
          </p>
        </div>

        {/* Two Phases Grid: Dasau (9 June) & Ghanta (25 June) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {drive2023Phases.map((phase) => (
            <div
              key={phase.id}
              className="bg-white border border-[#EAE5D8] rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#162B28] overflow-hidden relative">
                <img
                  src={phase.image}
                  alt={phase.villageEn}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#162B28]/90 text-[#F0B941] text-[11px] font-mono font-bold border border-[#F0B941]/30">
                  {isHindi ? phase.dateHi : phase.dateEn}
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className={`h3-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                    {isHindi ? phase.villageHi : phase.villageEn}
                  </h4>
                  <p className="text-xs font-semibold text-[#1B4D3E]">
                    {isHindi ? phase.centreHi : phase.centreEn}
                  </p>
                  <p className="text-xs text-[#5D6E6A] leading-relaxed">
                    {isHindi ? phase.summaryHi : phase.summaryEn}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2023 Photo & Press Archive Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-mono font-bold text-[#162B28] uppercase tracking-wider flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#C98A18]" />
              <span>
                {isHindi
                  ? '2023 अभियान के छायाचित्र, बैनर एवं समाचार कतरनें'
                  : '2023 Field Photos, Banners & Press Clippings'}
              </span>
            </h4>
            <span className="text-xs font-mono text-[#5D6E6A]">
              {healthcarePhotos2023.length} {isHindi ? 'दस्तावेज़' : 'items'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {healthcarePhotos2023.map((photo, idx) => (
              <div
                key={photo._id}
                onClick={() => openLightbox(healthcarePhotos2023, idx)}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#EAE5D8] bg-[#162B28] aspect-[4/3] shadow-xs hover:shadow-lg transition-all"
              >
                <img
                  src={photo.image}
                  alt={isHindi ? photo.titleHindi : photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10201E]/90 via-[#10201E]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <span className="text-[10px] font-mono text-[#F0B941] uppercase">2023</span>
                  <p className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                    {isHindi ? photo.titleHindi : photo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className={`h2-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
            {isHindi ? 'स्वास्थ्य शिविर सेवाएं' : 'Key Medical Services Offered'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {healthServices.map((srv, idx) => (
            <div key={idx} className="bg-white border border-[#EAE5D8] rounded-2xl p-6 card-editorial space-y-3">
              <div className="p-2.5 rounded-xl bg-[#F5F2EA] border border-[#EAE5D8] w-fit">{srv.icon}</div>
              <h4 className={`h3-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                {isHindi ? srv.titleHi : srv.titleEn}
              </h4>
              <p className="text-xs text-[#5D6E6A] leading-relaxed">
                {isHindi ? srv.descHi : srv.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>

      <LightboxModal
        isOpen={lightboxIndex !== null}
        onClose={closeLightbox}
        item={activeLightboxItem}
        onNext={
          lightboxIndex !== null && lightboxIndex < lightboxList.length - 1
            ? () => setLightboxIndex(lightboxIndex + 1)
            : null
        }
        onPrev={
          lightboxIndex !== null && lightboxIndex > 0
            ? () => setLightboxIndex(lightboxIndex - 1)
            : null
        }
      />
    </div>
  );
};
