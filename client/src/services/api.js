import {
  camps2023GalleryItems,
  archivalTableGalleryItem,
  historicalMedicalCamps
} from '../data/medicalCampsData';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const fallbackEvents = [
  {
    _id: 'evt-2023-ghanta-sammelan',
    title: 'Khat Bangaon Karmchari Milan & Samvad Sammelan',
    titleHindi: 'खत बणगाँव कर्मचारी मिलन एवं संवाद सम्मेलन',
    description:
      'Community dialogue and employee meet held at Gram Ghanta on 25 June 2023, featuring JBTWS Delhi outreach, calendar presentation, and coordination for local health support.',
    descriptionHindi:
      '25 जून 2023 को ग्राम घणता में आयोजित खत बणगाँव कर्मचारी मिलन एवं संवाद सम्मेलन, जिसमें समिति द्वारा जनसंवाद एवं स्वास्थ्य सहयोग पर चर्चा की गई।',
    category: 'Culture',
    date: '25 June 2023',
    year: '2023',
    location: 'Gram Ghanta, Khat Bangaon, Chakrata',
    image: '/assets/camps-2023/ghanta-sammelan-2023.jpg',
    status: 'published'
  },
  {
    _id: 'evt-2023-ghanta-med',
    title: 'Free Medicines & Sanitary Napkins Drive — Gram Ghanta',
    titleHindi: 'निःशुल्क दवा एवं सेनेटरी पैड वितरण — ग्राम घणता',
    description:
      'JBTWS Delhi delegation handed over essential medicines and sanitary napkins via Shri Chalda Maharaj Mandir Samiti to Mehrawana/Ghanta Health Sub-Centre for devotees and villagers.',
    descriptionHindi:
      '25 जून 2023 को श्री चालदा महाराज मंदिर समिति के माध्यम से मेहरावना/घणता स्वास्थ्य उप केंद्र को आवश्यक दवाइयां और सेनेटरी पैड उपलब्ध कराए गए।',
    category: 'Healthcare',
    date: '25 June 2023',
    year: '2023',
    location: 'Gram Ghanta (Mehrawana Health Centre), Chakrata',
    image: '/assets/camps-2023/ghanta-handover-2023.jpg',
    status: 'published'
  },
  {
    _id: 'evt-2023-dasau-med',
    title: 'Free Medicines & Sanitary Napkins Drive — Gram Dasau',
    titleHindi: 'निःशुल्क दवा एवं सेनेटरी पैड वितरण — ग्राम दसऊ',
    description:
      'Essential medicines and women’s sanitary napkins provided through Shri Chalda Mahasu Maharaj Temple Committee at Primary Health Centre, Dasau (Type I) for pilgrims and residents.',
    descriptionHindi:
      '9 जून 2023 को श्री चालदा महासू महाराज मंदिर समिति के माध्यम से प्राथमिक स्वास्थ्य केन्द्र दसऊ में श्रद्धालुओं व ग्रामीणों हेतु निःशुल्क दवाइयां उपलब्ध कराई गईं।',
    category: 'Healthcare',
    date: '9 June 2023',
    year: '2023',
    location: 'Gram Dasau (PHC Type I), Chakrata',
    image: '/assets/camps-2023/dasau-temple-handover-2023.jpg',
    status: 'published'
  },
  {
    _id: 'evt-2023-edu',
    title: 'Education Awareness & Classroom Support Drive',
    titleHindi: 'शिक्षा जागरूकता एवं कक्षा सहयोग अभियान',
    description:
      'Providing educational guidance, classroom learning tools, and career mentorship for students from Jaunsar-Bawar and Delhi NCR.',
    descriptionHindi:
      'दिल्ली एवं जौनसार-बावर के विद्यार्थियों को शैक्षणिक मार्गदर्शन, अध्ययन सामग्री और करियर मेंटरशिप प्रदान करने की पहल।',
    category: 'Education',
    date: '2023',
    year: '2023',
    location: 'Delhi & Jaunsar-Bawar',
    image: '/assets/education_classroom.jpg',
    status: 'published'
  },
  {
    _id: 'evt-2023-culture',
    title: 'Jaunsar-Bawar Cultural Heritage & Folk Dance Showcase',
    titleHindi: 'जौनसार-बावर सांस्कृतिक विरासत एवं लोक नृत्य उत्सव',
    description:
      'Celebrating traditional Harul folk dance, mountain attire, and community heritage with members across generations.',
    descriptionHindi:
      'हारुल लोक नृत्य, पारंपरिक वेशभूषा और पहाड़ी सांस्कृतिक धरोहर को समर्पित सामुदायिक उत्सव।',
    category: 'Culture',
    date: '2023',
    year: '2023',
    location: 'Delhi',
    image: '/assets/cultural_dance_1.jpg',
    status: 'published'
  },
  ...historicalMedicalCamps
    .filter((camp) => camp.year !== '2023')
    .map((camp) => ({
      _id: `evt-camp-${camp.year}`,
      title: `${camp.editionEn} — ${camp.locationEn}`,
      titleHindi: `${camp.editionHi} — ${camp.locationHi}`,
      description: camp.beneficiaries
        ? `${camp.typeEn} organized at ${camp.locationEn} in ${camp.year}, serving ${camp.beneficiariesDisplayEn} beneficiaries with free consultations and medicines.`
        : `${camp.typeEn} conducted across ${camp.locationEn} in ${camp.year} to deliver essential medical support.`,
      descriptionHindi: camp.beneficiaries
        ? `वर्ष ${camp.year} में ${camp.locationHi} में आयोजित ${camp.typeHi}, जिसमें ${camp.beneficiariesDisplayHi} लाभार्थियों को निःशुल्क चिकित्सा एवं दवा लाभ मिला।`
        : `वर्ष ${camp.year} में ${camp.locationHi} में संचालित ${camp.typeHi}।`,
      category: 'Healthcare',
      date: camp.year,
      year: camp.year,
      location: `${camp.locationEn}, Jaunsar-Bawar`,
      locationHindi: `${camp.locationHi}, जौनसार-बावर`,
      beneficiaries: camp.beneficiaries,
      beneficiariesDisplayEn: camp.beneficiariesDisplayEn,
      beneficiariesDisplayHi: camp.beneficiariesDisplayHi,
      image: camp.year === '2022' ? '/assets/camps-history-table-2007-2022.jpg' : '/assets/medical_camp.jpg',
      status: 'published'
    }))
];

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'API request failed');
  }
  return response.json();
};

