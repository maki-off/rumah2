import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <Logo />
              <div>
                <h3 className="font-raleway font-bold">Rumah Global</h3>
                <p className="text-xs text-white/70">International Logistics & Finance</p>
              </div>
            </Link>
            <p className="text-sm text-white/80 font-roboto leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-raleway font-semibold">{t('footer.services.title')}</h4>
            <ul className="space-y-2 text-sm font-roboto">
              <li><Link to="/services" className="text-white/80 hover:text-accent transition-colors">{t('footer.services.logistics')}</Link></li>
              <li><Link to="/services/transfers" className="text-white/80 hover:text-accent transition-colors">{t('footer.services.transfers')}</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-accent transition-colors">{t('footer.services.customs')}</Link></li>
              <li><Link to="/calculator" className="text-white/80 hover:text-accent transition-colors">{t('footer.services.calculator')}</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-accent transition-colors">{t('footer.services.consulting')}</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-raleway font-semibold">{t('footer.navigation.title')}</h4>
            <ul className="space-y-2 text-sm font-roboto">
              <li><Link to="/cases" className="text-white/80 hover:text-accent transition-colors">{t('footer.navigation.cases')}</Link></li>
              <li><Link to="/about" className="text-white/80 hover:text-accent transition-colors">{t('footer.navigation.about')}</Link></li>
              <li><Link to="/faq" className="text-white/80 hover:text-accent transition-colors">{t('footer.navigation.faq')}</Link></li>
              <li><Link to="/contacts" className="text-white/80 hover:text-accent transition-colors">{t('footer.navigation.contacts')}</Link></li>
              <li><Link to="/calculator#logistics" className="text-white/80 hover:text-accent transition-colors">{t('footer.navigation.calculator')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-raleway font-semibold">{t('footer.contacts.title')}</h4>
            <ul className="space-y-3 text-sm font-roboto">
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-accent" />
                <a href="tel:+74951486197" className="text-white/80 hover:text-accent transition-colors">
                  +7 (495) 148 61 97
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-accent" />
                <a href="mailto:mail@rumah.global" className="text-white/80 hover:text-accent transition-colors">
                  mail@rumah.global
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MessageCircle size={16} className="text-accent" />
                <a href="https://wa.me/74951486197" className="text-white/80 hover:text-accent transition-colors">
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MessageCircle size={16} className="text-accent" />
                <a href="https://t.me/rumahglobal" className="text-white/80 hover:text-accent transition-colors">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-sm text-white/60 font-roboto">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};