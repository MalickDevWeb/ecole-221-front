import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { ROUTES } from '@/shared/constants';

export function StudentLayout() {
  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex">
      {/* Side Navigation Shell */}
      <aside className="hidden md:flex flex-col h-screen py-8 px-4 gap-4 bg-[#fff8f7] border-r border-neutral-gray-200 w-64 fixed left-0 top-0 z-50">
        <div className="mb-6 px-2">
          <h1 className="font-slogan-accent text-slogan-accent text-brand-red-deep tracking-widest uppercase">Student Portal</h1>
          <p className="text-secondary font-label-md">Academic Year 2023-24</p>
        </div>
        
        <nav className="flex flex-col gap-1 flex-grow">
          <NavLink 
            to={ROUTES.student.dashboard} 
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 font-label-md text-[14px] rounded-xl transition-all duration-200 ${isActive ? 'bg-primary text-white shadow-md font-bold' : 'text-neutral-gray-600 hover:bg-white hover:shadow-sm hover:text-primary'}`}
          >
            <span translate="no" className="material-symbols-outlined">dashboard</span>
            Dashboard
          </NavLink>
          <NavLink 
            to={ROUTES.student.cours} 
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 font-label-md text-[14px] rounded-xl transition-all duration-200 ${isActive ? 'bg-primary text-white shadow-md font-bold' : 'text-neutral-gray-600 hover:bg-white hover:shadow-sm hover:text-primary'}`}
          >
            <span translate="no" className="material-symbols-outlined">school</span>
            My Courses
          </NavLink>
          <NavLink 
            to={ROUTES.student.planning} 
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 font-label-md text-[14px] rounded-xl transition-all duration-200 ${isActive ? 'bg-primary text-white shadow-md font-bold' : 'text-neutral-gray-600 hover:bg-white hover:shadow-sm hover:text-primary'}`}
          >
            <span translate="no" className="material-symbols-outlined">calendar_today</span>
            Schedule
          </NavLink>
          <NavLink 
            to={ROUTES.student.devoirs} 
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 font-label-md text-[14px] rounded-xl transition-all duration-200 ${isActive ? 'bg-primary text-white shadow-md font-bold' : 'text-neutral-gray-600 hover:bg-white hover:shadow-sm hover:text-primary'}`}
          >
            <span translate="no" className="material-symbols-outlined">assignment</span>
            Homework
          </NavLink>
          <NavLink 
            to={ROUTES.student.notes} 
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 font-label-md text-[14px] rounded-xl transition-all duration-200 ${isActive ? 'bg-primary text-white shadow-md font-bold' : 'text-neutral-gray-600 hover:bg-white hover:shadow-sm hover:text-primary'}`}
          >
            <span translate="no" className="material-symbols-outlined">grade</span>
            Grades
          </NavLink>
        </nav>
        
        <div className="mt-auto space-y-2">
          <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-label-md text-[14px] hover:bg-brand-red-deep hover:shadow-lg transition-all shadow-md font-bold">
            <span translate="no" className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
            AI Tutor Assistant
          </button>
          <div className="pt-4 border-t border-neutral-gray-200">
            <a className="flex items-center gap-3 px-3 py-2 text-secondary hover:bg-secondary-container/50 font-label-md text-label-md rounded-lg" href="#">
              <span translate="no" className="material-symbols-outlined">settings</span>
              Settings
            </a>
            <a className="flex items-center gap-3 px-3 py-2 text-secondary hover:bg-secondary-container/50 font-label-md text-label-md rounded-lg" href="#">
              <span translate="no" className="material-symbols-outlined">logout</span>
              Logout
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <div className="flex-1 md:ml-64 bg-background min-h-screen pb-20 md:pb-0 flex flex-col min-w-0 max-w-[100vw] overflow-x-hidden">
        {/* Top Navigation Bar */}
        <header className="w-full top-0 sticky z-40 bg-surface border-b border-neutral-gray-200">
          <div className="flex justify-between items-center px-4 md:px-8 max-w-[1280px] mx-auto h-16">
            <div className="flex items-center gap-4 md:gap-8">
              <div className="flex items-center gap-4 md:hidden">
                <span translate="no" className="material-symbols-outlined text-primary cursor-pointer">menu</span>
                <span className="font-headline-md text-headline-md font-bold text-primary">École 221</span>
              </div>
              <span className="hidden md:block font-headline-md text-headline-md font-bold text-primary">École 221</span>
              
              <nav className="hidden lg:flex items-center gap-6">
                <NavLink to={ROUTES.student.dashboard} className={({isActive}) => isActive ? "text-primary border-b-2 border-primary font-bold pb-1 font-body-md" : "text-secondary hover:text-primary font-body-md transition-colors"}>Dashboard</NavLink>
                <NavLink to={ROUTES.student.cours} className={({isActive}) => isActive ? "text-primary border-b-2 border-primary font-bold pb-1 font-body-md" : "text-secondary hover:text-primary font-body-md transition-colors"}>Courses</NavLink>
                <NavLink to={ROUTES.student.planning} className={({isActive}) => isActive ? "text-primary border-b-2 border-primary font-bold pb-1 font-body-md" : "text-secondary hover:text-primary font-body-md transition-colors"}>Schedule</NavLink>
                <NavLink to={ROUTES.student.devoirs} className={({isActive}) => isActive ? "text-primary border-b-2 border-primary font-bold pb-1 font-body-md" : "text-secondary hover:text-primary font-body-md transition-colors"}>Homework</NavLink>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <span translate="no" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-gray-600">search</span>
                <input className="pl-10 pr-4 py-2 bg-surface-container-low border border-neutral-gray-200 rounded-lg text-body-md focus:ring-primary focus:border-primary outline-none transition-all w-48 md:w-64" placeholder="Rechercher..." type="text" />
              </div>
              <button className="material-symbols-outlined text-secondary hover:bg-brand-red-light p-2 rounded-full transition-colors active:scale-95">notifications</button>
              <div className="h-8 w-8 rounded-full bg-primary overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmERxxF3V4EEldoh3uin-XFP2DTQjXkMwhI3YGOa_QbspY6gUJ2r1m6-hGFoZedcLdizus7jBzVWv5bCdknIbVS1osPcl0umDxwjuMJyE5s_1KVOFNgL04X0dZqIf-840C0gQYzmIbQeWzaMp2qdOI2wI4N3To2QqRKyQ-hcrQHdm0f-tl9RhNsm_pCbS9SZ--zYhDoyRoa7SYUNeA_dLliSNc8wq3lsF6dpewtChh7dtAHQnJrFvRG7k_HTx6SAQmGC4D8g5viKw" alt="Profil" />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-grow">
          <Outlet />
        </main>

        {/* Desktop Footer */}
        <footer className="hidden md:block w-full mt-auto bg-surface-container-highest border-t border-neutral-gray-200">
          <div className="flex justify-between items-center py-8 px-8 max-w-[1280px] mx-auto">
            <div className="flex flex-col gap-2">
              <span className="font-headline-md text-headline-md text-primary">École 221</span>
              <p className="text-on-surface-variant/70 font-label-md">© 2024 École 221. All rights reserved.</p>
            </div>
            <div className="flex gap-6 mt-6 md:mt-0">
              <a className="text-on-surface-variant/70 hover:text-primary transition-colors font-label-md" href="#">Support</a>
              <a className="text-on-surface-variant/70 hover:text-primary transition-colors font-label-md" href="#">Privacy</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Navigation Shell */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-neutral-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] flex justify-around items-center h-16 px-2 pb-safe z-[60]">
        <NavLink to={ROUTES.student.dashboard} className={({isActive}) => `flex flex-col items-center justify-center rounded-xl px-3 py-1 scale-95 transition-transform duration-150 ${isActive ? 'bg-primary-container text-on-primary-container' : 'text-neutral-gray-600 hover:text-primary'}`}>
          <span translate="no" className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-label-md">Home</span>
        </NavLink>
        <NavLink to={ROUTES.student.cours} className={({isActive}) => `flex flex-col items-center justify-center rounded-xl px-3 py-1 scale-95 transition-transform duration-150 ${isActive ? 'bg-primary-container text-on-primary-container' : 'text-neutral-gray-600 hover:text-primary'}`}>
          <span translate="no" className="material-symbols-outlined">school</span>
          <span className="text-[10px] font-label-md">Courses</span>
        </NavLink>
        <NavLink to={ROUTES.student.planning} className={({isActive}) => `flex flex-col items-center justify-center rounded-xl px-3 py-1 scale-95 transition-transform duration-150 ${isActive ? 'bg-primary-container text-on-primary-container' : 'text-neutral-gray-600 hover:text-primary'}`}>
          <span translate="no" className="material-symbols-outlined">calendar_today</span>
          <span className="text-[10px] font-label-md">Schedule</span>
        </NavLink>
        <NavLink to={ROUTES.student.devoirs} className={({isActive}) => `flex flex-col items-center justify-center rounded-xl px-3 py-1 scale-95 transition-transform duration-150 ${isActive ? 'bg-primary-container text-on-primary-container' : 'text-neutral-gray-600 hover:text-primary'}`}>
          <span translate="no" className="material-symbols-outlined">assignment</span>
          <span className="text-[10px] font-label-md">Devoirs</span>
        </NavLink>
      </nav>
    </div>
  );
}