export const api = {
  // Events
  getEvents: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/events`);
      const parsed = await handleResponse(res);
      if (parsed?.success && Array.isArray(parsed.data) && parsed.data.length > 0) {
        return parsed;
      }
      return { success: true, data: fallbackEvents };
    } catch (err) {
      console.warn('Backend API unavailable, using fallback data for Events:', err);
      return { success: true, data: fallbackEvents };
    }
  },

  getEventById: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/events/${id}`);
      return await handleResponse(res);
    } catch (err) {
      console.warn('Backend API unavailable:', err);
      return { success: false, message: err.message };
    }
  },

  // Gallery
  getGallery: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/gallery`);
      return await handleResponse(res);
    } catch (err) {
      console.warn('Backend API unavailable, using fallback data for Gallery:', err);
      return {
        success: true,
        data: [
          ...camps2023GalleryItems,
          {
            _id: 'gal-med-1',
            title: 'Free Medical Camp & Doctor Consultations',
            titleHindi: 'निःशुल्क चिकित्सा शिविर एवं डॉक्टर परामर्श',
            category: 'HEALTHCARE',
            year: '2023',
            image: '/assets/medical_camp.jpg',
            description: 'Specialist doctors and volunteers providing free health consultations, checkups and medicines.',
            descriptionHindi: 'विशेषज्ञ डॉक्टरों एवं स्वयंसेवकों द्वारा निःशुल्क स्वास्थ्य परामर्श, जांच एवं दवा वितरण।',
            location: 'Delhi'
          },
          {
            _id: 'gal-edu-1',
            title: 'Community Classroom Learning & Education Support',
            titleHindi: 'सामुदायिक कक्षा शिक्षण एवं शैक्षणिक सहयोग',
            category: 'EDUCATION',
            year: '2023',
            image: '/assets/education_classroom.jpg',
            description: 'Classroom learning environment and study materials provided to community children.',
            descriptionHindi: 'समुदाय के बच्चों के लिए कक्षा शिक्षण परिवेश एवं अध्ययन सामग्री का सहयोग।',
            location: 'Delhi'
          },
          {
            _id: 'gal-com-1',
            title: 'Community Celebration at Red Fort, Delhi',
            titleHindi: 'लाल किला, दिल्ली में सामुदायिक उत्सव',
            category: 'COMMUNITY',
            year: '2023',
            image: '/assets/banner_1.jpg',
            description: 'Gathering of Jaunsar-Bawar tribal community members in Delhi.',
            descriptionHindi: 'दिल्ली में जौनसार-बावर जनजातीय समुदाय के सदस्यों का मिलन समारोह।',
            location: 'Red Fort, Delhi'
          },
          {
            _id: 'gal-cul-1',
            title: 'Traditional Jaunsari Folk Dance & Music',
            titleHindi: 'पारंपरिक जौनसारी लोक नृत्य एवं संगीत',
            category: 'CULTURE',
            year: '2023',
            image: '/assets/banner_2.jpg',
            description: 'Cultural performance celebrating mountain folk traditions.',
            descriptionHindi: 'पहाड़ी लोक परंपराओं का उत्सव मनाता सांस्कृतिक नृत्य एवं संगीत प्रदर्शन।',
            location: 'Delhi'
          },
          {
            _id: 'gal-peo-1',
            title: 'Cultural Heritage Gathering & Traditional Attire',
            titleHindi: 'सांस्कृतिक धरोहर सम्मेलन एवं पारंपरिक वेशभूषा',
            category: 'PEOPLE',
            year: '2023',
            image: '/assets/banner_3.jpg',
            description: 'Community members in customary Jaunsari dress.',
            descriptionHindi: 'पारंपरिक जौनसारी वेशभूषा में समुदाय के सदस्यगण।',
            location: 'Delhi'
          },
          archivalTableGalleryItem
        ]
      };
    }
  },

  // Healthcare
  getHealthcarePrograms: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/healthcare`);
      return await handleResponse(res);
    } catch (err) {
      console.warn('Backend API unavailable:', err);
      return { success: true, data: [] };
    }
  },

  // Education
  getEducationPrograms: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/education`);
      return await handleResponse(res);
    } catch (err) {
      console.warn('Backend API unavailable:', err);
      return { success: true, data: [] };
    }
  },

  // Culture
  getCultureActivities: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/culture`);
      return await handleResponse(res);
    } catch (err) {
      console.warn('Backend API unavailable:', err);
      return { success: true, data: [] };
    }
  },

  // Calendar
  getCalendar: async (year = '2023') => {
    try {
      const res = await fetch(`${API_BASE_URL}/calendar/${year}`);
      return await handleResponse(res);
    } catch (err) {
      console.warn('Backend API unavailable:', err);
      return { success: true, data: null };
    }
  },

  // Form Submissions
  submitVolunteer: async (formData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/volunteers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      return await handleResponse(res);
    } catch (err) {
      // Simulate successful submission client-side if API server is not running
      return {
        success: true,
        message: 'Application recorded! (Demo Mode: Backend endpoint ready at /api/volunteers)'
      };
    }
  },

  submitContact: async (formData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      return await handleResponse(res);
    } catch (err) {
      return {
        success: true,
        message: 'Message received! (Demo Mode: Backend endpoint ready at /api/contact)'
      };
    }
  }
};
