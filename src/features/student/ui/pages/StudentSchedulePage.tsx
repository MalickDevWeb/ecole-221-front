import React from 'react';

export function StudentSchedulePage() {
  return (
    <div className="flex-1 p-4 md:p-8 bg-white animate-fade-in max-w-[1280px] mx-auto w-full min-w-0 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="font-headline-lg text-4xl text-on-surface font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand-red-deep">Emploi du Temps</h2>
          <p className="text-secondary font-body-md text-body-md mt-2">Semaine 24 — Ingénierie Logicielle & Innovation</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 border border-neutral-gray-200 px-4 py-2 rounded-lg hover:bg-surface transition-colors font-label-md text-label-md font-bold" onClick={() => window.print()}>
            <span translate="no" className="material-symbols-outlined text-[18px]">print</span>
            Imprimer
          </button>
          <button className="flex items-center gap-2 bg-primary px-4 py-2 rounded-lg text-white hover:opacity-90 transition-colors font-label-md text-label-md font-bold">
            <span translate="no" className="material-symbols-outlined text-[18px]">calendar_add_on</span>
            Exporter Google Calendar
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 p-4 bg-surface-container-low rounded-xl border border-neutral-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-brand-red-light border-l-4 border-primary rounded-sm"></div>
          <span className="text-label-md font-label-md font-bold">CM : Cours Magistral</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-50 border-l-4 border-blue-500 rounded-sm"></div>
          <span className="text-label-md font-label-md font-bold">TD : Travaux Dirigés</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-50 border-l-4 border-success-green rounded-sm"></div>
          <span className="text-label-md font-label-md font-bold">TP : Travaux Pratiques</span>
        </div>
        <div className="flex items-center gap-2 ml-auto text-secondary">
          <span translate="no" className="material-symbols-outlined text-[16px]">info</span>
          <span className="text-label-md font-label-md italic">Cliquez sur un créneau pour les détails</span>
        </div>
      </div>

      {/* Schedule Grid Container (Desktop/Tablet) */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-neutral-gray-200 mb-8">
        <div className="min-w-[900px] bg-white" style={{ display: 'grid', gridTemplateColumns: '80px repeat(5, 1fr)', gridTemplateRows: 'auto repeat(10, minmax(60px, auto))' }}>
          {/* Header Row */}
          <div className="bg-surface-container border-b border-neutral-gray-200 h-12"></div>
          {[{ day: 'LUNDI', date: '23 Oct' }, { day: 'MARDI', date: '24 Oct' }, { day: 'MERCREDI', date: '25 Oct' }, { day: 'JEUDI', date: '26 Oct' }, { day: 'VENDREDI', date: '27 Oct' }].map(({ day, date }) => (
            <div key={day} className="bg-surface-container border-b border-neutral-gray-200 flex flex-col items-center justify-center p-2">
              <span className="font-bold text-label-md">{day}</span>
              <span className="text-[10px] text-secondary">{date}</span>
            </div>
          ))}

          {/* 08:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">08:00</div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-brand-red-light border-l-4 border-primary p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-primary mb-1">CM</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Algorithmique Avancée</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Amphi A</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[180px] bg-green-50 border-l-4 border-success-green p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-success-green mb-1">TP</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Architecture Réseaux</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Labo 204</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-blue-50 border-l-4 border-blue-500 p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-blue-500 mb-1">TD</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Mathématiques Appliquées</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Salle 102</div>
            </div>
          </div>

          {/* 09:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">09:00</div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-blue-50 border-l-4 border-blue-500 p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-blue-500 mb-1">TD</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Anglais Technique</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Salle 301</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>

          {/* 10:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">10:00</div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-brand-red-light border-l-4 border-primary p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-primary mb-1">CM</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Éthique & Droit Numérique</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Amphi B</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-green-50 border-l-4 border-success-green p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-success-green mb-1">TP</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Systèmes d'Exploitation</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Salle Info 4</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>

          {/* 11:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">11:00</div>
          {[0,1,2,3,4].map(i => <div key={i} className="border-r border-b border-neutral-gray-200 p-1"></div>)}

          {/* 12:00 Lunch Break */}
          <div className="border-r border-neutral-gray-200 flex items-center justify-center text-label-md text-secondary font-bold bg-neutral-gray-200/30">12:00</div>
          <div className="bg-neutral-gray-200/30 border-b border-neutral-gray-200 flex items-center justify-center text-secondary italic text-label-md font-label-md h-12 col-span-5 font-bold">Pause Déjeuner</div>

          {/* 13:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">13:00</div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[180px] bg-brand-red-light border-l-4 border-primary p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-primary mb-1">CM</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Intelligence Artificielle</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Amphi A</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-blue-50 border-l-4 border-blue-500 p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-blue-500 mb-1">TD</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Base de Données SQL</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Salle 205</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>

          {/* 14:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">14:00</div>
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-green-50 border-l-4 border-success-green p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-success-green mb-1">TP</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Développement Web Fullstack</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Labo 10</div>
            </div>
          </div>
          {[0,1,2,3].map(i => <div key={i} className="border-r border-b border-neutral-gray-200 p-1"></div>)}

          {/* 15:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">15:00</div>
          {[0,1,2].map(i => <div key={i} className="border-r border-b border-neutral-gray-200 p-1"></div>)}
          <div className="border-r border-b border-neutral-gray-200 p-1">
            <div className="h-[120px] bg-brand-red-light border-l-4 border-primary p-2 rounded-r flex flex-col justify-between hover:shadow-md transition-shadow cursor-pointer">
              <div><span className="block text-[10px] font-bold text-primary mb-1">CM</span><h4 className="font-label-md text-label-md text-on-surface font-bold leading-tight">Cybersécurité</h4></div>
              <div className="flex items-center gap-1 text-[10px] text-secondary"><span translate="no" className="material-symbols-outlined text-[12px]">location_on</span>Amphi C</div>
            </div>
          </div>
          <div className="border-r border-b border-neutral-gray-200 p-1"></div>

          {/* 16:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">16:00</div>
          {[0,1,2,3,4].map(i => <div key={i} className="border-r border-b border-neutral-gray-200 p-1"></div>)}

          {/* 17:00 Row */}
          <div className="border-r border-neutral-gray-200 flex items-start justify-center pt-2 text-label-md text-secondary font-bold">17:00</div>
          {[0,1,2,3,4].map(i => <div key={i} className="border-r border-b border-neutral-gray-200 p-1"></div>)}
        </div>
        </div>
      </div>

      {/* Mobile Simplified Schedule List View */}
      <div className="md:hidden space-y-6 mb-8">
        <div className="flex items-center justify-between">
          <h3 className="font-title-lg text-lg font-bold">Planning de la semaine</h3>
          <select className="bg-surface-container-low border border-neutral-gray-200 rounded-lg px-3 py-1.5 text-label-md font-bold outline-none">
            <option>Lundi 23 Oct</option>
            <option>Mardi 24 Oct</option>
            <option>Mercredi 25 Oct</option>
            <option>Jeudi 26 Oct</option>
            <option>Vendredi 27 Oct</option>
          </select>
        </div>

        <div className="relative border-l-2 border-neutral-gray-200 ml-3 space-y-8">
          {/* Mobile Course Card 1 */}
          <div className="relative pl-6">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-1 border-4 border-white"></div>
            <span className="text-secondary font-bold text-label-md">08:00 - 10:00</span>
            <div className="mt-2 p-4 bg-brand-red-light border border-primary/20 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-primary"></div>
              <span className="bg-primary text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-2 inline-block">CM</span>
              <h4 className="font-title-lg text-on-surface font-bold leading-tight mb-2">Algorithmique Avancée</h4>
              <div className="flex items-center gap-2 text-secondary text-label-md font-bold">
                <span translate="no" className="material-symbols-outlined text-[16px]">location_on</span>
                Amphi A
              </div>
              <button className="w-full mt-4 py-2 border border-primary/30 text-primary rounded-lg text-label-md font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors">
                <span translate="no" className="material-symbols-outlined text-[18px]">info</span>
                Détails du cours
              </button>
            </div>
          </div>

          {/* Mobile Course Card 2 */}
          <div className="relative pl-6">
            <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] top-1 border-4 border-white"></div>
            <span className="text-secondary font-bold text-label-md">10:00 - 12:00</span>
            <div className="mt-2 p-4 bg-blue-50 border border-blue-200 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-blue-500"></div>
              <span className="bg-blue-500 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-2 inline-block">TD</span>
              <h4 className="font-title-lg text-on-surface font-bold leading-tight mb-2">Mathématiques Appliquées</h4>
              <div className="flex items-center gap-2 text-secondary text-label-md font-bold">
                <span translate="no" className="material-symbols-outlined text-[16px]">location_on</span>
                Salle 102
              </div>
              <button className="w-full mt-4 py-2 border border-blue-500/30 text-blue-600 rounded-lg text-label-md font-bold flex items-center justify-center gap-2 hover:bg-blue-500 hover:text-white transition-colors">
                <span translate="no" className="material-symbols-outlined text-[18px]">info</span>
                Détails du cours
              </button>
            </div>
          </div>
          
          {/* Mobile Break */}
          <div className="relative pl-6">
            <div className="absolute w-3 h-3 bg-neutral-gray-400 rounded-full -left-[7px] top-1.5 border-2 border-white"></div>
            <span className="text-secondary font-bold text-label-md">12:00 - 13:00</span>
            <div className="mt-2 p-3 bg-neutral-gray-100 rounded-xl shadow-sm text-center">
              <span className="text-secondary font-bold text-label-md italic">Pause Déjeuner</span>
            </div>
          </div>

          {/* Mobile Course Card 3 */}
          <div className="relative pl-6">
            <div className="absolute w-4 h-4 bg-success-green rounded-full -left-[9px] top-1 border-4 border-white"></div>
            <span className="text-secondary font-bold text-label-md">13:00 - 15:00</span>
            <div className="mt-2 p-4 bg-green-50 border border-green-200 rounded-xl shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-success-green"></div>
              <span className="bg-success-green text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-2 inline-block">TP</span>
              <h4 className="font-title-lg text-on-surface font-bold leading-tight mb-2">Architecture Réseaux</h4>
              <div className="flex items-center gap-2 text-secondary text-label-md font-bold">
                <span translate="no" className="material-symbols-outlined text-[16px]">location_on</span>
                Labo 204
              </div>
              <button className="w-full mt-4 py-2 border border-success-green/30 text-success-green rounded-lg text-label-md font-bold flex items-center justify-center gap-2 hover:bg-success-green hover:text-white transition-colors">
                <span translate="no" className="material-symbols-outlined text-[18px]">info</span>
                Détails du cours
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Insights */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-neutral-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-brand-red-light rounded-lg"><span translate="no" className="material-symbols-outlined text-primary">timer</span></div>
            <h3 className="font-title-lg text-lg font-bold">Heures de cours</h3>
          </div>
          <p className="text-[32px] font-bold text-on-surface">24h</p>
          <p className="text-secondary text-label-md font-bold">Total hebdomadaire</p>
        </div>
        <div className="p-6 bg-white border border-neutral-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg"><span translate="no" className="material-symbols-outlined text-blue-500">book</span></div>
            <h3 className="font-title-lg text-lg font-bold">Examens proches</h3>
          </div>
          <p className="text-[32px] font-bold text-on-surface">2</p>
          <p className="text-secondary text-label-md font-bold">Prévus la semaine prochaine</p>
        </div>
        <div className="p-6 bg-white border border-neutral-gray-200 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-50 rounded-lg"><span translate="no" className="material-symbols-outlined text-success-green">task_alt</span></div>
            <h3 className="font-title-lg text-lg font-bold">Assiduité</h3>
          </div>
          <p className="text-[32px] font-bold text-on-surface">98%</p>
          <p className="text-secondary text-label-md font-bold">Ce semestre</p>
        </div>
      </div>
    </div>
  );
}
