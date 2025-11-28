import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { About } from './components/About';
import { DownloadSection } from './components/Download';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-primary">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <DownloadSection />
        <Contact />
      </main>
      <footer className="bg-accent text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Gestion-ando. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
