import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import { Mail, Phone, MapPin, Instagram, Linkedin, Send, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { companyOffices } from '../content/offices';

import ContactForm from '../components/ContactForm';

const Contact = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-royal-black text-white pt-32 px-6">
      <SEO
        title={language === 'ru' ? 'Контакты: заявка на мероприятие в Египте' : 'Contact Us: Plan an Event in Egypt'}
        description={language === 'ru'
          ? 'Два офиса La Royal Event в Египте: Каир и Шарм-эль-Шейх. Полные адреса, телефоны в России и Египте, Telegram и WhatsApp. Расскажите о вашем мероприятии.'
          : 'Two La Royal Event offices in Egypt: Cairo and Sharm El Sheikh. Full addresses, phones in Russia and Egypt, Telegram and WhatsApp. Tell us about your event.'}
      />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-royal-pink font-bold text-xs uppercase tracking-[0.4em] mb-4 block">
            {t.nav.contact}
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-display font-black uppercase tracking-tighter leading-none break-words">
            {t.contactPage.title}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-12 mb-20">
              <div className="flex items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-royal-pink" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xl font-display font-bold uppercase mb-2">{t.contactPage.labels.email}</h4>
                  <p style={{ overflowWrap: 'anywhere' }} className="text-white/40 text-base sm:text-lg">sale@royaleventandmice.ru</p>
                </div>
              </div>
              <div className="flex items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-royal-pink" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xl font-display font-bold uppercase mb-2">{t.contactPage.labels.phone}</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-white/40 text-lg">+7 926 123 33 28</p>
                      <div className="flex gap-4 mt-1 flex-wrap">
                        <a
                          href="https://max.ru/+79261233328"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold uppercase tracking-widest text-royal-pink hover:text-white transition-colors"
                        >
                          Max
                        </a>
                        <a
                          href="https://t.me/+79261233328"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold uppercase tracking-widest text-royal-pink hover:text-white transition-colors"
                        >
                          Telegram
                        </a>
                        <a
                          href="https://wa.me/79261233328"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold uppercase tracking-widest text-royal-pink hover:text-white transition-colors"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                    <div>
                      <p className="text-white/40 text-lg">+20 110 100 5061</p>
                      <div className="flex gap-4 mt-1">
                        <a
                          href="https://t.me/+201101005061"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold uppercase tracking-widest text-royal-pink hover:text-white transition-colors"
                        >
                          Telegram
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-royal-pink" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xl font-display font-bold uppercase mb-2">{t.contactPage.labels.location}</h4>
                  <div className="mt-4 space-y-6">
                    {companyOffices.map((office) => (
                      <div key={office.id}>
                        <strong className="block text-base font-semibold text-white mb-1">{office.name[language]}</strong>
                        <address className="not-italic text-sm leading-7 text-white/70">
                          {office.displayLines.map((line) => <span key={line} className="block">{line}</span>)}
                        </address>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-6">
              <a
                href="https://www.instagram.com/royalevent_mice_egypt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-royal-pink hover:text-royal-pink transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ksenia-usacheva-b5a7b23b5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-royal-pink hover:text-royal-pink transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://t.me/kseniamerry"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-royal-pink hover:text-royal-pink transition-all"
              >
                <Send className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/79261233328"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-royal-pink hover:text-royal-pink transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href="https://max.ru/u/f9LHodD0cOI6NopEpkHgITsu_AIEFyrbBPaFkURFR2kn3i3inUUuT4dKLgQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Max"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-royal-pink hover:text-royal-pink transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;
