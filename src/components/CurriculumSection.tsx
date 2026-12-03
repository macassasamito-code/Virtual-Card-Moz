import React, { useState } from 'react';
import { ChevronDown, PlayCircle } from 'lucide-react';
import { COURSE_MODULES, ModuleTopic } from '../data/courseData';

export const CurriculumSection: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'all' | 'modulo-1' | 'modulo-2'>('all');
  const [expandedTopicId, setExpandedTopicId] = useState<string>('m1-1');

  const visibleModules =
    selectedView === 'all'
      ? COURSE_MODULES
      : COURSE_MODULES.filter((mod) => mod.id === selectedView);

  const toggleTopic = (id: string) => {
    setExpandedTopicId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="modulos" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-[#0057FF] tracking-wide">
              Conteúdo Programático · 2 Aulas Práticas em Vídeo
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07142B] tracking-tight mt-2">
              O que vais aprender?
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              A formação está dividida em dois módulos práticos e objetivos. Seleciona um módulo ou clica em cada tópico para veres os detalhes da demonstração.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start md:self-auto"
            role="tablist"
            aria-label="Filtrar módulos do curso"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedView === 'all'}
              onClick={() => setSelectedView('all')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedView === 'all'
                  ? 'bg-[#07142B] text-white'
                  : 'text-slate-600 hover:text-[#07142B]'
              }`}
            >
              Todos os Módulos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedView === 'modulo-1'}
              onClick={() => {
                setSelectedView('modulo-1');
                setExpandedTopicId('m1-1');
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedView === 'modulo-1'
                  ? 'bg-[#0057FF] text-white'
                  : 'text-slate-600 hover:text-[#07142B]'
              }`}
            >
              Módulo 1
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedView === 'modulo-2'}
              onClick={() => {
                setSelectedView('modulo-2');
                setExpandedTopicId('m2-1');
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedView === 'modulo-2'
                  ? 'bg-[#0057FF] text-white'
                  : 'text-slate-600 hover:text-[#07142B]'
              }`}
            >
              Módulo 2
            </button>
          </div>
        </div>

        <div className={`grid grid-cols-1 ${visibleModules.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'} gap-8`}>
          {visibleModules.map((module) => (
            <div
              key={module.id}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#0057FF] tabular-nums">{module.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>Aula prática em vídeo</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{module.topics.length} tópicos</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#07142B] mt-1.5 tracking-tight">
                    {module.shortTitle}
                  </h3>
                </div>
                <PlayCircle className="w-8 h-8 text-[#0057FF] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-sm text-slate-600 mt-5 mb-4 leading-relaxed">{module.intro}</p>

              <div className="divide-y divide-slate-200">
                {module.topics.map((topic: ModuleTopic) => {
                  const isOpen = expandedTopicId === topic.id;
                  return (
                    <div key={topic.id} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleTopic(topic.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-4 text-left group cursor-pointer"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="font-mono text-xs font-semibold text-[#0057FF] pt-0.5 tabular-nums shrink-0">
                            {topic.number}
                          </span>
                          <div>
                            <div className="text-[15px] font-semibold text-[#07142B] group-hover:text-[#0057FF] transition-colors leading-snug">
                              {topic.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                              {topic.platforms.join(' · ')}
                            </div>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0057FF]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-2.5 pl-8 pr-4 text-sm text-slate-600 leading-relaxed">
                          {topic.detail}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
