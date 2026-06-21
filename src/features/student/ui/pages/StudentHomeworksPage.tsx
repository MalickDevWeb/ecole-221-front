
export function StudentHomeworksPage() {
  return (
    <section className="max-w-[1280px] mx-auto p-4 md:p-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="font-headline-lg text-4xl text-on-surface font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-brand-red-deep">Gestion des Travaux</h2>
          <p className="text-on-surface-variant font-body-lg max-w-2xl mt-2">Gérez vos soumissions, suivez vos échéances et optimisez votre temps avec l'analyse prédictive IA.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-surface-container-high rounded-lg p-1">
            <button className="p-2 rounded bg-white shadow-sm text-primary flex items-center justify-center">
              <span translate="no" className="material-symbols-outlined">grid_view</span>
            </button>
            <button className="p-2 rounded text-secondary hover:text-primary flex items-center justify-center">
              <span translate="no" className="material-symbols-outlined">format_list_bulleted</span>
            </button>
          </div>
          <button className="bg-gradient-to-r from-primary to-brand-red-deep text-white px-6 py-2.5 rounded-xl font-label-md flex items-center gap-2 hover:shadow-lg transition-all active:scale-95 shadow-md font-bold">
            <span translate="no" className="material-symbols-outlined text-sm">add</span>
            Nouvelle Soumission
          </button>
        </div>
      </div>

      {/* AI Insights Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="md:col-span-3 bg-primary-container text-on-primary-container p-6 rounded-xl flex items-center justify-between relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span translate="no" className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <span className="font-label-md uppercase tracking-wider opacity-90 font-bold">AI Workload Insight</span>
            </div>
            <h3 className="font-headline-md text-2xl font-bold mb-2">Charge de travail élevée prévue pour la semaine 12</h3>
            <p className="font-body-md opacity-85 max-w-lg">Nous prévoyons un pic de 24h de travail personnel. Nous vous suggérons de commencer le "Projet Web Avancé" dès aujourd'hui pour lisser votre effort.</p>
            <div className="mt-4 flex gap-4">
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg">
                <span className="block text-2xl font-bold">85%</span>
                <span className="text-[10px] uppercase opacity-70 font-bold">Saturation</span>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg">
                <span className="block text-2xl font-bold">3</span>
                <span className="text-[10px] uppercase opacity-70 font-bold">Deadlines</span>
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 pointer-events-none opacity-20 group-hover:scale-110 transition-transform duration-700">
            {/* Pattern/Image Placeholder */}
          </div>
        </div>
        <div className="bg-white border border-neutral-gray-200 p-6 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="font-label-md text-secondary uppercase font-bold">Moyenne de Classe</span>
            <span translate="no" className="material-symbols-outlined text-secondary">trending_up</span>
          </div>
          <div>
            <span className="text-4xl font-bold text-primary">15.4</span>
            <span className="text-on-surface-variant font-label-md ml-1 font-bold">/ 20</span>
          </div>
          <div className="mt-4 pt-4 border-t border-neutral-gray-200">
            <p className="text-secondary text-label-md font-bold">Vous êtes dans le top 15%</p>
          </div>
        </div>
      </div>

      {/* Advanced Filters Bar */}
      <div className="bg-white border border-neutral-gray-200 rounded-xl p-4 mb-8 flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px] relative">
          <span translate="no" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray-600 text-sm">filter_list</span>
          <select aria-label="Filtrer par cours" className="w-full pl-10 pr-4 py-2 bg-transparent border-none focus:ring-0 text-body-md appearance-none cursor-pointer outline-none">
            <option>Tous les cours</option>
            <option>Développement Fullstack</option>
            <option>Data Science</option>
            <option>UI/UX Design</option>
            <option>Marketing Digital</option>
          </select>
        </div>
        <div className="h-6 w-px bg-neutral-gray-200 hidden md:block"></div>
        <div className="flex items-center gap-2">
          <span className="text-label-md text-secondary font-bold">Priorité:</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-label-md rounded-full bg-brand-red-light text-primary border border-primary font-bold">Toutes</button>
            <button className="px-3 py-1 text-label-md rounded-full bg-surface-container-low text-secondary hover:bg-brand-red-light transition-colors font-bold">Haute</button>
            <button className="px-3 py-1 text-label-md rounded-full bg-surface-container-low text-secondary hover:bg-brand-red-light transition-colors font-bold">Normale</button>
          </div>
        </div>
        <div className="h-6 w-px bg-neutral-gray-200 hidden md:block"></div>
        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-2">
            <span className="text-label-md text-secondary font-bold">Trier par:</span>
            <button className="flex items-center gap-1 text-body-md font-medium text-on-surface font-bold">
              Date d'échéance
              <span translate="no" className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Board Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* À Faire */}
        <div className="flex flex-col gap-4 min-h-[calc(100vh-350px)]">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neutral-gray-600"></span>
              <h4 className="font-title-lg text-lg font-bold">À Faire</h4>
              <span className="text-label-md bg-neutral-gray-200 px-2 py-0.5 rounded-full text-secondary font-bold">3</span>
            </div>
            <button translate="no" className="material-symbols-outlined text-secondary hover:text-primary">more_horiz</button>
          </div>
          
          {/* Task Card 1 */}
          <div className="bg-white border border-neutral-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <span className="bg-brand-red-light text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">UI/UX Design</span>
              <span translate="no" className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">edit</span>
            </div>
            <h5 className="font-title-lg text-on-surface mb-2 font-bold">Wireframing Dashboard Portal</h5>
            <p className="text-body-md text-on-surface-variant line-clamp-2 mb-4">Créer les wireframes basse fidélité pour le module de gestion des notes.</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-error text-label-md font-bold">
                <span translate="no" className="material-symbols-outlined text-sm">schedule</span>
                2 jours restants
              </div>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border-2 border-white bg-secondary-container flex items-center justify-center text-[10px] font-bold">JD</div>
              </div>
            </div>
          </div>

          {/* Task Card 2 */}
          <div className="bg-white border border-neutral-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Marketing</span>
              <span translate="no" className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">edit</span>
            </div>
            <h5 className="font-title-lg text-on-surface mb-2 font-bold">Analyse de Marché EdTech</h5>
            <p className="text-body-md text-on-surface-variant line-clamp-2 mb-4">Étude comparative des plateformes LMS majeures en Afrique de l'Ouest.</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-secondary text-label-md font-bold">
                <span translate="no" className="material-symbols-outlined text-sm">schedule</span>
                12 Oct
              </div>
            </div>
          </div>
        </div>

        {/* En Cours / Dépôt */}
        <div className="flex flex-col gap-4 min-h-[calc(100vh-350px)]">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <h4 className="font-title-lg text-lg font-bold">En Cours / Dépôt</h4>
              <span className="text-label-md bg-primary-container/20 text-primary px-2 py-0.5 rounded-full font-bold">1</span>
            </div>
            <button translate="no" className="material-symbols-outlined text-secondary hover:text-primary">more_horiz</button>
          </div>
          
          {/* Drag & Drop Card */}
          <div className="bg-white border-2 border-dashed border-neutral-gray-200 p-6 rounded-xl flex flex-col items-center justify-center text-center hover:border-primary transition-all group cursor-pointer bg-surface-container-lowest">
            <div className="w-12 h-12 bg-brand-red-light rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span translate="no" className="material-symbols-outlined text-primary">upload_file</span>
            </div>
            <h5 className="font-title-lg text-on-surface mb-1 font-bold">Dépôt Actif : Algo & Data</h5>
            <p className="text-label-md text-on-surface-variant mb-4">Glissez votre PDF ou ZIP ici pour soumettre le TP n°4.</p>
            <button className="text-primary font-label-md font-bold hover:underline">[ Parcourir les fichiers ]</button>
          </div>

          {/* Ongoing Task 1 */}
          <div className="bg-white border-l-4 border-l-primary border-y border-r border-neutral-gray-200 p-4 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <span className="bg-primary-container/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Algo & Structure</span>
              <span className="text-label-md text-primary font-bold">65%</span>
            </div>
            <h5 className="font-title-lg text-on-surface mb-2 font-bold">TP Arbres Binaires</h5>
            <div className="w-full bg-neutral-gray-200 h-1 rounded-full mb-4">
              <div className="bg-primary h-1 rounded-full" style={{ width: '65%' }}></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-label-md text-secondary font-bold">Dernière modif: Il y a 2h</span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border-2 border-white bg-primary-container flex items-center justify-center">
                  <span translate="no" className="material-symbols-outlined text-[12px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soumis / Terminé */}
        <div className="flex flex-col gap-4 min-h-[calc(100vh-350px)]">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success-green"></span>
              <h4 className="font-title-lg text-lg font-bold">Soumis</h4>
              <span className="text-label-md bg-success-green/20 text-success-green px-2 py-0.5 rounded-full font-bold">2</span>
            </div>
            <button translate="no" className="material-symbols-outlined text-secondary hover:text-primary">more_horiz</button>
          </div>
          
          {/* Completed Card 1 */}
          <div className="bg-surface-container-low border border-neutral-gray-200 p-4 rounded-xl opacity-80 hover:opacity-100 transition-opacity cursor-pointer grayscale-[0.5] hover:grayscale-0">
            <div className="flex justify-between items-center mb-3">
              <span className="bg-neutral-gray-200 text-neutral-gray-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Base de Données</span>
              <span translate="no" className="material-symbols-outlined text-success-green">check_circle</span>
            </div>
            <h5 className="font-title-lg text-on-surface mb-1 line-through opacity-50 font-bold">Requêtes SQL Avancées</h5>
            <p className="text-label-md text-success-green font-bold">Note: 18/20</p>
          </div>

          {/* Completed Card 2 */}
          <div className="bg-surface-container-low border border-neutral-gray-200 p-4 rounded-xl opacity-80 hover:opacity-100 transition-opacity cursor-pointer grayscale-[0.5] hover:grayscale-0">
            <div className="flex justify-between items-center mb-3">
              <span className="bg-neutral-gray-200 text-neutral-gray-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Anglais Pro</span>
              <span translate="no" className="material-symbols-outlined text-success-green">check_circle</span>
            </div>
            <h5 className="font-title-lg text-on-surface mb-1 line-through opacity-50 font-bold">Presentation Pitch</h5>
            <p className="text-label-md text-secondary italic font-bold">En attente de correction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
