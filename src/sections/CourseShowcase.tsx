import { useState, useEffect, useRef } from 'react';
import { BookOpen, Target, Users, Award, ChevronLeft, ChevronRight, CheckCircle, Wrench, FileText, HelpCircle } from 'lucide-react';
import { courseShowcaseConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, Target, Users, Award,
};

export function CourseShowcase() {
  // Null check: if config is empty, render nothing
  if (!courseShowcaseConfig.mainTitle || courseShowcaseConfig.courses.length === 0) return null;

  const [activeCourse, setActiveCourse] = useState(0);
  const [activeTab, setActiveTab] = useState<'knowledge' | 'tools' | 'assignments' | 'tests'>('knowledge');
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

  const courses = courseShowcaseConfig.courses;
  const features = courseShowcaseConfig.features;
  const quote = courseShowcaseConfig.quote;
  const course = courses[activeCourse];

  const nextCourse = () => {
    setActiveCourse((prev) => (prev + 1) % courses.length);
    setActiveTab('knowledge');
  };
  const prevCourse = () => {
    setActiveCourse((prev) => (prev - 1 + courses.length) % courses.length);
    setActiveTab('knowledge');
  };

  const tabIcons = {
    knowledge: BookOpen,
    tools: Wrench,
    assignments: FileText,
    tests: HelpCircle,
  };

  const tabLabels = {
    knowledge: '核心知识点',
    tools: '实用工具',
    assignments: '课后实践',
    tests: '测试题',
  };

  return (
    <section
      id="courses"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-custom">
        {/* Section Title */}
        <div className="fade-up text-center mb-16">
          <span className="section-label">
            {courseShowcaseConfig.scriptText}
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-semibold text-black tracking-tight">
            {courseShowcaseConfig.mainTitle}
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-body">
            以德鲁克思想为底层逻辑，构建完整的管理知识框架
          </p>
        </div>

        {/* Course Tabs */}
        <div className="fade-up flex justify-center gap-2 mb-12 flex-wrap" style={{ transitionDelay: '0.1s' }}>
          {courses.map((c, i) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveCourse(i);
                setActiveTab('knowledge');
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-ui font-medium transition-all duration-300 ${
                i === activeCourse
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Course Image and Info */}
          <div className="slide-in-left">
            {/* Course Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 mb-6">
              {courses.map((c, i) => (
                <img
                  key={c.id}
                  src={c.image}
                  alt={`${c.name} - ${c.subtitle}`}
                  loading={i === 0 ? undefined : 'lazy'}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                    i === activeCourse
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                />
              ))}
              
              {/* Navigation */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <button
                  onClick={prevCourse}
                  className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
                  aria-label="Previous course"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="px-4 py-2 bg-white/90 backdrop-blur rounded-full text-sm font-ui font-medium text-gray-700">
                  {activeCourse + 1} / {courses.length}
                </span>
                <button
                  onClick={nextCourse}
                  className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
                  aria-label="Next course"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Course Info */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-ui font-medium text-gray-600">
                  {course.module}
                </span>
              </div>
              <h3 className="text-2xl font-display font-semibold text-black mb-2">{course.name}</h3>
              <p className="text-gray-500 mb-4 font-body">{course.subtitle}</p>
              <p className="text-gray-600 leading-relaxed font-body">{course.description}</p>
            </div>
          </div>

          {/* Right: Content Tabs */}
          <div className="slide-in-right">
            {/* Tab Buttons */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {(Object.keys(tabLabels) as Array<keyof typeof tabLabels>).map((tab) => {
                const IconComponent = tabIcons[tab];
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-ui font-medium transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-black text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {tabLabels[tab]}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="bg-gray-50 rounded-2xl p-6 min-h-[400px]">
              {activeTab === 'knowledge' && (
                <div className="fade-up">
                  <h4 className="font-display font-semibold text-black mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    核心知识点
                  </h4>
                  <ul className="space-y-3">
                    {course.knowledgePoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-body">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'tools' && (
                <div className="fade-up">
                  <h4 className="font-display font-semibold text-black mb-4 flex items-center gap-2">
                    <Wrench className="w-5 h-5" />
                    实用工具
                  </h4>
                  <ul className="space-y-3">
                    {course.tools.map((tool, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs font-ui flex-shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <span className="text-gray-700 font-body">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'assignments' && (
                <div className="fade-up">
                  <h4 className="font-display font-semibold text-black mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    课后实践作业
                  </h4>
                  <ul className="space-y-3">
                    {course.assignments.map((assignment, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-body">{assignment}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'tests' && (
                <div className="fade-up">
                  <h4 className="font-display font-semibold text-black mb-4 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5" />
                    测试题
                  </h4>
                  <div className="space-y-6">
                    <div className="p-4 bg-white rounded-xl">
                      <p className="text-xs font-ui text-gray-500 mb-2 uppercase tracking-wider">选择题示例</p>
                      <p className="text-gray-700 text-sm font-body">{course.testQuestions.choice[0]}</p>
                    </div>
                    <div className="p-4 bg-white rounded-xl">
                      <p className="text-xs font-ui text-gray-500 mb-2 uppercase tracking-wider">填空题示例</p>
                      <p className="text-gray-700 text-sm font-body">{course.testQuestions.fillBlank[0]}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {features.map((feature) => {
                const IconComponent = iconMap[feature.icon] || BookOpen;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-black text-sm">{feature.title}</h4>
                      <p className="text-gray-500 text-xs mt-1 font-body">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quote */}
        {quote.text && (
          <div className="fade-up mt-16 text-center">
            <div className="max-w-3xl mx-auto p-8 bg-gray-50 rounded-2xl">
              <p className="text-xl text-gray-700 italic leading-relaxed font-body">
                "{quote.text}"
              </p>
              {quote.attribution && (
                <p className="mt-4 text-sm font-ui text-gray-500 tracking-wide">— {quote.attribution}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
