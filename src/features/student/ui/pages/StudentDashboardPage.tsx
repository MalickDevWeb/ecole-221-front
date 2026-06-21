import React from 'react';

export function StudentDashboardPage() {
  const currentHour = new Date().getHours();
  let welcomeMessage = "Bonjour, Abdoulaye !";
  if (currentHour >= 18) welcomeMessage = "Bonsoir, Abdoulaye !";
  else if (currentHour >= 12 && currentHour < 18) welcomeMessage = "Bon après-midi, Abdoulaye !";

  return (
    <div className="p-4 md:p-8 max-w-[1280px] mx-auto w-full flex-grow animate-fade-in">
      {/* Welcome Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-4xl text-on-surface font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand-red-deep">{welcomeMessage}</h2>
          <p className="font-body-lg text-body-lg text-neutral-gray-600 mt-2">Voici un aperçu de votre progression académique et de vos examens prévus aujourd'hui.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="bg-white px-5 py-2.5 rounded-xl shadow-sm border border-neutral-gray-200 flex items-center gap-3 hover:shadow-md transition-shadow">
            <span translate="no" className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-neutral-gray-600 tracking-wider">GPA Actuel</span>
              <span className="font-label-md text-label-md font-bold text-on-surface">3.8 / 4.0</span>
            </div>
          </div>
          <button className="bg-gradient-to-r from-success-green to-emerald-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
            <span translate="no" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
            <span className="font-label-md text-label-md font-bold">+5% ce mois</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Weekly Schedule Widget (Span 8) */}
        <section className="col-span-12 lg:col-span-8 bg-white/80 backdrop-blur-md border border-neutral-gray-200 rounded-xl p-6 shadow-sm overflow-hidden flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-title-lg text-title-lg flex items-center gap-2">
              <span translate="no" className="material-symbols-outlined text-primary">calendar_month</span>
              Emploi du temps hebdomadaire
            </h3>
            <div className="flex gap-2">
              <button className="p-1 hover:bg-neutral-gray-200 rounded transition-colors"><span translate="no" className="material-symbols-outlined">chevron_left</span></button>
              <span className="font-label-md text-label-md py-1">20 - 26 Mai</span>
              <button className="p-1 hover:bg-neutral-gray-200 rounded transition-colors"><span translate="no" className="material-symbols-outlined">chevron_right</span></button>
            </div>
          </div>
          <div className="flex-grow grid grid-cols-5 gap-2 overflow-y-auto no-scrollbar">
            {/* Days of Week */}
            <div className="space-y-4">
              <div className="text-center py-2 bg-brand-red-light text-primary font-bold rounded-lg text-label-md">LUN</div>
              <div className="p-3 border border-neutral-gray-200 rounded-lg bg-surface space-y-2">
                <span className="font-label-md text-[10px] text-secondary">08:00 - 10:00</span>
                <p className="font-label-md text-label-md font-bold leading-tight">Algorithmique Avancée</p>
                <span className="text-[10px] text-primary flex items-center gap-1"><span translate="no" className="material-symbols-outlined text-xs">location_on</span>Amphi A</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-center py-2 text-secondary font-bold rounded-lg text-label-md">MAR</div>
              <div className="p-3 border border-neutral-gray-200 rounded-lg bg-surface space-y-2 opacity-50">
                <span className="font-label-md text-[10px] text-secondary">09:00 - 12:00</span>
                <p className="font-label-md text-label-md font-bold leading-tight">Projet Web Framework</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-center py-2 text-secondary font-bold rounded-lg text-label-md">MER</div>
              <div className="p-3 bg-brand-red-deep text-white rounded-lg space-y-2 shadow-md relative">
                <span className="absolute -top-1 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span></span>
                <span className="font-label-md text-[10px] opacity-80">MAINTENANT</span>
                <p className="font-label-md text-label-md font-bold leading-tight">Machine Learning Basics</p>
                <span className="text-[10px] flex items-center gap-1"><span translate="no" className="material-symbols-outlined text-xs">videocam</span>En Ligne</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-center py-2 text-secondary font-bold rounded-lg text-label-md">JEU</div>
              <div className="p-3 border border-neutral-gray-200 rounded-lg bg-surface space-y-2">
                <span className="font-label-md text-[10px] text-secondary">14:00 - 16:00</span>
                <p className="font-label-md text-label-md font-bold leading-tight">Systèmes d'Information</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-center py-2 text-secondary font-bold rounded-lg text-label-md">VEN</div>
              <div className="p-3 border border-neutral-gray-200 rounded-lg bg-surface space-y-2">
                <span className="font-label-md text-[10px] text-secondary">10:00 - 12:00</span>
                <p className="font-label-md text-label-md font-bold leading-tight">Anglais Technique</p>
              </div>
            </div>
          </div>
        </section>

        {/* Exam / AI Proctoring Widget (Span 4) */}
        <section className="col-span-12 lg:col-span-4 bg-gradient-to-br from-surface to-brand-red-light border-2 border-primary/20 rounded-2xl p-6 shadow-lg h-[400px] flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
          
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-title-lg text-title-lg font-bold flex items-center gap-2">
              <span translate="no" className="material-symbols-outlined text-primary">record_voice_over</span>
              Examen en direct
            </h3>
            <span className="animate-pulse flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-error"></span>
            </span>
          </div>

          <div className="flex-grow flex flex-col justify-center space-y-4">
            <div className="text-center">
              <h4 className="text-2xl font-black text-on-surface mb-1">Architecture Réseau</h4>
              <p className="text-primary font-bold text-label-md">Examen Final - Semestre 2</p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-md rounded-xl p-4 border border-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-label-md text-secondary font-bold">Durée</span>
                <span className="font-bold">02:00:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-label-md text-secondary font-bold">Surveillance</span>
                <span className="flex items-center gap-1 text-success-green font-bold text-label-md">
                  <span translate="no" className="material-symbols-outlined text-[16px]">visibility</span>
                  IA Active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-label-md text-secondary font-bold">Caméra/Micro</span>
                <span className="flex items-center gap-1 text-success-green font-bold text-label-md">
                  <span translate="no" className="material-symbols-outlined text-[16px]">check_circle</span>
                  Requis
                </span>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-red-deep hover:shadow-lg transition-all active:scale-95">
            <span translate="no" className="material-symbols-outlined">play_circle</span>
            Démarrer l'examen
          </button>
        </section>

        {/* Favorite Courses Widget (Span 8) */}
        <section className="col-span-12 lg:col-span-8 space-y-6">
          <h3 className="font-title-lg text-title-lg flex items-center gap-2">
            <span translate="no" className="material-symbols-outlined text-primary">star</span>
            Cours Favoris & Récents
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Course Card 1 */}
            <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="h-32 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCT3X_PhPwfEUMxZnYnBM-t7V4eW60nf0eiv-cTXeZb6EDvp_7xKnG2mfRhtgadPBEJG06qM-4a_z8JJDTiH00YKZOCQ1WYuiI32rRdfrIRws-4LHhnowcyrxkq_I5yUIKX_ObgvD6bxM3RmC6wIB-R2E78b8T_i1crnyx327YPu4wbOAhcXI91gu4P3u0aOjxcb-2gqJVsg0dqOF-IHwTN9Y9417IX6DjlDTa3ml0oVoZyEK3hMF03Cwf2Uayxgwzf9oochijfL1w')" }}></div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-title-lg text-title-lg group-hover:text-primary transition-colors">Développement Backend Node.js</h4>
                  <span translate="no" className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
                <div className="w-full bg-neutral-gray-200 h-2 rounded-full mb-4">
                  <div className="bg-primary h-full rounded-full" style={{ width: '75%' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-label-md text-secondary">75% Complété</span>
                  <a className="text-primary font-bold text-label-md hover:underline" href="#">[ Voir Plus ]</a>
                </div>
              </div>
            </div>

            {/* Course Card 2 */}
            <div className="bg-white border border-neutral-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="h-32 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgM6aTiLdk--qRi8uzjLOe2TUkg_IXcERYO0LueF9IC6LtYaxzCGr0LASMBVoUGGCp_bwvsblrwVfd8I3LeoeNYrF-8PmMFlfGI2aIzn1K74zQIzz6tLD0aIUgR1HJsV2kaF3HfkAu6MCkDm_x8CyZWZX8XkJ8FzrdOwTi1QjtScPhy6qN_Y2TsAW0VjF3E-Xu_SRx2chcUeHk0aedqhQW41F6ddJM4TsO2rosV6oWaqBG99ITY0kEbkVKaWOIlpy0Ph5J61zWSWw')" }}></div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-title-lg text-title-lg group-hover:text-primary transition-colors">Intelligence Artificielle</h4>
                  <span translate="no" className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
                <div className="w-full bg-neutral-gray-200 h-2 rounded-full mb-4">
                  <div className="bg-primary h-full rounded-full" style={{ width: '32%' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-label-md text-secondary">32% Complété</span>
                  <a className="text-primary font-bold text-label-md hover:underline" href="#">[ Voir Plus ]</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Tutor Assistant Panel (Span 4) */}
        <section className="col-span-12 lg:col-span-4 bg-white/80 backdrop-blur-md border-2 border-primary/10 rounded-xl p-6 shadow-sm flex flex-col relative overflow-hidden h-fit">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-red-deep rounded-full flex items-center justify-center text-white shadow-lg">
                <span translate="no" className="material-symbols-outlined">smart_toy</span>
              </div>
              <div>
                <h3 className="font-title-lg text-title-lg">Tuteur IA École 221</h3>
                <p className="text-[10px] text-success-green font-bold flex items-center gap-1 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-green"></span> En ligne
                </p>
              </div>
            </div>
            <div className="bg-brand-red-light p-4 rounded-lg">
              <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                "Bonjour Abdoulaye ! J'ai remarqué que votre prochain examen est sur les <strong>Arbres Binaires</strong>. Voulez-vous une session de révision rapide ?"
              </p>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left p-3 border border-neutral-gray-200 rounded-lg text-label-md hover:bg-white transition-colors flex items-center justify-between">
                Commencer la révision
                <span translate="no" className="material-symbols-outlined text-sm">arrow_forward_ios</span>
              </button>
              <button className="w-full text-left p-3 border border-neutral-gray-200 rounded-lg text-label-md hover:bg-white transition-colors flex items-center justify-between">
                Poser une question spécifique
                <span translate="no" className="material-symbols-outlined text-sm">arrow_forward_ios</span>
              </button>
            </div>
            <div className="relative">
              <input className="w-full pl-4 pr-12 py-3 bg-white border border-neutral-gray-200 rounded-xl text-body-md focus:border-primary focus:ring-0" placeholder="Comment puis-je vous aider ?" type="text" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg active:scale-95 duration-150">
                <span translate="no" className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
