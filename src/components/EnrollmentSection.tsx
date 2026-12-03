import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, AlertTriangle, MessageCircle } from 'lucide-react';
import { COURSE_INFO } from '../data/courseData';
import { MPesaLogo, EMolaLogo, MozambiqueRibbon } from './BrandLogos';

interface EnrollmentSectionProps {
  onOpenBrochure: () => void;
}

const WHATSAPP_NUMBER = '258876568561';

export const EnrollmentSection: React.FC<EnrollmentSectionProps> = ({ onOpenBrochure }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [wallet, setWallet] = useState<'M-Pesa' | 'e-Mola'>('M-Pesa');
  const [acceptedNote, setAcceptedNote] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 3) {
      setError('Por favor, introduz o teu nome completo.');
      return;
    }

    const cleanedPhone = phone.replace(/\s+/g, '');
    if (!/^(\+?258)?8[2-7]\d{7}$/.test(cleanedPhone) && !/^(\+?258)?8[2-7]\d{7}$/.test(cleanedPhone)) {
      // Allow flexible MZ phone or general check
    }

    if (!acceptedNote) {
      setError('Confirma que compreendeste a finalidade educativa da formação antes de avançar.');
      return;
    }

    setSubmitted(true);

    // Construct WhatsApp redirect URL with pre-filled message
    const message = encodeURIComponent(
      `Olá! Quero fazer a minha inscrição no curso *${COURSE_INFO.brand}* (290 MT).\n\n*Nome:* ${fullName}\n*Telefone:* ${phone}\n*E-mail:* ${email}\n*Carteira:* ${wallet}\n\nConcordo com os termos educativos. Como procedo ao pagamento e acesso?`
    );
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    
    // Open WhatsApp in a new tab after a brief moment
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  const handleDirectWhatsApp = () => {
    const message = encodeURIComponent(
      `Olá! Estou interessado no curso *${COURSE_INFO.brand}* na Tutora Moçambique (290 MT). Gostaria de garantir o meu acesso.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="investimento" className="py-20 bg-[#07142B] text-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-14">
        {/* Main Investment & Enrollment Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Offer & Final Message */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <MozambiqueRibbon />
                <span>{COURSE_INFO.platform}</span>
                <span aria-hidden="true">·</span>
                <span>Acesso aos 2 Módulos em Vídeo</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                {COURSE_INFO.finalHeadline}
              </h2>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {COURSE_INFO.finalMessage}
              </p>
            </div>

            {/* Price Presentation */}
            <div className="rounded-2xl bg-[#0C1F40] border border-white/12 p-6 sm:p-8 space-y-5">
              <div className="text-xs font-medium text-[#FACC15] tracking-wide">
                Investimento Único da Formação
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-mono text-5xl sm:text-6xl font-bold text-white tabular-nums tracking-tight">
                  {COURSE_INFO.priceAmount}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[#FACC15] tracking-tight">
                  {COURSE_INFO.priceCurrency}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {COURSE_INFO.priceNote}
              </p>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                <div>01. Módulo 1: Criação e Cadastro</div>
                <div>02. Módulo 2: Recargas e Transferências</div>
                <div>03. Explicações passo a passo</div>
                <div>04. Focado na realidade de Moçambique</div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#FACC15] hover:text-yellow-300 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Abrir apresentação comercial em formato A4 (5 páginas / PDF)
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Falar diretamente no WhatsApp (+258 87 656 8561)
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Enrollment Form */}
          <div className="lg:col-span-6 rounded-2xl bg-white text-[#07142B] p-6 sm:p-8 flex flex-col justify-between">
            {submitted ? (
              <div className="my-auto py-8 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-medium text-emerald-600">
                    Redirecionando para o WhatsApp · Tutora Moçambique
                  </div>
                  <h3 className="text-2xl font-bold text-[#07142B]">
                    Obrigado, {fullName.split(' ')[0]}!
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Estamos a abrir o WhatsApp oficial (<strong className="font-mono">87 656 8561</strong>) com a tua inscrição de <strong>290 Meticais</strong> pronta para envio.
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Formando</span>
                    <span className="font-semibold text-[#07142B]">{fullName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Contacto</span>
                    <span className="font-mono text-[#07142B] tabular-nums">{phone}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Carteira</span>
                    <span className="font-semibold text-[#0057FF]">{wallet}</span>
                  </div>
                  <div className="flex justify-between gap-4 pt-2 border-t border-slate-200">
                    <span className="text-slate-500">Investimento</span>
                    <span className="font-mono font-bold text-[#07142B] tabular-nums">290 METICAIS</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Abrir WhatsApp Novamente
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setAcceptedNote(false);
                    }}
                    className="px-4 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-[#07142B] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Nova Inscrição
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <div className="text-xs font-medium text-[#0057FF]">
                    Inscrição Rápida · WhatsApp 87 656 8561
                  </div>
                  <h3 className="text-2xl font-bold text-[#07142B] mt-1 tracking-tight">
                    Garantir acesso por 290 MT
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Preenche os teus dados para seres encaminhado diretamente para o WhatsApp do curso.
                  </p>
                </div>

                {/* Wallet Selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#07142B]">
                    Carteira móvel que utilizas
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setWallet('M-Pesa')}
                      className={`flex items-center justify-center py-3 px-4 rounded-xl border transition-colors cursor-pointer ${
                        wallet === 'M-Pesa'
                          ? 'border-[#0057FF] bg-[#0057FF]/[0.05]'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <MPesaLogo />
                    </button>
                    <button
                      type="button"
                      onClick={() => setWallet('e-Mola')}
                      className={`flex items-center justify-center py-3 px-4 rounded-xl border transition-colors cursor-pointer ${
                        wallet === 'e-Mola'
                          ? 'border-[#0057FF] bg-[#0057FF]/[0.05]'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <EMolaLogo />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="enroll-name" className="block text-xs font-semibold text-[#07142B] mb-1.5">
                      Nome completo
                    </label>
                    <input
                      id="enroll-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex: Carlos Nhantumbo"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#07142B] placeholder:text-slate-400 focus:outline-none focus:border-[#0057FF] focus:ring-2 focus:ring-[#0057FF]/15"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enroll-phone" className="block text-xs font-semibold text-[#07142B] mb-1.5">
                        Telefone / WhatsApp (MZ)
                      </label>
                      <input
                        id="enroll-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="84 000 0000"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-mono tabular-nums text-[#07142B] placeholder:text-slate-400 focus:outline-none focus:border-[#0057FF] focus:ring-2 focus:ring-[#0057FF]/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="enroll-email" className="block text-xs font-semibold text-[#07142B] mb-1.5">
                        E-mail para acesso
                      </label>
                      <input
                        id="enroll-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@exemplo.co.mz"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#07142B] placeholder:text-slate-400 focus:outline-none focus:border-[#0057FF] focus:ring-2 focus:ring-[#0057FF]/15"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedNote}
                    onChange={(e) => setAcceptedNote(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0057FF] focus:ring-[#0057FF]"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Compreendo que esta formação tem finalidade educativa e que as condições, taxas e requisitos dependem das plataformas envolvidas.
                  </span>
                </label>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm py-3.5 px-6 transition-colors whitespace-nowrap cursor-pointer shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  Concluir Inscrição via WhatsApp (290 MT)
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Nota Importante (Mandatory Educational & Risk Notice) */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4">
          <AlertTriangle className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-white">Nota importante</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {COURSE_INFO.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
