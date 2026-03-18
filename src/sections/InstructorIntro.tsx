import { useEffect, useRef } from 'react';
import { BookOpen, Quote } from 'lucide-react';
import { instructorIntroConfig } from '../config';

export function InstructorIntro() {
  if (!instructorIntroConfig.mainTitle) return null;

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
      id="instructor"
      ref={sectionRef}
      className="section-padding bg-gray-50"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="fade-up text-center mb-16">
          <span className="section-label">
            {instructorIntroConfig.scriptText}
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-semibold text-black tracking-tight">
            {instructorIntroConfig.mainTitle}
          </h2>
          <p className="mt-3 text-xl text-gray-500 font-body">
            {instructorIntroConfig.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div className="slide-in-left order-2 lg:order-1">
            {/* Name and Title */}
            <div className="mb-8">
              <h3 className="text-3xl font-display font-semibold text-black">{instructorIntroConfig.name}</h3>
              <p className="mt-2 text-gray-500 font-body">{instructorIntroConfig.title}</p>
            </div>

            {/* Bio */}
            <div className="space-y-4 mb-8">
              {instructorIntroConfig.bio.map((paragraph, index) => (
                <p key={index} className="text-gray-600 leading-relaxed font-body">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {instructorIntroConfig.achievements.map((achievement, index) => (
                <div key={index} className="text-center p-5 bg-white rounded-xl shadow-sm">
                  <div className="text-2xl font-display font-semibold text-black">{achievement.value}</div>
                  <div className="mt-1 text-xs font-ui text-gray-500 uppercase tracking-wider">{achievement.label}</div>
                </div>
              ))}
            </div>

            {/* Philosophy Quote */}
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <Quote className="w-6 h-6 text-gray-300 mb-3" />
              <p className="text-gray-700 italic leading-relaxed font-body">
                "{instructorIntroConfig.philosophy.text}"
              </p>
              <p className="mt-3 text-sm font-ui font-medium text-gray-500 tracking-wide">
                — {instructorIntroConfig.philosophy.attribution}
              </p>
            </div>
          </div>

          {/* Right: Image and Courses */}
          <div className="slide-in-right order-1 lg:order-2">
            <div className="relative">
              {/* Instructor Image */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-200 mb-6">
                <img
                  src={instructorIntroConfig.image}
                  alt={instructorIntroConfig.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Courses List */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h4 className="font-display font-semibold text-black mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  主讲课程
                </h4>
                <div className="space-y-3">
                  {instructorIntroConfig.courses.map((course, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-ui font-medium flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm font-body">{course.title}</p>
                        <p className="text-gray-500 text-xs mt-0.5 font-body">{course.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
