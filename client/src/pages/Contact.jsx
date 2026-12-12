import React, { useState } from 'react';
import { Mail, MapPin, Globe, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { siteContent } from '../data/contentData';
import { SectionHeading } from '../components/common/SectionHeading';
import { api } from '../services/api';

export const Contact = () => {
  const { isHindi } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, msg: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, msg: '' });

    const res = await api.submitContact(formData);
    if (res.success) {
      setStatus({ loading: false, success: true, msg: res.message || 'Message sent successfully!' });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } else {
      setStatus({ loading: false, success: false, msg: res.message || 'Failed to send.' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      <SectionHeading
        badge="GET IN TOUCH"
        badgeHindi="संपर्क करें"
        title="Contact Us"
        titleHindi="समिति से संपर्क करें"
        subtitle="Reach out for community inquiries, healthcare camp details, cultural participation, or organizational support."
        subtitleHindi="सामुदायिक पूछताछ, स्वास्थ्य शिविरों, सांस्कृतिक भागीदारी या सहयोग के लिए संपर्क करें।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#162B28] to-[#1B3F36] text-[#FCFBF7] rounded-3xl p-8 border border-[#2A5349] space-y-6 shadow-xl">
          <h3 className={`h3-title text-[#F0B941] border-b border-[#DCE7E4]/20 pb-4 ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
            {isHindi ? 'कार्यालय संपर्क जानकारी' : 'Official Contact Information'}
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#F0B941] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#DCE7E4]/70 block font-semibold">Location / Headquarters:</span>
                <p className="text-[#FCFBF7]">{siteContent.org.contactLocation}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#F0B941] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#DCE7E4]/70 block font-semibold">Official Email:</span>
                <a href={`mailto:${siteContent.org.contactEmail}`} className="text-[#FCFBF7] hover:text-[#F0B941] transition-colors">{siteContent.org.contactEmail}</a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#F0B941] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#DCE7E4]/70 block font-semibold">Official Facebook:</span>
                <a
                  href="https://www.facebook.com/jbtws.delhi.750"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F0B941] hover:underline"
                >
                  facebook.com/jbtws.delhi.750
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#F0B941] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#DCE7E4]/70 block font-semibold">Native Region Connection:</span>
                <p className="text-[#FCFBF7]">{siteContent.org.nativeRegion}</p>
              </div>
            </div>
          </div>

          {/* Interactive Headquarters Map */}
          <div className="pt-4 space-y-3">

            <div className="w-full overflow-hidden rounded-2xl border border-[#2A5349] bg-[#142724]">

              <iframe
                title="JBTWS Delhi Headquarters Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  siteContent.org.contactLocation
                )}&z=16&output=embed`}
                width="100%"
                height="240"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                siteContent.org.contactLocation
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#F0B941] hover:text-[#F7C85C] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              {isHindi ? 'गूगल मैप पर दिशा-निर्देश देखें' : 'Get Directions on Google Maps'}
            </a>

          </div>

        </div> {/* Closing Contact Details Card */}

        {/* Contact Message Form */}
        <div className="lg:col-span-7 bg-white border border-[#EAE5D8] rounded-3xl p-8 shadow-xs">
          <h3 className={`h3-title text-[#162B28] mb-6 ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
            {isHindi ? 'संदेश भेजें' : 'Send a Direct Message'}
          </h3>

          {status.success && (
            <div className="mb-6 p-4 bg-[#F5F2EA] border border-[#EAE5D8] rounded-xl text-[#162B28] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] shrink-0" />
              <span>{status.msg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-[#2F3D3A] mb-1">
                {isHindi ? 'पूरा नाम *' : 'Your Name *'}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FCFBF7] border border-[#EAE5D8] rounded-xl focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
                placeholder="Enter full name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-[#2F3D3A] mb-1">
                  {isHindi ? 'ईमेल *' : 'Email Address *'}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FCFBF7] border border-[#EAE5D8] rounded-xl focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#2F3D3A] mb-1">
                  {isHindi ? 'फोन नंबर' : 'Phone Number'}
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FCFBF7] border border-[#EAE5D8] rounded-xl focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#2F3D3A] mb-1">
                {isHindi ? 'संदेश *' : 'Your Message *'}
              </label>
              <textarea
                rows={5}
                required
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FCFBF7] border border-[#EAE5D8] rounded-xl focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
                placeholder="Write your inquiry or message here..."
              />
            </div>

            <button
              type="submit"
              disabled={status.loading}
              className="w-full py-3 px-6 text-xs font-bold text-[#162B28] bg-[#F0B941] hover:bg-[#F7C85C] rounded-full transition-all flex items-center justify-center gap-2 shadow"
            >
              <Send className="w-4 h-4" />
              <span>{status.loading ? 'Sending...' : (isHindi ? 'संदेश भेजें' : 'Send Message')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};