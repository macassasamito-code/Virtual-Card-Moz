import React, { useState } from 'react';
import { Eye, EyeOff, RotateCw, ArrowRight, ShieldCheck, Globe } from 'lucide-react';
import { PAYMENT_FLOW_STEPS } from '../data/courseData';
import { MozambiqueRibbon, RedotPayLogo } from './BrandLogos';

export const InteractiveCardShowcase: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showDigits, setShowDigits] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const currentFlow = PAYMENT_FLOW_STEPS[activeStep];

  return (
    <div className="rounded-2xl bg-[#07142B] text-white border border-white/10 p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Interactive 3D Virtual Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[380px] perspective-1200">
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              aria-label="Virar cartão virtual de demonstração"
              className={`relative w-full aspect-[1.586/1] cursor-pointer preserve-3d transition-transform duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] rounded-2xl ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-gradient-to-br from-[#0E2A66] via-[#0057FF] to-[#07142B] p-6 flex flex-col justify-between border border-white/15">
                {/* Subtle world grid graphic */}
                <svg
                  className="absolute right-0 top-0 w-52 h-52 opacity-15 pointer-events-none"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="140" cy="60" r="85" stroke="#FFFFFF" strokeWidth="1" />
                  <circle cx="140" cy="60" r="55" stroke="#FACC15" strokeWidth="1" />
                  <ellipse cx="140" cy="60" rx="85" ry="30" stroke="#FFFFFF" strokeWidth="1" />
                  <ellipse cx="140" cy="60" rx="30" ry="85" stroke="#FFFFFF" strokeWidth="1" />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <RedotPayLogo variant="dark" />
                  <div className="flex items-center gap-2">
                    <MozambiqueRibbon />
                    {/* Contactless icon */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M8.5 8.5C10.5 10.5 10.5 13.5 8.5 15.5" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M12 6C15.3 9.3 15.3 14.7 12 18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M15.5 3.5C20.2 8.2 20.2 15.8 15.5 20.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
                    </svg>
                  </div>
                </div>

                <div className="relative z-10 flex items-center gap-4 my-2">
                  {/* Metallic EMV Chip */}
                  <div className="w-11 h-8 rounded-md bg-gradient-to-br from-[#FCE100] via-[#F5B800] to-[#B47B00] border border-yellow-200/40 relative overflow-hidden">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-[#07142B]/30" />
                    <div className="absolute inset-y-0 left-1/3 w-px bg-[#07142B]/30" />
                    <div className="absolute inset-y-0 right-1/3 w-px bg-[#07142B]/30" />
                  </div>
                  <div className="text-xs text-blue-100/80 font-medium tracking-wide">
                    VIRTUAL CARD MOZ
                  </div>
                </div>

                <div className="relative z-10 space-y-2">
                  <div className="font-mono text-base sm:text-lg tracking-[0.16em] text-white tabular-nums">
                    {showDigits ? '5392  4810  0258  7419' : '5392  ••••  ••••  7419'}
                  </div>
                  <div className="flex items-end justify-between text-xs text-blue-100/90">
                    <div>
                      <div className="text-[10px] text-blue-200/70">TITULAR MODELO</div>
                      <div className="font-medium tracking-wide text-white mt-0.5">ALUNO TUTORA MZ</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="text-[10px] text-blue-200/70">VAL</div>
                        <div className="font-mono tabular-nums text-white mt-0.5">08/29</div>
                      </div>
                      <div className="flex items-center -space-x-2" aria-hidden="true">
                        <span className="w-5 h-5 rounded-full bg-[#EB001B]/90 inline-block" />
                        <span className="w-5 h-5 rounded-full bg-[#F79E1B]/90 inline-block" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Back Face */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0B1C3D] to-[#050E20] flex flex-col justify-between border border-white/15 py-5">
                <div className="w-full h-10 bg-[#020611]" />
                <div className="px-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-8 rounded bg-slate-200/90 flex items-center justify-end px-3">
                      <span className="font-mono text-xs font-semibold text-[#07142B] tabular-nums">
                        CVV {showDigits ? '842' : '•••'}
                      </span>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-[#FACC15] shrink-0" />
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    Cartão ilustrativo para demonstração educativa. No Módulo 1 aprendes a criar e gerir o teu próprio cartão virtual na aplicação RedotPay.
                  </p>
                </div>
                <div className="px-6 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Virtual Card Moz</span>
                  <span className="text-[#FACC15] font-medium">Conectando Moçambique com o Mundo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Card Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#FACC15]" />
              {isFlipped ? 'Ver frente do cartão' : 'Virar cartão'}
            </button>
            <button
              type="button"
              onClick={() => setShowDigits((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showDigits ? <EyeOff className="w-3.5 h-3.5 text-[#FACC15]" /> : <Eye className="w-3.5 h-3.5 text-[#FACC15]" />}
              {showDigits ? 'Ocultar dados modelo' : 'Mostrar dados modelo'}
            </button>
          </div>
        </div>

        {/* Right: Interactive 4-Step Flow Explorer */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="text-xs text-[#FACC15] font-medium tracking-wide">
              Percurso prático demonstrado nas 2 aulas
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 tracking-tight">
              Do M-Pesa ou e-Mola até ao teu cartão virtual RedotPay
            </h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Seleciona cada etapa abaixo para compreenderes a ligação entre as plataformas abordadas na formação.
            </p>
          </div>

          {/* Interactive Step Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Etapas do fluxo de recarga">
            {PAYMENT_FLOW_STEPS.map((item, index) => {
              const isActive = index === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(index)}
                  className={`text-left rounded-xl p-3 transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-[#0057FF] border-[#3380FF] text-white'
                      : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                  }`}
                >
                  <div className={`font-mono text-xs tabular-nums ${isActive ? 'text-[#FACC15]' : 'text-slate-400'}`}>
                    Etapa {item.step}
                  </div>
                  <div className="text-sm font-semibold mt-1 leading-snug">{item.platform}</div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Box */}
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="font-mono text-[#FACC15] tabular-nums">Etapa {currentFlow.step} de 04</span>
                <span aria-hidden="true">·</span>
                <span>{currentFlow.moduleRef}</span>
                <span aria-hidden="true">·</span>
                <span>{currentFlow.platform}</span>
              </div>
              <h4 className="text-lg font-bold text-white">{currentFlow.title}</h4>
              <p className="text-sm text-slate-200 leading-relaxed max-w-xl">{currentFlow.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStep((prev) => (prev + 1) % PAYMENT_FLOW_STEPS.length)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#F5B800] text-[#07142B] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Próxima etapa
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Globe className="w-4 h-4 text-[#3380FF] shrink-0" />
            <span>Procedimentos educativos demonstrados para utilizadores em Moçambique.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
