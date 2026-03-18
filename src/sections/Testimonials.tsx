import { useEffect, useRef } from 'react';
import { ArrowRight, Calendar, Star, Quote } from 'lucide-react';
import { testimonialsConfig } from '../config';

export function Testimonials() {
  // Null check: if config is empty, render nothing
  if (!testimonialsConfig.mainTitle) return null;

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

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right, .scale-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="fade-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="section-label">
              {testimonialsConfig.scriptText}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-display font-semibold text-black tracking-tight">
              {testimonialsConfig.mainTitle}
            </h2>
          </div>
          {testimonialsConfig.viewAllText && (
            <button className="btn-secondary flex items-center gap-2 group w-fit" aria-label={testimonialsConfig.viewAllText}>
              {testimonialsConfig.viewAllText}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>

        {/* Articles Grid */}
        {testimonialsConfig.articles.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonialsConfig.articles.map((item, index) => (
              <article
                key={item.id}
                className="fade-up group cursor-pointer"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={`${item.title} - ${item.category}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-black/80 text-white text-xs font-ui rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  {/* Date */}
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-2 font-ui">
                    <Calendar className="w-3 h-3" />
                    <span>{item.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-semibold text-black mb-2 group-hover:text-gray-600 transition-colors">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 font-body">
                    {item.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Testimonials Section */}
        {testimonialsConfig.testimonials.length > 0 && (
          <div className="mt-20">
            <div className="fade-up text-center mb-12">
              <span className="section-label">
                {testimonialsConfig.testimonialsScriptText}
              </span>
              <h3 className="mt-4 text-3xl font-display font-semibold text-black">
                {testimonialsConfig.testimonialsMainTitle}
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonialsConfig.testimonials.map((t, index) => (
                <div
                  key={t.name}
                  className="scale-in p-6 bg-gray-50 rounded-2xl relative"
                  style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
                >
                  <Quote className="w-8 h-8 text-gray-200 absolute top-4 right-4" />
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-black fill-black" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 font-body">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="text-black font-medium text-sm font-display">{t.name}</p>
                    <p className="text-gray-500 text-xs font-ui">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Story Section */}
        {testimonialsConfig.storyTitle && (
          <div id="story" className="fade-up mt-20 pt-16 border-t border-gray-100" style={{ transitionDelay: '0.1s' }}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="slide-in-left">
                <span className="section-label">
                  {testimonialsConfig.storyScriptText}
                </span>
                <h3 className="mt-4 text-3xl font-display font-semibold text-black mb-6">
                  {testimonialsConfig.storyTitle}
                </h3>
                <div className="space-y-4 text-gray-600 leading-relaxed font-body">
                  {testimonialsConfig.storyParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Timeline Highlights */}
                {testimonialsConfig.storyTimeline.length > 0 && (
                  <div className="mt-8 grid grid-cols-4 gap-4">
                    {testimonialsConfig.storyTimeline.map((item, index) => (
                      <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl font-display font-semibold text-black">{item.value}</div>
                        <div className="text-xs font-ui text-gray-500 uppercase tracking-wider">{item.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Image */}
              <div className="slide-in-right relative">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  {testimonialsConfig.storyImage && (
                    <>
                      <img
                        src={testimonialsConfig.storyImage}
                        alt={testimonialsConfig.storyImageCaption}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </>
                  )}
                </div>

                {/* Quote Overlay */}
                {testimonialsConfig.storyQuote.text && (
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur rounded-xl">
                    <p className="text-gray-700 italic text-sm leading-relaxed font-body">
                      "{testimonialsConfig.storyQuote.text}"
                    </p>
                    {testimonialsConfig.storyQuote.attribution && (
                      <p className="text-gray-500 text-xs mt-2 font-ui">— {testimonialsConfig.storyQuote.attribution}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
