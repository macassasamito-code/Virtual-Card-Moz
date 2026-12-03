import React, { useState } from 'react';
import { ArrowRight, FileText, Globe, Smartphone } from 'lucide-react';
import { COURSE_INFO } from './data/courseData';
import { CourseArtwork, MozambiqueRibbon, PartnerLogoStrip } from './components/BrandLogos';
import { InteractiveCardShowcase } from './components/InteractiveCardShowcase';
import { CurriculumSection } from './components/CurriculumSection';
import { AudienceAndChecklist } from './components/AudienceAndChecklist';
import { EnrollmentSection } from './components/EnrollmentSection';
import { BrochureA4View } from './components/BrochureA4View';

export default function App() {
  const [viewMode, setViewMode] = useState<'sales' | 'brochure'>('sales');

  const scrollToSection = (id: string) => {
    if (viewMode !== 'sales') {
      setViewMode('sales');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (viewMode === 'brochure') {
    return (
      <BrochureA4View
        onBackToSales={() => {
          setViewMode('sales');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#07142B]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-extrabold tracking-tight text-[#07142B] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Virtual Card Moz
          </a>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => scrollToSection('o-curso')}
              className="hover:text-[#07142B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              O Curso
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('modulos')}
              className="hover:text-[#07142B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Módulos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('para-quem')}
              className="hover:text-[#07142B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Para Quem
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('investimento')}
              className="hover:text-[#07142B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Investimento
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('investimento')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0057FF] hover:bg-[#0046D5] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inscrever-me · 290 MT
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        {/* ================= HERO SECTION ================= */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-6 space-y-12">
            {/* Mode Switcher Toolbar inside main content (never in Top Bar) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                <MozambiqueRibbon />
                <span className="font-semibold text-[#07142B]">{COURSE_INFO.platform}</span>
                <span aria-hidden="true">·</span>
                <span>Formação Prática em Vídeo</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#0057FF] tabular-nums">290 MT</span>
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-xl self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode('sales')}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-white text-[#07142B] shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Página de Vendas
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('brochure');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-slate-700 hover:text-[#07142B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#0057FF]" />
                  Brochura A4 (5 Páginas / PDF)
                </button>
              </div>
            </div>

            {/* Balanced 2-Column Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left: Value Proposition */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="text-sm font-bold text-[#0057FF] tracking-wide">
                    {COURSE_INFO.slogan}
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#07142B] leading-[1.06]">
                    Virtual Card Moz
                  </h1>

                  <p className="text-xl sm:text-2xl font-bold text-[#0C1F40] leading-snug max-w-xl">
                    {COURSE_INFO.title}
                  </p>

                  <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                    {COURSE_INFO.presentation[0]} Aprende passo a passo desde o registo na RedotPay até à aquisição de USDT na Binance com M-Pesa e e-Mola e transferência segura para o teu cartão virtual.
                  </p>
                </div>

                {/* Hero Actions */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => scrollToSection('investimento')}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0057FF] hover:bg-[#0046D5] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Garantir acesso por 290 Meticais
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('modulos')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#07142B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Explorar os 2 módulos
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-[#0057FF]" />
                      Acompanha pelo smartphone
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[#0057FF]" />
                      Pagamentos internacionais a partir de Moçambique
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Dominant Focal Visual (Attached Course Artwork) */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="rounded-2xl overflow-hidden bg-[#07142B] border border-slate-200 flex-1 flex flex-col justify-between">
                  <div className="relative flex-1 min-h-[260px] sm:min-h-[320px]">
                    <CourseArtwork className="lg:h-full" />
                  </div>
                  <div className="px-5 py-4 bg-[#07142B] text-white flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                    <div>
                      <div className="text-xs font-semibold text-[#FACC15]">
                        2 Módulos Práticos em Vídeo
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5">
                        Criação do cartão virtual · Recargas e transferências
                      </div>
                    </div>
                    <div className="font-mono text-sm font-bold text-white tabular-nums">
                      290 METICAIS
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Organized Partner Logos Row */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-500">
                Plataformas e carteiras abordadas na formação
              </div>
              <PartnerLogoStrip variant="light" />
            </div>
          </div>
        </section>

        {/* ================= APRESENTAÇÃO DO PRODUTO + SIMULADOR ================= */}
        <section id="o-curso" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-[1200px] mx-auto px-6 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-medium text-[#0057FF] tracking-wide">
                  Apresentação do Produto
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#07142B] tracking-tight">
                  Formação prática, clara e consciente para Moçambique
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base text-slate-600 leading-relaxed">
                {COURSE_INFO.presentation.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Interactive Virtual Card & 4-Step Flow Explorer */}
            <InteractiveCardShowcase />
          </div>
        </section>

        {/* ================= O QUE VAIS APRENDER (MÓDULOS 1 & 2) ================= */}
        <CurriculumSection />

        {/* ================= PARA QUEM É, REQUISITOS E BENEFÍCIOS ================= */}
        <AudienceAndChecklist />

        {/* ================= INVESTIMENTO, INSCRIÇÃO & NOTA IMPORTANTE ================= */}
        <EnrollmentSection
          onOpenBrochure={() => {
            setViewMode('brochure');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#040D1E] text-slate-300 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <MozambiqueRibbon />
              <span
                className="text-base font-bold text-white tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {COURSE_INFO.brand}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {COURSE_INFO.slogan} · Disponível na plataforma {COURSE_INFO.platform}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection('o-curso')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              O Curso
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('modulos')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Módulos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('investimento')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              290 Meticais
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('brochure');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#FACC15] hover:text-yellow-300 font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Brochura A4 (PDF)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
