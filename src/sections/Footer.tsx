import { useState } from 'react';
import { GraduationCap, MapPin, Phone, Mail, MessageCircle, Linkedin, ArrowUp, CheckCircle } from 'lucide-react';
import { footerConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap, MapPin, Phone, Mail, MessageCircle, Linkedin, ArrowUp,
};

export function Footer() {
  // Null check: if config is empty, render nothing
  if (!footerConfig.brandName) return null;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    try {
      const response = await fetch(footerConfig.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsletterEmail,
        }),
      });

      if (response.ok) {
        setNewsletterStatus('success');
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
      }
    } catch {
      setNewsletterStatus('error');
    }

    setTimeout(() => setNewsletterStatus('idle'), 4000);
  };

  return (
    <footer className="relative bg-gray-50 border-t border-gray-100" role="contentinfo">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-7 h-7 text-black" aria-hidden="true" />
              <div>
                <span className="font-display font-semibold text-lg text-black block">{footerConfig.brandName}</span>
              </div>
            </div>
            {footerConfig.description && (
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-body">
                {footerConfig.description}
              </p>
            )}
            {/* Social Links */}
            {footerConfig.socialLinks.length > 0 && (
              <nav aria-label="Social media links">
                <div className="flex gap-3">
                  {footerConfig.socialLinks.map((social) => {
                    const IconComponent = iconMap[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-500 hover:bg-black hover:text-white transition-all duration-300 shadow-sm"
                      >
                        {IconComponent && <IconComponent className="w-4 h-4" />}
                      </a>
                    );
                  })}
                </div>
              </nav>
            )}
          </div>

          {/* Link Groups */}
          {footerConfig.linkGroups.map((group, index) => (
            <nav key={index} aria-label={group.title}>
              <h3 className="font-display font-semibold text-black mb-5">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-500 text-sm hover:text-black transition-colors font-body"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact Info + Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-black mb-5">联系我们</h3>
            {footerConfig.contactItems.length > 0 && (
              <ul className="space-y-3 mb-6">
                {footerConfig.contactItems.map((item, index) => {
                  const IconComponent = iconMap[item.icon];
                  return (
                    <li key={index} className="flex items-center gap-3">
                      {IconComponent && <IconComponent className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />}
                      <span className="text-gray-500 text-sm font-body">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Newsletter */}
            {footerConfig.newsletterLabel && (
              <div>
                <p className="text-gray-500 text-sm mb-3 font-body">{footerConfig.newsletterLabel}</p>
                {newsletterStatus === 'success' ? (
                  <div className="flex items-center gap-2 text-green-500 text-sm font-ui">
                    <CheckCircle className="w-4 h-4" />
                    <span>{footerConfig.newsletterSuccessText}</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} className="flex gap-2">
                    <label htmlFor="newsletter-email" className="sr-only">{footerConfig.newsletterLabel}</label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder={footerConfig.newsletterPlaceholder}
                      required
                      autoComplete="email"
                      className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-full text-black text-sm placeholder-gray-400 focus:outline-none focus:border-black transition-colors font-body"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2 bg-black text-white text-sm rounded-full hover:bg-gray-800 transition-colors font-ui"
                    >
                      {footerConfig.newsletterButtonText}
                    </button>
                  </form>
                )}
                {newsletterStatus === 'error' && (
                  <p className="text-red-500 text-xs mt-2 font-ui">{footerConfig.newsletterErrorText}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400 text-xs font-ui">
            {footerConfig.copyrightText && (
              <span>{footerConfig.copyrightText}</span>
            )}
            {footerConfig.legalLinks.map((link, index) => (
              <span key={index}>
                <span className="hidden md:inline">|</span>
                <button className="hover:text-black transition-colors ml-2 md:ml-0">{link}</button>
              </span>
            ))}
          </div>

          {/* Back to Top */}
          {footerConfig.backToTopText && (
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-gray-500 text-sm hover:text-black transition-colors group font-ui"
              aria-label={footerConfig.backToTopText}
            >
              <span>{footerConfig.backToTopText}</span>
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300 shadow-sm">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
