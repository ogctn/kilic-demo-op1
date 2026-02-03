import React from 'react';

interface SectionTitleProps {
  badge?: string;
  title: React.ReactNode;
  subtitle: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ badge, title, subtitle }) => {
  return (
    <div className="text-center mb-12">
      {badge && (
        <span className="inline-block bg-sky-100 text-sky-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionTitle;
