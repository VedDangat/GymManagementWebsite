import React, { useState } from 'react';
import { AppScreen } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScreenSwitcher } from './components/ScreenSwitcher';
import { HomeView } from './views/HomeView';
import { FeaturesView } from './views/FeaturesView';
import { MembershipsView } from './views/MembershipsView';
import { TrainersView } from './views/TrainersView';
import { ContactView } from './views/ContactView';
import { LoginView } from './views/LoginView';
import { RegisterView } from './views/RegisterView';
import { ForgotPasswordView } from './views/ForgotPasswordView';
import { AdminDashboard } from './views/admin/AdminDashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');

  const handleNavigate = (screen: AppScreen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // When inside the Admin Portal, render the full screen dashboard directly
  if (currentScreen === 'admin') {
    return (
      <div className="min-h-screen bg-[#070b14] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
        <AdminDashboard onNavigate={handleNavigate} />
        <ScreenSwitcher currentScreen={currentScreen} onSelectScreen={handleNavigate} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] flex flex-col justify-between selection:bg-orange-500 selection:text-white">
      {/* Public Top Navbar */}
      <Navbar currentScreen={currentScreen} onNavigate={handleNavigate} />

      {/* Main Screen Content Router */}
      <main className="flex-grow">
        {currentScreen === 'home' && <HomeView onNavigate={handleNavigate} />}
        {currentScreen === 'features' && <FeaturesView onNavigate={handleNavigate} />}
        {currentScreen === 'memberships' && <MembershipsView onNavigate={handleNavigate} />}
        {currentScreen === 'trainers' && <TrainersView onNavigate={handleNavigate} />}
        {currentScreen === 'contact' && <ContactView onNavigate={handleNavigate} />}
        {currentScreen === 'login' && <LoginView onNavigate={handleNavigate} onLoginSuccess={() => handleNavigate('admin')} />}
        {currentScreen === 'register' && <RegisterView onNavigate={handleNavigate} onRegisterSuccess={() => handleNavigate('admin')} />}
        {currentScreen === 'forgot-password' && <ForgotPasswordView onNavigate={handleNavigate} />}
      </main>

      {/* Public Footer (rendered on non-admin screens) */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating 1-Click Screen Navigator for quick review of all 9 screens */}
      <ScreenSwitcher currentScreen={currentScreen} onSelectScreen={handleNavigate} />
    </div>
  );
}
