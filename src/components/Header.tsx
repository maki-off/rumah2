import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navigation = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.cases'), href: '/cases' },
    { name: t('nav.calculator'), href: '/calculator#logistics' },
    { name: t('nav.faq'), href: '/faq' },
    { name: t('nav.contacts'), href: '/contacts' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed w-full z-50 bg-primary/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-3">
            <Logo />
            <div>
              <h1 className="text-xl font-raleway font-bold text-white">Rumah Global</h1>
              <p className="text-xs text-white/70">International Logistics & Finance</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-roboto transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-white/90 hover:text-accent'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <LanguageSwitcher />
            <a
              href="tel:+74951486197"
              className="text-white/90 hover:text-accent transition-colors"
              title="Позвонить нам"
            >
              <PhoneCall size={20} />
            </a>
            <Link
              to="/contacts"
              className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-roboto font-medium transition-colors duration-200"
            >
              {t('nav.contacts')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4">
            <nav className="space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block text-sm font-roboto transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-accent'
                      : 'text-white/90 hover:text-accent'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <LanguageSwitcher />
                <a
                  href="tel:+74951486197"
                  className="text-white/90 hover:text-accent transition-colors inline-block"
                  title="Позвонить нам"
                >
                  <PhoneCall size={20} />
                </a>
                <Link
                  to="/contacts"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-roboto font-medium transition-colors duration-200 inline-block"
                >
                  {t('nav.contacts')}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};