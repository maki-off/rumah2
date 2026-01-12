import React from 'react';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CasesPage } from './pages/CasesPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { FAQPage } from './pages/FAQPage';
import { ContactsPage } from './pages/ContactsPage';
import { AboutPage } from './pages/AboutPage';
import { TruckingPage } from './pages/services/TruckingPage';
import { SeaFreightPage } from './pages/services/SeaFreightPage';
import { AirFreightPage } from './pages/services/AirFreightPage';
import { RailFreightPage } from './pages/services/RailFreightPage';
import { TransfersPage } from './pages/services/TransfersPage';

// Компонент для прокрутки к началу страницы
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-light">
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services/trucking" element={<TruckingPage />} />
            <Route path="/services/sea-freight" element={<SeaFreightPage />} />
            <Route path="/services/air-freight" element={<AirFreightPage />} />
            <Route path="/services/rail-freight" element={<RailFreightPage />} />
            <Route path="/services/transfers" element={<TransfersPage />} />
          </Routes>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;