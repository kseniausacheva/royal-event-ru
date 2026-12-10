import React from 'react';
import { Instagram, Facebook, Linkedin, Send, MessageCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useLocalizedPath } from '../hooks/useLocalizedPath';
import { Link } from 'react-router-dom';
import WhatsAppIcon from './WhatsAppIcon';
import TidsRecognition from './TidsRecognition';
import { companyOffices } from '../content/offices';

const Footer = () => {
  const { t, language } = useLanguage();
  const lp = useLocalizedPath();

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/royalevent_mice_egypt', label: 'Instagram' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/ksenia-usacheva-b5a7b23b5/', label: 'LinkedIn' },
    { icon: Send, href: 'https://t.me/kseniamerry', label: 'Telegram' },
    { icon: WhatsAppIcon, href: 'https://wa.me/79261233328', label: 'WhatsApp' },
    { icon: MessageCircle, href: 'https://max.ru/u/f9LHodD0cOI6NopEpkHgITsu_AIEFyrbBPaFkURFR2kn3i3inUUuT4dKLgQ', label: 'Max' },
  ];

  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-royal-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link to="/" className="group">
            <img src="/logo-la-royal-event.png" alt={language === 'ru' ? 'La Royal Event — MICE-агентство' : 'La Royal Event — MICE agency'} loading="lazy" decoding="async" width="1000" height="852" className="h-24 w-auto group-hover:opacity-80 transition-opacity" />
          </Link>
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-[0.3em]">
            {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
          {socialLinks.map((social, i) => (
            <a 
              key={i} 
              href={social.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-royal-pink hover:text-royal-pink transition-all group"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 flex flex-col lg:flex-row gap-8 lg:items-start lg:justify-between">
        <div className="grid sm:grid-cols-2 gap-8 text-sm text-white/65">
          {companyOffices.map((office) => (
            <address key={office.id} className="not-italic leading-7 max-w-sm">
              <p className="font-semibold text-white mb-2">{office.name[language]}</p>
              {office.displayLines.map((line) => <span className="block" key={line}>{line}</span>)}
            </address>
          ))}
        </div>
        <TidsRecognition compact />
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <nav aria-label={language === 'ru' ? 'Разделы сайта' : 'Site sections'} className="flex flex-col gap-4">
          {([
            ['/tickets', t.nav.tickets],
            ['/programmy', t.nav.programs],
            ['/cruises', t.nav.cruises],
            ['/dmc', t.nav.dmc],
            ['/services', t.nav.services],
            ['/portfolio', t.nav.portfolio],
            ['/delegations', t.nav.delegations],
            ['/blog', t.nav.blog],
            ['/contact', t.nav.contact],
          ] as [string, string][]).map(([path, label]) => (
            <Link key={path} to={lp(path)} className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors py-1">
              {label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2">
          <p className="text-white/60 text-[10px] uppercase tracking-widest leading-relaxed">
            {t.footer.legal.ip}<br />
            {t.footer.legal.inn}<br />
            {t.footer.legal.ogrnip}
          </p>
          <div className="mt-4 space-y-1">
            <a href="mailto:sale@royaleventandmice.ru" className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors block py-1">
              sale@royaleventandmice.ru
            </a>
            <a href="tel:+79261233328" className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors block py-1">
              +7 (926) 123-33-28
            </a>
            <a href="tel:+201101005061" className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors block py-1">
              +20 (110) 100-50-61
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Link to={lp('/privacy')} className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors py-1">
            {t.footer.legal.privacy}
          </Link>
          <Link to={lp('/data-consent')} className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors py-1">
            {language === 'ru' ? 'Согласие на обработку персональных данных' : 'Personal Data Processing Consent'}
          </Link>
          <Link to={lp('/mailing-consent')} className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors py-1">
            {language === 'ru' ? 'Согласие на рассылку' : 'Mailing Consent'}
          </Link>
          <Link to={lp('/offer')} className="text-white/60 text-[10px] uppercase tracking-widest hover:text-royal-pink transition-colors py-1">
            {language === 'ru' ? 'Договор оферты' : 'Public Offer Agreement'}
          </Link>
        </div>
        <div>
          <p className="text-white/50 text-[10px] leading-relaxed italic">
            {t.footer.legal.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
