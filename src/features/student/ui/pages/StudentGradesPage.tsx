import React from 'react';

export function StudentGradesPage() {
  const grades = [
    { module: 'Machine Learning Foundations', prof: 'Prof. A. Ndiaye', ects: 6, note: 18.25, moyPromo: 13.40 },
    { module: 'Cybersecurity Essentials', prof: 'Prof. M. Fall', ects: 4, note: 14.50, moyPromo: 12.10 },
    { module: 'Advanced Mobile Dev (Flutter)', prof: 'Prof. S. Diop', ects: 6, note: 16.80, moyPromo: 14.20 },
    { module: 'Business Intelligence', prof: 'Prof. K. Sy', ects: 4, note: 15.40, moyPromo: 12.80 },
    { module: 'Ethics in Technology', prof: 'Prof. L. Camara', ects: 2, note: 19.00, moyPromo: 16.50 },
  ];

  const ues = [
    { label: 'UE1: Algorithmique & Data Science', note: 18.5, myWidth: '92.5%', promoWidth: '65%' },
    { label: 'UE2: Architecture Cloud & DevOps', note: 15.0, myWidth: '75%', promoWidth: '72%' },
    { label: 'UE3: Management de Projet', note: 17.0, myWidth: '85%', promoWidth: '60%' },
  ];

  return (
    <main className="flex-1 p-4 md:p-8 bg-surface-container-lowest animate-fade-in max-w-[1280px] mx-auto w-full">
      {/* Header & Action Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="font-headline-lg text-4xl text-on-surface font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand-red-deep">Résultats Académiques</h1>
          <p className="text-secondary font-body-md text-body-md mt-2">Semestre 2 — Ingénierie Logicielle & Innovation</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex items-center justify-center gap-2 bg-white text-primary border border-primary px-6 py-3 rounded-xl font-title-lg text-lg hover:bg-brand-red-light transition-all shadow-sm font-bold w-full sm:w-auto">
            <span translate="no" className="material-symbols-outlined">report_problem</span>
            Réclamation
          </button>
          <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-brand-red-deep text-white px-6 py-3 rounded-xl font-title-lg text-lg hover:shadow-lg transition-all shadow-sm font-bold w-full sm:w-auto">
            <span translate="no" className="material-symbols-outlined">download</span>
            Télécharger le relevé
          </button>
        </div>
      </div>

      {/* Bento Grid Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {/* GPA Card */}
        <div className="md:col-span-1 bg-white border border-neutral-gray-200 p-6 rounded-xl relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-secondary font-label-md text-label-md uppercase mb-2 font-bold">Moyenne Générale</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary">16.42</span>
              <span className="text-secondary font-label-md font-bold">/ 20</span>
            </div>
            <div className="mt-4 flex items-center gap-1 text-success-green">
              <span translate="no" className="material-symbols-outlined text-[16px]">trending_up</span>
              <span className="text-label-md font-bold">+0.8 vs Sem 1</span>
            </div>
          </div>
          <div className="absolute right-[-10%] top-[-10%] text-brand-red-light opacity-50 group-hover:scale-110 transition-transform duration-500">
            <span translate="no" className="material-symbols-outlined text-[120px]">analytics</span>
          </div>
        </div>

        {/* ECTS Card */}
        <div className="md:col-span-1 bg-white border border-neutral-gray-200 p-6 rounded-xl">
          <p className="text-secondary font-label-md text-label-md uppercase mb-2 font-bold">Crédits ECTS</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-on-surface">30</span>
            <span className="text-secondary font-label-md font-bold">/ 30 validés</span>
          </div>
          <div className="w-full bg-neutral-gray-200 h-2 rounded-full mt-4">
            <div className="bg-primary h-full w-full rounded-full"></div>
          </div>
        </div>

        {/* Ranking Card */}
        <div className="md:col-span-2 bg-white border border-neutral-gray-200 p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-secondary font-label-md text-label-md uppercase mb-2 font-bold">Rang Promotion</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-on-surface">4<sup>ème</sup></span>
              <span className="text-secondary font-label-md font-bold">sur 142 étudiants</span>
            </div>
            <div className="mt-4">
              <span className="bg-brand-red-light text-primary px-3 py-1 rounded-full font-label-md text-label-md font-bold">Top 3% de la cohorte</span>
            </div>
          </div>
          <div className="w-24 h-24 hidden md:flex items-center justify-center rounded-full border-[6px] border-brand-red-light relative">
            <span translate="no" className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
          </div>
        </div>
      </div>

      {/* Performance Chart + Recognition */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Comparative Chart */}
        <div className="lg:col-span-2 bg-white border border-neutral-gray-200 p-6 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-title-lg text-lg font-bold text-on-surface">Performance par Unité d'Enseignement</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-primary rounded-sm"></div><span className="text-label-md text-secondary font-bold">Votre note</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-secondary-container rounded-sm"></div><span className="text-label-md text-secondary font-bold">Moy. promo</span></div>
            </div>
          </div>
          <div className="space-y-6">
            {ues.map((ue) => (
              <div key={ue.label}>
                <div className="flex justify-between text-body-md mb-2">
                  <span className="font-bold">{ue.label}</span>
                  <span className="font-bold text-primary">{ue.note}</span>
                </div>
                <div className="relative h-4 w-full bg-surface-container rounded-lg overflow-hidden">
                  <div className="absolute left-0 top-0 h-full bg-secondary-container opacity-50" style={{ width: ue.promoWidth }}></div>
                  <div className="absolute left-0 top-0 h-full bg-primary rounded-lg" style={{ width: ue.myWidth }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dean's List / Recognition Card */}
        <div className="lg:col-span-1 bg-brand-red-deep text-white p-8 rounded-xl flex flex-col justify-between relative overflow-hidden shadow-lg">
          <div className="relative z-10">
            <h3 className="font-headline-md text-2xl font-bold leading-tight">Tableau d'Excellence Académique</h3>
            <p className="text-white/80 font-body-md mt-4">Félicitations ! Vos performances vous placent parmi les meilleurs étudiants de votre promotion ce semestre.</p>
            <div className="mt-8 flex items-center gap-4">
              <span translate="no" className="material-symbols-outlined text-4xl text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <div>
                <p className="text-on-primary font-bold">Mention Très Bien</p>
                <p className="text-white/70 text-label-md font-bold">Délivré par le Conseil de Direction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Grades Table */}
      <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-neutral-gray-200 flex justify-between items-center bg-white">
          <h3 className="font-title-lg text-lg font-bold text-on-surface">Détail des modules</h3>
          <div className="flex gap-2">
            <span className="bg-surface-container px-3 py-1 rounded text-label-md text-secondary font-bold">Semestre 2</span>
            <span className="bg-surface-container px-3 py-1 rounded text-label-md text-secondary font-bold">Année 2023-24</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-neutral-gray-200">
                <th className="px-6 py-4 font-label-md text-label-md opacity-50 uppercase tracking-wider">Module</th>
                <th className="px-6 py-4 font-label-md text-label-md opacity-50 uppercase tracking-wider">Crédits</th>
                <th className="px-6 py-4 font-label-md text-label-md opacity-50 uppercase tracking-wider">Note Finale</th>
                <th className="px-6 py-4 font-label-md text-label-md opacity-50 uppercase tracking-wider">Moy. Promo</th>
                <th className="px-6 py-4 font-label-md text-label-md opacity-50 uppercase tracking-wider text-center">Statut</th>
                <th className="px-6 py-4 font-label-md text-label-md opacity-50 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-gray-200">
              {grades.map((g) => (
                <tr key={g.module} className="hover:bg-brand-red-light transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-on-surface">{g.module}</span>
                      <span className="text-secondary text-label-md">{g.prof}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface font-bold">{g.ects} ECTS</td>
                  <td className="px-6 py-4"><span className="font-bold text-primary">{g.note.toFixed(2)}</span></td>
                  <td className="px-6 py-4 text-secondary font-bold">{g.moyPromo.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-success-green/10 text-success-green border border-success-green/20 px-3 py-1 rounded-full font-label-md text-[10px] uppercase font-bold">Validé</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-secondary hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity font-bold text-label-md flex items-center justify-end gap-1 ml-auto" title="Demander une révision">
                      <span translate="no" className="material-symbols-outlined text-[18px]">rate_review</span>
                      Révision
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-surface-container-low border-t border-neutral-gray-200 text-center">
          <button className="text-primary font-bold font-label-md text-label-md hover:underline active:opacity-80 transition-opacity">
            [ Voir les notes de l'année précédente ]
          </button>
        </div>
      </div>
    </main>
  );
}
