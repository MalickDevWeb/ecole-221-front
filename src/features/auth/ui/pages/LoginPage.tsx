import React from 'react';
import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  return (
    <main className="flex flex-col md:flex-row h-screen w-screen overflow-hidden bg-background">
      {/* Left Section: Image (Top on mobile, Left on desktop) */}
      <section className="flex h-[35%] md:h-full w-full md:w-1/2 lg:w-[55%] relative overflow-hidden bg-neutral-gray-200 shrink-0">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCvQL9_EMnd-N8W7X6w_OplACkDHFQ2l5MtwjdkpWqC-SiZYTIVwNT70mNifCg4W_qtdT8LM-fj6hrYsRn-p0vAcHgRtJ-5KwQetUaRxPKNb19rYinpegcRSyxMOkdU35KewlOk9C58WlFL9Pie8-oEUlyz_lJmZkHAO4ft4lTH_4SRIl0uzFcqVGXxmVElfIsXtoHED3Bz62V7f8msM_49hz5NI0WPQ9YT5eLhy5NpxI7T_NuLoEx9XaSvQLgUTcjnqiTVsuiKD7o')" }}
        ></div>
        {/* Subtle overlay if needed */}
      </section>

      {/* Right Section: Login Form Container */}
      <section className="w-full flex-grow md:h-full md:w-1/2 lg:w-[45%] bg-white flex flex-col overflow-y-auto overflow-x-hidden no-scrollbar rounded-t-[40px] md:rounded-t-none md:rounded-l-[40px] shadow-[0_-10px_30px_rgba(0,0,0,0.05)] md:shadow-[-10px_0_30px_rgba(0,0,0,0.05)] relative z-10 -mt-8 md:mt-0 md:-ml-8 items-center justify-center">
        
        <div className="w-full max-w-sm lg:max-w-md animate-fade-in px-6 lg:px-8 py-8 flex flex-col h-full justify-center">
          
          {/* Logo & Header */}
          <div className="text-center mb-10">
            <h1 className="text-brand-red-deep font-display-lg text-4xl font-bold tracking-tight mb-2">ÉCOLE <span className="text-on-surface">221</span></h1>
            <p className="text-secondary text-sm font-body-md">Sénégal • Plateforme Éducative</p>
          </div>

          <div className="mb-8">
            <h2 className="font-headline-lg text-[28px] lg:text-[32px] text-on-surface mb-2 font-bold">Connexion</h2>
            <p className="font-body-md text-secondary">Connectez-vous à votre espace École 221.</p>
          </div>
          
          <LoginForm />

          {/* Institutional Footer */}
          <div className="mt-12 text-center text-secondary font-body-md text-xs space-y-4">
            <p>
              En vous connectant, vous acceptez les <a href="#" className="font-semibold text-on-surface hover:underline">Mentions légales</a> et la <a href="#" className="font-semibold text-on-surface hover:underline">Politique de confidentialité</a>.
            </p>
            <div className="flex justify-center items-center gap-6 pt-2">
              <a href="#" className="flex items-center gap-1 hover:text-brand-red-deep transition-colors">
                <span translate="no" className="material-symbols-outlined text-[16px]">language</span>
                Français
              </a>
              <a href="#" className="flex items-center gap-1 hover:text-brand-red-deep transition-colors">
                <span translate="no" className="material-symbols-outlined text-[16px]">help_outline</span>
                Besoin d'aide ?
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
