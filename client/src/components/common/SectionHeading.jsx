import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const SectionHeading = ({
  badge,
  badgeHindi,
  title,
  titleHindi,
  subtitle,
  subtitleHindi,
  align = 'center',
  className = '',
  light = false
}) => {
  const { isHindi } = useLanguage();

  const alignmentClasses = {
    center: 'text-center items-center',
    left: 'text-left items-start',
    right: 'text-right items-end'
  };

  return (
    <div className={`flex flex-col ${alignmentClasses[align]} mb-12 ${className}`}>
      {(badge || badgeHindi) && (
        <span className={`inline-flex items-center gap-2 px-3.5 py-1 mb-3 text-[11px] font-mono font-bold tracking-widest uppercase rounded-full ${
          light
            ? 'text-[#F0B941] bg-[#162B28]/80 border border-[#F0B941]/30'
            : 'text-[#C98A18] bg-[#F0B941]/12 border border-[#F0B941]/35'
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#F0B941]" />
          {isHindi ? badgeHindi || badge : badge}
        </span>
      )}

      <h2 className={`h2-title ${
        isHindi ? 'font-display-hi' : 'font-display-en'
      } ${light ? 'text-[#FCFBF7]' : 'text-[#162B28]'}`}>
        {isHindi ? titleHindi || title : title}
      </h2>

      {/* Muted Saffron Himalayan Divider */}
      <div className="w-12 h-0.5 bg-[#F0B941] my-4 rounded-full" />

      {(subtitle || subtitleHindi) && (
        <p className={`text-base md:text-lg max-w-2xl font-normal leading-relaxed ${
          light ? 'text-[#DCE7E4]' : 'text-[#5D6E6A]'
        }`}>
          {isHindi ? subtitleHindi || subtitle : subtitle}
        </p>
      )}
    </div>
  );
};
