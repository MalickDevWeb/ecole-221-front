import React from 'react';

export function StudentCoursesPage() {
  return (
    <div className="flex-1 p-4 md:p-8 animate-fade-in max-w-[1280px] mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="font-headline-lg text-4xl text-on-surface mb-2 font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand-red-deep">Catalogue des Cours</h1>
          <p className="text-body-lg font-body-lg text-neutral-gray-600 mt-2">Gérez votre parcours académique, explorez de nouvelles spécialités et participez à vos classes virtuelles.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 items-center w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <span translate="no" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray-600">search</span>
            <input className="w-full pl-10 pr-4 py-2 bg-white border border-neutral-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors text-body-md font-body-md outline-none" placeholder="Rechercher un cours..." type="text" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-neutral-gray-200 rounded-lg hover:bg-white transition-colors text-body-md font-body-md whitespace-nowrap font-bold">
            <span translate="no" className="material-symbols-outlined text-[18px]">filter_list</span>
            Filtres
          </button>
        </div>
      </div>

      {/* Stats & Filters Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Grid (8 Columns) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Tabs / Filter Chips */}
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-1.5 bg-primary text-white rounded-full font-label-md text-label-md font-bold">Tous les cours</button>
            <button className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant hover:bg-brand-red-light rounded-full font-label-md text-label-md transition-colors font-bold">En cours (4)</button>
            <button className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant hover:bg-brand-red-light rounded-full font-label-md text-label-md transition-colors font-bold">Terminés (12)</button>
            <button className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant hover:bg-brand-red-light rounded-full font-label-md text-label-md transition-colors font-bold">Non démarrés</button>
          </div>

          {/* Course Grid (Bento Style Variation) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Course Card 1: Active */}
            <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden group hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="relative h-40">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0VorEKdIaEYrqZldRDrj5sT9wWDZXXRRopiH2_gyGwEBi3WyVbiDkTQT9_NpcXQXZsTkGZkOamsc4ZatQy4PppWeKzNEjTTudbieFv2KkZepc2NtpR8KwrCkvuWiS6Nki3Rdj_WfpmsYfjaKCZSUjA-H9wzWKNcOys1GEJusf33lRJ0vOUnm4MCAflsjGm8Ln4Waa-bj4xXrHn51xLXlhtoFCrOPYU5QowSE9-48ehkMPGN5qM7mj29R0JGeu_cSI6haFDhs142w" alt="Course" />
                <div className="absolute top-4 left-4">
                  <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold uppercase rounded-sm">En Cours</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-title-lg text-lg font-bold text-on-surface leading-tight">Architecture logicielle avancée</h3>
                  <span translate="no" className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
                <p className="text-body-md font-body-md text-neutral-gray-600 line-clamp-2 mb-4">Étude des patterns microservices et de la scalabilité horizontale dans les environnements cloud modernes.</p>
                <div className="space-y-3">
                  <div className="flex justify-between text-label-md font-label-md">
                    <span className="text-neutral-gray-600">Progression</span>
                    <span className="text-on-surface font-bold">65%</span>
                  </div>
                  <div className="w-full h-1.5 bg-neutral-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '65%' }}></div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full border-2 border-white bg-secondary-container"></div>
                      <div className="w-6 h-6 rounded-full border-2 border-white bg-secondary-container"></div>
                      <div className="w-6 h-6 rounded-full border-2 border-white bg-secondary-container flex items-center justify-center text-[8px] font-bold">+12</div>
                    </div>
                    <button className="flex items-center gap-1 bg-gradient-to-r from-primary to-brand-red-deep text-white px-3 py-1.5 rounded-lg text-label-md font-bold shadow-md hover:shadow-lg transition-shadow active:scale-95">
                      <span translate="no" className="material-symbols-outlined text-[14px]">videocam</span>
                      Rejoindre le Live
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Card 2: Active */}
            <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden group hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="relative h-40">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBru3tJ5ppJ1au9Hc_aQ9k9nD8bLuCxfdNMp9fHnGwm_84zcs2RDZ73AGPt5N9FbdHcJzGcP6UUVDe1EnWAVe9o_0FENPZ3nhA97w9WwLvSHyBoFuu72AGk6gmNLk4fsP3W9hZx3fKDLjz60LsnjletSIH23MRxqkPWSsKUJBtD9x2Q7e4QyC391QY66vQNlTABXKZ75QScstCJiPlBxELJiUWtf9ZiyGGY55rTYdMQtLuCLHWqONFdXHGtG9fXXZMfI-Z74allon8" alt="Course" />
                <div className="absolute top-4 left-4">
                  <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold uppercase rounded-sm">En Cours</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-title-lg text-lg font-bold text-on-surface leading-tight mb-2">Management Stratégique II</h3>
                <p className="text-body-md font-body-md text-neutral-gray-600 line-clamp-2 mb-4">Analyse des décisions d'entreprise dans un contexte globalisé et digital. Études de cas réels.</p>
                <div className="space-y-3">
                  <div className="flex justify-between text-label-md font-label-md">
                    <span className="text-neutral-gray-600">Progression</span>
                    <span className="text-on-surface font-bold">40%</span>
                  </div>
                  <div className="w-full h-1.5 bg-neutral-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '40%' }}></div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-label-md font-label-md text-neutral-gray-600">
                      <span translate="no" className="material-symbols-outlined text-[16px]">schedule</span>
                      Prochain cours : Demain
                    </div>
                    <span className="text-primary font-bold text-label-md hover:underline">[ Voir Plus ]</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Card 3: Completed */}
            <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden group hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="relative h-40 grayscale group-hover:grayscale-0 transition-all duration-300">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqsjRaMWPZws_ytBSaYJmbcjHPlhC3ZknKRz6Xzp9_MBDQxOzQQ4-eQbVm2-oQZ9AxyqSCt_QkEKb4FCaPLqtCdJ6fgGwDJPHyjM_UXRDKHZtyhLsloKo2Rmi-Z-wVYOLyNLo63W1xOt6Mk7apBpl5VQvr-6AY4eLR6DR0qKBfl9-4ttcNAwbwVcKpcc2IHCA_vXL2n6ctmTVmeMOSTqTDPbeRz_VupJzLT3rAZKwaXK6DFjGqGnDsVgW4rW2FDKklnG8yl8D_l6k" alt="Course" />
                <div className="absolute top-4 left-4">
                  <span className="px-2 py-1 bg-success-green text-white text-[10px] font-bold uppercase rounded-sm">Terminé</span>
                </div>
                <div className="absolute inset-0 bg-white/20"></div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-title-lg text-lg font-bold text-on-surface leading-tight">Fondamentaux du DevOps</h3>
                  <span translate="no" className="material-symbols-outlined text-success-green" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <p className="text-body-md font-body-md text-neutral-gray-600 line-clamp-2 mb-4">Mise en place de pipelines CI/CD automatisés et culture de collaboration développement/opérations.</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1 text-label-md font-label-md text-on-surface">
                    <span className="font-bold">Note finale: 17.5/20</span>
                  </div>
                  <span className="text-primary font-bold text-label-md hover:underline">[ Certificat ]</span>
                </div>
              </div>
            </div>

            {/* Course Card 4: New */}
            <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden group hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="relative h-40">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFDrt_PA4X_qDt1rbI7fGNLuIUa1sW-9gl88InYzxmHi4xRUJT4iLn30fEwcGPrSSOHyNxPooEBOOvd6cIPOXiqXrSOhvPiHpfILerVvvPeCO8DzzyPRVev-znwKD7KCGf6omxcyTeh6D7KR5eefVdAH-vgbTsgM4JgdYl_W0fcvN2OmLb4HFVPEIwPbC3sWS8AQ_TqwU9VqeDXwrH3Yv3U1tYV5uhViGh2-0cstF1JP9F8r0IrVR1Uk5cwTS3nva5NfybpEYdgv4" alt="Course" />
                <div className="absolute top-4 left-4">
                  <span className="px-2 py-1 bg-neutral-gray-600 text-white text-[10px] font-bold uppercase rounded-sm">Nouveau</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-title-lg text-lg font-bold text-on-surface leading-tight mb-2">Sécurité des Systèmes d'Information</h3>
                <p className="text-body-md font-body-md text-neutral-gray-600 line-clamp-2 mb-4">Introduction à la cryptographie, l'audit de sécurité et la protection des données sensibles.</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2 text-label-md font-label-md text-neutral-gray-600 font-bold">
                    <span translate="no" className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star_rate</span>
                    4.9 (240 avis)
                  </div>
                  <button className="px-4 py-1.5 bg-white border border-primary text-primary font-bold text-label-md rounded hover:bg-brand-red-light transition-colors">S'inscrire</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Statistics (4 Columns) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Stats Card */}
          <div className="bg-white border border-neutral-gray-200 rounded-xl p-6">
            <h2 className="font-title-lg text-lg font-bold text-on-surface mb-6">Réussite par catégorie</h2>
            <div className="space-y-6">
              {/* Category 1 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-label-md font-bold text-on-surface">Informatique & Dév</span>
                  <span className="text-label-md font-bold text-primary">88%</span>
                </div>
                <div className="w-full h-2 bg-neutral-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '88%' }}></div>
                </div>
                <p className="text-[10px] text-neutral-gray-600 uppercase tracking-wider font-bold">8 cours complétés</p>
              </div>
              {/* Category 2 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-label-md font-bold text-on-surface">Management & Business</span>
                  <span className="text-label-md font-bold text-primary">72%</span>
                </div>
                <div className="w-full h-2 bg-neutral-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '72%' }}></div>
                </div>
                <p className="text-[10px] text-neutral-gray-600 uppercase tracking-wider font-bold">4 cours complétés</p>
              </div>
              {/* Category 3 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-label-md font-bold text-on-surface">Soft Skills</span>
                  <span className="text-label-md font-bold text-primary">95%</span>
                </div>
                <div className="w-full h-2 bg-neutral-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '95%' }}></div>
                </div>
                <p className="text-[10px] text-neutral-gray-600 uppercase tracking-wider font-bold">3 cours complétés</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-neutral-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-red-light flex items-center justify-center text-primary">
                  <span translate="no" className="material-symbols-outlined text-[28px]">emoji_events</span>
                </div>
                <div>
                  <p className="font-bold text-lg text-on-surface">GPA: 3.8/4.0</p>
                  <p className="text-label-md text-neutral-gray-600 font-bold">Top 5% de la promotion</p>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-surface-container-low border border-neutral-gray-200 rounded-xl p-6">
            <h2 className="font-title-lg text-lg font-bold text-on-surface mb-4">Échéances à venir</h2>
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-white border border-neutral-gray-200 rounded flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-primary uppercase">Oct</span>
                  <span className="text-lg font-bold leading-tight">24</span>
                </div>
                <div>
                  <p className="font-bold text-body-md text-on-surface">Rendu Projet Architecture</p>
                  <p className="text-label-md text-neutral-gray-600 font-bold">Cours : Logicielle Avancée</p>
                </div>
              </div>
              <div className="flex gap-4 items-start opacity-70">
                <div className="flex-shrink-0 w-10 h-10 bg-white border border-neutral-gray-200 rounded flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-secondary uppercase">Nov</span>
                  <span className="text-lg font-bold leading-tight">02</span>
                </div>
                <div>
                  <p className="font-bold text-body-md text-on-surface">Examen Mi-Trimestre</p>
                  <p className="text-label-md text-neutral-gray-600 font-bold">Cours : Stratégie II</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-2 border border-neutral-gray-200 text-on-surface font-bold text-label-md rounded hover:bg-white transition-colors">Voir l'agenda complet</button>
          </div>
        </div>
      </div>
    </div>
  );
}
