import React, { useState } from 'react';
import { COURSE_IMAGE_URL } from '../data/courseData';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const RedotPayLogo: React.FC<LogoProps> = ({ className = '', variant = 'light' }) => {
  const textColor = variant === 'dark' ? '#FFFFFF' : '#07142B';
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="RedotPay">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#E11D48" />
        <path
          d="M11 23V10.5C11 9.67 11.67 9 12.5 9H17.8C20.67 9 22.8 10.95 22.8 13.75C22.8 16.55 20.67 18.5 17.8 18.5H14.5V23H11ZM14.5 15.4H17.4C18.65 15.4 19.4 14.72 19.4 13.75C19.4 12.78 18.65 12.1 17.4 12.1H14.5V15.4Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className="font-bold tracking-tight text-base whitespace-nowrap"
        style={{ fontFamily: 'var(--font-display)', color: textColor }}
      >
        RedotPay
      </span>
    </div>
  );
};

export const BinanceLogo: React.FC<LogoProps> = ({ className = '', variant = 'light' }) => {
  const textColor = variant === 'dark' ? '#FFFFFF' : '#07142B';
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="Binance">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#181A20" />
        <path
          d="M16 7L19.1 10.1L12.7 16.5L9.6 13.4L16 7ZM22.4 13.4L25.5 16.5L16 26L6.5 16.5L9.6 13.4L16 19.8L22.4 13.4ZM16 12.9L19.1 16L16 19.1L12.9 16L16 12.9Z"
          fill="#F3BA2F"
        />
      </svg>
      <span
        className="font-bold tracking-tight text-base whitespace-nowrap"
        style={{ fontFamily: 'var(--font-display)', color: textColor }}
      >
        Binance
      </span>
    </div>
  );
};

export const MPesaLogo: React.FC<LogoProps> = ({ className = '', variant = 'light' }) => {
  const textColor = variant === 'dark' ? '#FFFFFF' : '#07142B';
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="M-Pesa">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#E60000" />
        <rect x="9.5" y="6.5" width="11" height="19" rx="2" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M16.5 12.5L23.5 16L16.5 19.5V12.5Z" fill="#22C55E" />
        <circle cx="15" cy="22.5" r="1" fill="#FFFFFF" />
      </svg>
      <span
        className="font-bold tracking-tight text-base whitespace-nowrap"
        style={{ fontFamily: 'var(--font-display)', color: textColor }}
      >
        M-Pesa
      </span>
    </div>
  );
};

export const EMolaLogo: React.FC<LogoProps> = ({ className = '', variant = 'light' }) => {
  const textColor = variant === 'dark' ? '#FFFFFF' : '#07142B';
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="e-Mola">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#F97316" />
        <rect x="8.5" y="7" width="10" height="18" rx="2" stroke="#FFFFFF" strokeWidth="1.8" />
        <rect x="15.5" y="13.5" width="9" height="6.5" rx="1.4" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="13.5" cy="22" r="1" fill="#FFFFFF" />
      </svg>
      <span
        className="font-bold tracking-tight text-base whitespace-nowrap"
        style={{ fontFamily: 'var(--font-display)', color: textColor }}
      >
        e-Mola
      </span>
    </div>
  );
};

export const MozambiqueRibbon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`inline-flex items-center gap-2 select-none ${className}`} aria-label="Moçambique">
    <svg width="24" height="16" viewBox="0 0 24 16" fill="none" className="rounded-[2px] shrink-0" aria-hidden="true">
      <rect width="24" height="5" fill="#007168" />
      <rect y="5" width="24" height="0.8" fill="#FFFFFF" />
      <rect y="5.8" width="24" height="4.4" fill="#111827" />
      <rect y="10.2" width="24" height="0.8" fill="#FFFFFF" />
      <rect y="11" width="24" height="5" fill="#FCE100" />
      <path d="M0 0L9.5 8L0 16V0Z" fill="#D21034" />
      <path
        d="M3.3 5.7L3.8 7.2H5.4L4.1 8.1L4.6 9.6L3.3 8.7L2 9.6L2.5 8.1L1.2 7.2H2.8L3.3 5.7Z"
        fill="#FCE100"
      />
    </svg>
  </div>
);

export const PartnerLogoStrip: React.FC<{ variant?: 'light' | 'dark'; compact?: boolean }> = ({
  variant = 'light',
  compact = false,
}) => {
  const borderClass = variant === 'dark' ? 'border-white/12 bg-white/[0.04]' : 'border-slate-200 bg-white';
  const labelClass = variant === 'dark' ? 'text-slate-300' : 'text-slate-500';
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-4 ${compact ? 'gap-2.5' : 'gap-3'}`}>
      <div className={`flex flex-col justify-center gap-1 rounded-xl border ${borderClass} ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}>
        <RedotPayLogo variant={variant} />
        <span className={`text-xs ${labelClass}`}>Cartão Virtual</span>
      </div>
      <div className={`flex flex-col justify-center gap-1 rounded-xl border ${borderClass} ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}>
        <BinanceLogo variant={variant} />
        <span className={`text-xs ${labelClass}`}>Aquisição de USDT</span>
      </div>
      <div className={`flex flex-col justify-center gap-1 rounded-xl border ${borderClass} ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}>
        <MPesaLogo variant={variant} />
        <span className={`text-xs ${labelClass}`}>Carteira Móvel</span>
      </div>
      <div className={`flex flex-col justify-center gap-1 rounded-xl border ${borderClass} ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}>
        <EMolaLogo variant={variant} />
        <span className={`text-xs ${labelClass}`}>Carteira Móvel</span>
      </div>
    </div>
  );
};

export const CourseArtwork: React.FC<{ className?: string; alt?: string }> = ({
  className = '',
  alt = 'Virtual Card Moz — Curso Prático de Criação, Recargas e Transferências com RedotPay, M-Pesa e e-Mola',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#07142B] via-[#0B2A6B] to-[#0057FF] p-8 text-white flex flex-col justify-between aspect-video ${className}`}
      >
        <div className="flex items-center justify-between">
          <MozambiqueRibbon />
          <span className="text-xs font-mono text-[#FACC15]">TUTORA MOÇAMBIQUE</span>
        </div>
        <div>
          <p className="text-2xl font-bold tracking-tight">Virtual Card Moz</p>
          <p className="text-sm text-blue-100 mt-1">Conectando Moçambique com o Mundo!</p>
        </div>
        <div className="flex items-center gap-4">
          <RedotPayLogo variant="dark" />
          <MPesaLogo variant="dark" />
          <EMolaLogo variant="dark" />
        </div>
      </div>
    );
  }

  return (
    <img
      src={COURSE_IMAGE_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};
