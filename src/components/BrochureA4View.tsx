import React from 'react';
import { Printer, ArrowLeft, AlertTriangle } from 'lucide-react';
import {
  COURSE_INFO,
  COURSE_MODULES,
  TARGET_AUDIENCE,
  REQUIREMENTS,
  BENEFITS,
  PAYMENT_FLOW_STEPS,
} from '../data/courseData';
import {
  CourseArtwork,
  MozambiqueRibbon,
  PartnerLogoStrip,
  RedotPayLogo,
  BinanceLogo,
  MPesaLogo,
  EMolaLogo,
} from './BrandLogos';

interface BrochureA4ViewProps {
  onBackToSales: () => void;
}

export const BrochureA4View: React.FC<BrochureA4ViewProps> = ({ onBackToSales }) => {
  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-200/80 py-8 px-4 sm:px-6 print-only-container">
      {/* Screen-Only Toolbar */}
      <div className="no-print max-w-[210mm] mx-auto mb-6 rounded-2xl bg-[#07142B] text-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-[#FACC15] font-medium">
            Brochura Comercial Premium · Formato A4 Vertical · 5 Páginas
          </div>
          <p className="text-sm text-slate-200">
            Pronta para guardar como PDF ou imprimir diretamente para divulgação na Tutora Moçambique.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBackToSales}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Página de Vendas
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#F5B800] text-xs font-bold text-[#07142B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Exportar / Imprimir PDF
          </button>
        </div>
      </div>

      {/* 5 A4 Pages Stack */}
      <div className="flex flex-col items-center gap-8 print:gap-0">
        {/* ================= PÁGINA 1: CAPA COMERCIAL ================= */}
        <article className="a4-sheet bg-[#07142B] text-white rounded-xl shadow-lg flex flex-col justify-between p-10 sm:p-12">
          {/* Subtle architectural top bar */}
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
              <MozambiqueRibbon />
              <span>{COURSE_INFO.platform}</span>
              <span aria-hidden="true">·</span>
              <span>Apresentação Comercial</span>
            </div>
            <span className="font-mono text-xs text-[#FACC15] tabular-nums">01 / 05</span>
          </div>

          {/* Center Hero Composition */}
          <div className="my-auto py-8 space-y-8">
            <div className="space-y-4">
              <div className="text-sm font-semibold text-[#FACC15] tracking-wide">
                Formação Prática em Vídeo · 2 Módulos
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                {COURSE_INFO.brand}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-blue-100 leading-snug max-w-xl">
                {COURSE_INFO.title}
              </p>
              <div className="pt-2">
                <p className="text-base sm:text-lg font-bold text-[#FACC15]">
                  {COURSE_INFO.slogan}
                </p>
              </div>
            </div>

            {/* Official Course Visual */}
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0C1F40] aspect-video">
              <CourseArtwork />
            </div>

            {/* Key Offer Summary Strip */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/15">
              <div>
                <div className="text-xs text-slate-400">Formato</div>
                <div className="text-sm font-bold text-white mt-0.5">2 Módulos em Vídeo</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Plataforma</div>
                <div className="text-sm font-bold text-white mt-0.5">{COURSE_INFO.platform}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Investimento</div>
                <div className="font-mono text-base font-bold text-[#FACC15] mt-0.5 tabular-nums">
                  {COURSE_INFO.priceAmount} {COURSE_INFO.priceCurrency}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Partner Strip */}
          <div className="space-y-3 pt-4 border-t border-white/15">
            <div className="text-xs text-slate-300">
              Ferramentas e plataformas abordadas na formação
            </div>
            <PartnerLogoStrip variant="dark" compact />
          </div>
        </article>

        {/* ================= PÁGINA 2: APRESENTAÇÃO DO PRODUTO ================= */}
        <article className="a4-sheet bg-white text-[#07142B] rounded-xl shadow-lg flex flex-col justify-between p-10 sm:p-12">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <span className="text-xs font-bold tracking-tight text-[#07142B]">{COURSE_INFO.brand}</span>
            <span className="font-mono text-xs text-[#0057FF] tabular-nums">02 / 05</span>
          </div>

          <div className="my-auto py-6 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#0057FF]">01. Apresentação do Produto</div>
              <h2 className="text-3xl font-extrabold text-[#07142B] tracking-tight">
                O que é o Virtual Card Moz?
              </h2>
            </div>

            <div className="space-y-4 text-[15px] text-slate-700 leading-relaxed">
              {COURSE_INFO.presentation.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Visual Payment Flow Diagram */}
            <div className="rounded-2xl bg-[#07142B] text-white p-6 space-y-5">
              <div>
                <div className="text-xs font-medium text-[#FACC15]">Fluxo Demonstrado na Formação</div>
                <h3 className="text-lg font-bold text-white mt-1">
                  Percurso completo desde Moçambique até ao cartão virtual
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {PAYMENT_FLOW_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl bg-white/[0.06] border border-white/10 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#FACC15] tabular-nums">
                        Etapa {item.step}
                      </span>
                      <span className="text-blue-200">{item.platform}</span>
                    </div>
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Organized Platforms Summary */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#07142B]">
                Plataformas integradas nos procedimentos práticos
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                  <RedotPayLogo />
                  <span className="text-xs text-slate-500 text-right">Emissão e gestão do cartão virtual</span>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                  <BinanceLogo />
                  <span className="text-xs text-slate-500 text-right">Aquisição e envio de USDT</span>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                  <MPesaLogo />
                  <span className="text-xs text-slate-500 text-right">Carteira móvel em Moçambique</span>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                  <EMolaLogo />
                  <span className="text-xs text-slate-500 text-right">Carteira móvel em Moçambique</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
            <span>{COURSE_INFO.slogan}</span>
            <span>{COURSE_INFO.platform}</span>
          </div>
        </article>

        {/* ================= PÁGINA 3: O QUE VAIS APRENDER? (MÓDULOS 1 E 2) ================= */}
        <article className="a4-sheet bg-white text-[#07142B] rounded-xl shadow-lg flex flex-col justify-between p-10 sm:p-12">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <span className="text-xs font-bold tracking-tight text-[#07142B]">{COURSE_INFO.brand}</span>
            <span className="font-mono text-xs text-[#0057FF] tabular-nums">03 / 05</span>
          </div>

          <div className="my-auto py-5 space-y-7">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#0057FF]">02. Conteúdo Programático</div>
              <h2 className="text-3xl font-extrabold text-[#07142B] tracking-tight">
                O que vais aprender?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dois módulos práticos em vídeo com explicações passo a passo, do registo inicial até à confirmação de fundos no cartão.
              </p>
            </div>

            <div className="space-y-6">
              {COURSE_MODULES.map((mod, mIdx) => (
                <div
                  key={mod.id}
                  className={`rounded-2xl border p-6 space-y-4 ${
                    mIdx === 0
                      ? 'bg-[#F8FAFC] border-slate-200'
                      : 'bg-[#07142B] text-white border-[#07142B]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-current/15">
                    <div>
                      <div
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          mIdx === 0 ? 'text-[#0057FF]' : 'text-[#FACC15]'
                        }`}
                      >
                        {mod.code} · Aula Prática em Vídeo
                      </div>
                      <h3 className="text-lg font-extrabold tracking-tight mt-1">
                        {mod.fullTitle}
                      </h3>
                    </div>
                  </div>

                  <p className={`text-xs leading-relaxed ${mIdx === 0 ? 'text-slate-600' : 'text-slate-300'}`}>
                    {mod.intro}
                  </p>

                  <ul className="space-y-2.5">
                    {mod.topics.map((topic) => (
                      <li key={topic.id} className="flex items-baseline gap-3 text-sm leading-snug">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                            mIdx === 0 ? 'text-[#0057FF]' : 'text-[#FACC15]'
                          }`}
                        >
                          {topic.number}.
                        </span>
                        <span className={mIdx === 0 ? 'text-[#07142B] font-medium' : 'text-white font-medium'}>
                          {topic.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
            <span>{COURSE_INFO.slogan}</span>
            <span>{COURSE_INFO.platform}</span>
          </div>
        </article>

        {/* ================= PÁGINA 4: PARA QUEM É, REQUISITOS E BENEFÍCIOS ================= */}
        <article className="a4-sheet bg-white text-[#07142B] rounded-xl shadow-lg flex flex-col justify-between p-10 sm:p-12">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <span className="text-xs font-bold tracking-tight text-[#07142B]">{COURSE_INFO.brand}</span>
            <span className="font-mono text-xs text-[#0057FF] tabular-nums">04 / 05</span>
          </div>

          <div className="my-auto py-5 space-y-8">
            {/* Two-Column Upper Split: Público-Alvo & Requisitos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-[#0057FF]">03. Público-Alvo</div>
                  <h2 className="text-xl font-extrabold text-[#07142B] mt-1 tracking-tight">
                    Para quem é esta formação?
                  </h2>
                </div>
                <ul className="space-y-3">
                  {TARGET_AUDIENCE.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-2.5 text-[13px] text-slate-700 leading-relaxed">
                      <span className="font-mono text-xs font-bold text-[#0057FF] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-[#0057FF]">04. Preparação</div>
                  <h2 className="text-xl font-extrabold text-[#07142B] mt-1 tracking-tight">
                    O que vais precisar?
                  </h2>
                </div>
                <ul className="space-y-3">
                  {REQUIREMENTS.map((req, idx) => (
                    <li key={req.id} className="flex items-baseline gap-2.5 text-[13px] text-slate-700 leading-relaxed">
                      <span className="font-mono text-xs font-bold text-[#0057FF] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{req.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Block: Benefícios da Formação */}
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#0057FF]">05. Diferenciais</div>
                <h2 className="text-2xl font-extrabold text-[#07142B] mt-1 tracking-tight">
                  Benefícios da formação
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {BENEFITS.map((benefit, idx) => (
                  <div
                    key={benefit.number}
                    className={`rounded-xl border p-4 space-y-1 ${
                      idx === 4 ? 'sm:col-span-2 bg-[#07142B] text-white border-[#07142B]' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-[#F5B800] tabular-nums">
                      {benefit.number}.
                    </div>
                    <h3 className={`text-sm font-bold ${idx === 4 ? 'text-white' : 'text-[#07142B]'}`}>
                      {benefit.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${idx === 4 ? 'text-slate-300' : 'text-slate-600'}`}>
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
            <span>{COURSE_INFO.slogan}</span>
            <span>{COURSE_INFO.platform}</span>
          </div>
        </article>

        {/* ================= PÁGINA 5: INVESTIMENTO, MENSAGEM FINAL & NOTA IMPORTANTE ================= */}
        <article className="a4-sheet bg-[#07142B] text-white rounded-xl shadow-lg flex flex-col justify-between p-10 sm:p-12">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
              <MozambiqueRibbon />
              <span>{COURSE_INFO.brand}</span>
            </div>
            <span className="font-mono text-xs text-[#FACC15] tabular-nums">05 / 05</span>
          </div>

          <div className="my-auto py-8 space-y-10">
            {/* Investment Highlight Block */}
            <div className="rounded-2xl bg-[#0057FF] p-8 sm:p-10 space-y-5">
              <div className="text-xs font-semibold text-[#FACC15] tracking-wide">
                06. Investimento na Plataforma {COURSE_INFO.platform}
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-mono text-6xl font-extrabold text-white tabular-nums tracking-tight">
                  {COURSE_INFO.priceAmount}
                </span>
                <span className="text-2xl font-extrabold text-[#FACC15] tracking-tight">
                  {COURSE_INFO.priceCurrency}
                </span>
              </div>

              <p className="text-base text-blue-50 leading-relaxed max-w-lg">
                {COURSE_INFO.priceNote}
              </p>

              <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white">
                <span>2 Módulos em Vídeo</span>
                <span aria-hidden="true">·</span>
                <span>Passo a Passo no Smartphone</span>
                <span aria-hidden="true">·</span>
                <span>RedotPay · Binance · M-Pesa · e-Mola</span>
              </div>
            </div>

            {/* Final Motivational Brand Message */}
            <div className="space-y-4 px-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {COURSE_INFO.finalHeadline}
              </h2>
              <p className="text-base text-slate-200 leading-relaxed max-w-xl">
                {COURSE_INFO.finalMessage}
              </p>
              <div className="pt-3 flex items-center gap-3">
                <MozambiqueRibbon />
                <div>
                  <div className="text-sm font-extrabold text-white tracking-tight">
                    {COURSE_INFO.brand}
                  </div>
                  <div className="text-xs font-semibold text-[#FACC15]">
                    {COURSE_INFO.slogan}
                  </div>
                </div>
              </div>
            </div>

            {/* Nota Importante */}
            <div className="rounded-xl bg-white/[0.06] border border-white/15 p-5 flex items-start gap-3.5">
              <AlertTriangle className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-white">Nota importante</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {COURSE_INFO.disclaimer}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-slate-400">
            <span>Disponível na plataforma {COURSE_INFO.platform}</span>
            <span>{COURSE_INFO.brand}</span>
          </div>
        </article>
      </div>
    </div>
  );
};
