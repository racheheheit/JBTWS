import React from 'react';
import { Building2, QrCode, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from '../components/common/SectionHeading';

export const Donate = () => {
  const { isHindi } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      <SectionHeading
        badge="SUPPORT OUR CAUSE"
        badgeHindi="सहयोग एवं दान"
        title="Support Community Welfare & Culture"
        titleHindi="सामुदायिक कल्याण एवं सांस्कृतिक संरक्षण हेतु सहयोग"
        subtitle="Your contributions empower free medical camps, student educational support, cleanliness drives, and cultural heritage preservation."
        subtitleHindi="आपका सहयोग निःशुल्क स्वास्थ्य शिविरों, छात्र सहायता और सांस्कृतिक विरासत के संरक्षण को बल देता है।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Bank Transfer Card */}
        <div className="lg:col-span-6 bg-white border border-[#EAE5D8] rounded-3xl p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-[#EAE5D8] pb-4">
            <div className="p-3 bg-[#F5F2EA] text-[#A83232] rounded-xl border border-[#EAE5D8]">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`h3-title text-[#162B28] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                {isHindi ? 'बैंक ट्रांसफर विवरण' : 'Direct Bank Transfer'}
              </h3>
              <p className="text-xs text-[#5D6E6A]">Official Organizational Bank Account</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 bg-[#F5F2EA] border border-[#EAE5D8] rounded-xl space-y-2 font-mono text-[#2F3D3A]">
              <div className="flex justify-between">
                <span className="text-[#5D6E6A]">Account Name:</span>
                <span className="font-bold text-[#162B28]">Jaunsar Bawar Janjatiya Kalyan Samiti</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5D6E6A]">Bank Name:</span>
                <span className="font-bold text-[#162B28]">[Bank Name to be configured]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5D6E6A]">Account No:</span>
                <span className="font-bold text-[#162B28]">[Account No to be configured]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5D6E6A]">IFSC Code:</span>
                <span className="font-bold text-[#162B28]">[IFSC to be configured]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5D6E6A]">Branch:</span>
                <span className="font-bold text-[#162B28]">Delhi</span>
              </div>
            </div>

            <p className="text-[11px] text-[#5D6E6A] italic">
              {isHindi
                ? "* आधिकारिक बैंक विवरण स्रोत दस्तावेज़ सत्यापन के पश्चात अद्यतन किए जाएंगे।"
                : "* Official account numbers will be populated upon confirmation with committee treasurers."}
            </p>
          </div>
        </div>

        {/* UPI Card */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#162B28] to-[#1B3F36] text-[#FCFBF7] rounded-3xl p-8 border border-[#2A5349] space-y-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-[#DCE7E4]/20 pb-4">
            <div className="p-3 bg-[#1B4D3E]/60 border border-[#F0B941]/30 text-[#F0B941] rounded-xl">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`h3-title text-[#F0B941] ${isHindi ? 'font-display-hi' : 'font-display-en'}`}>
                {isHindi ? 'UPI एवं क्यूआर कोड भुगतान' : 'UPI & Instant Gateway'}
              </h3>
              <p className="text-xs text-[#DCE7E4]">Digital UPI Transfer Config</p>
            </div>
          </div>

          <div className="p-6 bg-[#142724] border border-[#2A5349] rounded-2xl text-center space-y-3">
            <div className="w-24 h-24 bg-[#1B4D3E]/30 border-2 border-dashed border-[#F0B941]/50 rounded-xl mx-auto flex items-center justify-center text-[#F0B941] text-xs font-mono">
              [UPI QR CODE]
            </div>
            <p className="text-xs font-mono text-[#F0B941]">
              UPI ID: [organization-vpa@upi]
            </p>
            <p className="text-[11px] text-[#DCE7E4]">
              Supports Google Pay, PhonePe, Paytm, and BHIM UPI
            </p>
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs text-[#F0B941]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>100% transparent organizational welfare fund routing.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
