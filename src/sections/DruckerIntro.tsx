import { useState, useEffect, useRef } from 'react';
import { BookOpen, Lightbulb, Quote } from 'lucide-react';
import { druckerIntroConfig } from '../config';

export function DruckerIntro() {
  if (!druckerIntroConfig.mainTitle) return null;

  const [activeTab, setActiveTab] = useState<'timeline' | 'ideas' | 'books'>('ideas');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="drucker"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="fade-up text-center mb-16">
          <span className="section-label">
            {druckerIntroConfig.scriptText}
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-semibold text-black tracking-tight">
            {druckerIntroConfig.mainTitle}
          </h2>
          <p className="mt-3 text-xl text-gray-500 font-body">
            {druckerIntroConfig.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Image and Quote */}
          <div className="slide-in-left">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={druckerIntroConfig.image}
                  alt={druckerIntroConfig.subtitle}
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              
              {/* Quote Card */}
              <div className="mt-6 p-8 bg-gray-50 rounded-2xl">
                <Quote className="w-8 h-8 text-gray-300 mb-4" />
                <p className="text-lg text-gray-700 leading-relaxed italic font-body">
                  "{druckerIntroConfig.quote.text}"
                </p>
                <p className="mt-4 text-sm font-ui font-medium text-gray-500 tracking-wide">
                  — {druckerIntroConfig.quote.attribution}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Content Tabs */}
          <div className="slide-in-right">
            <p className="text-lg text-gray-600 leading-relaxed mb-8 font-body">
              {druckerIntroConfig.introText}
            </p>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab('ideas')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-ui font-medium transition-all duration-300 ${
                  activeTab === 'ideas'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Lightbulb className="w-4 h-4" />
                核心思想
              </button>
              <button
                onClick={() => setActiveTab('books')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-ui font-medium transition-all duration-300 ${
                  activeTab === 'books'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                经典著作
              </button>
              <button
                onClick={() => setActiveTab('timeline')}
                className={`px-5 py-2.5 rounded-full text-sm font-ui font-medium transition-all duration-300 ${
                  activeTab === 'timeline'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                生平历程
              </button>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {activeTab === 'ideas' && (
                <div className="fade-up space-y-4">
                  {druckerIntroConfig.coreIdeas.map((idea, index) => (
                    <div
                      key={index}
                      className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <h4 className="font-display font-semibold text-lg text-black mb-2">{idea.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-body">{idea.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'books' && (
                <div className="fade-up space-y-4">
                  {druckerIntroConfig.books.map((book, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-14 h-14 bg-black text-white rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-ui font-bold">{book.year}</span>
                      </div>
                      <div>
                        <h4 className="font-display font-semibold text-black">{book.title}</h4>
                        <p className="text-gray-500 text-sm mt-1 font-body">{book.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="fade-up relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
                  <div className="space-y-6">
                    {druckerIntroConfig.timeline.map((item, index) => (
                      <div key={index} className="flex items-start gap-6 relative">
                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-xs font-ui font-medium z-10 flex-shrink-0">
                          {item.year.slice(-2)}
                        </div>
                        <div>
                          <span className="text-sm font-ui font-medium text-gray-900">{item.year}</span>
                          <p className="text-gray-600 text-sm mt-1 font-body">{item.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
