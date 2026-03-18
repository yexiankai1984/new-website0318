import { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle, AlertCircle, MapPin, Phone, Mail, Clock, Trash2, Shield, X } from 'lucide-react';
import { guestbookConfig } from '../config';
import { messageApi, isConfigured, type Message } from '../lib/supabase';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin, Phone, Mail, Clock,
};

export function Guestbook() {
  // Null check: if config is empty, render nothing
  if (!guestbookConfig.mainTitle) return null;

  const [messages, setMessages] = useState<Message[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // 管理员模式
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [deleteStatus, setDeleteStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const sectionRef = useRef<HTMLDivElement>(null);

  // 加载留言
  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    setIsLoading(true);
    const data = await messageApi.getMessages();
    setMessages(data);
    setIsLoading(false);
  };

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    
    setIsSubmitting(true);

    try {
      const result = await messageApi.addMessage({
        name: formData.name,
        email: formData.email || undefined,
        phone: formData.phone || undefined,
        message: formData.message,
      });

      if (result) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
        // 重新加载留言列表
        await loadMessages();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }

    setIsSubmitting(false);
    setTimeout(() => setStatus('idle'), 5000);
  };

  const handleDelete = async (id: string) => {
    if (!adminKey) {
      setShowAdminLogin(true);
      return;
    }
    
    const success = await messageApi.deleteMessage(id, adminKey);
    if (success) {
      setDeleteStatus('success');
      await loadMessages();
      setTimeout(() => setDeleteStatus('idle'), 2000);
    } else {
      setDeleteStatus('error');
      setTimeout(() => setDeleteStatus('idle'), 2000);
    }
  };

  const handleAdminLogin = () => {
    if (adminKey === 'admin123') {
      setIsAdminMode(true);
      setShowAdminLogin(false);
    } else {
      alert('管理员密钥错误');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const form = guestbookConfig.form;

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <section
      id="guestbook"
      ref={sectionRef}
      className="section-padding bg-gray-50"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="fade-up text-center mb-16">
          <span className="section-label">
            {guestbookConfig.scriptText}
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-semibold text-black tracking-tight">
            {guestbookConfig.mainTitle}
          </h2>
          {guestbookConfig.introText && (
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-body">
              {guestbookConfig.introText}
            </p>
          )}
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Contact Info + Messages List */}
          <div className="lg:col-span-3 space-y-8">
            {/* Contact Info */}
            <div className="slide-in-left" style={{ transitionDelay: '0.1s' }}>
              {guestbookConfig.contactInfoTitle && (
                <h3 className="font-display font-semibold text-black mb-6">{guestbookConfig.contactInfoTitle}</h3>
              )}
              <div className="grid grid-cols-2 gap-4" role="list" aria-label="Contact information">
                {guestbookConfig.contactInfo.map((item) => {
                  const IconComponent = iconMap[item.icon];
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm"
                      role="listitem"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {IconComponent && <IconComponent className="w-5 h-5 text-gray-600" />}
                      </div>
                      <div>
                        <p className="text-xs font-ui text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                        <p className="text-black font-medium font-body text-sm">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Messages List */}
            <div className="slide-in-left" style={{ transitionDelay: '0.15s' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-black">学员留言</h3>
                <div className="flex items-center gap-3">
                  {!isConfigured && (
                    <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded font-ui">
                      演示模式
                    </span>
                  )}
                  <button
                    onClick={() => setShowAdminLogin(true)}
                    className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 font-ui"
                  >
                    <Shield className="w-3 h-3" />
                    管理员
                  </button>
                </div>
              </div>

              {/* Admin Login Modal */}
              {showAdminLogin && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-xl p-6 w-full max-w-sm mx-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-display font-semibold">管理员登录</h4>
                      <button onClick={() => setShowAdminLogin(false)}>
                        <X className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>
                    <input
                      type="password"
                      value={adminKey}
                      onChange={(e) => setAdminKey(e.target.value)}
                      placeholder="请输入管理员密钥"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:border-black font-body mb-4"
                    />
                    <button
                      onClick={handleAdminLogin}
                      className="w-full btn-primary"
                    >
                      登录
                    </button>
                  </div>
                </div>
              )}

              {/* Delete Status */}
              {deleteStatus === 'success' && (
                <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-lg text-sm font-ui flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  删除成功
                </div>
              )}
              {deleteStatus === 'error' && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-ui flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  删除失败
                </div>
              )}

              {/* Messages */}
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {isLoading ? (
                  <div className="text-center py-8 text-gray-400 font-body">加载中...</div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-8 text-gray-400 font-body">
                    暂无留言，快来发表第一条留言吧！
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div key={msg.id} className="p-5 bg-white rounded-xl shadow-sm relative group">
                      {/* Admin Delete Button */}
                      {(isAdminMode || adminKey) && (
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="absolute top-3 right-3 p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                          title="删除留言"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-display font-semibold">
                          {msg.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-black font-display">{msg.name}</span>
                            <span className="text-xs text-gray-400 font-ui">{formatDate(msg.created_at)}</span>
                          </div>
                          <p className="mt-2 text-gray-700 font-body leading-relaxed">{msg.message}</p>
                          {(msg.email || msg.phone) && (
                            <div className="mt-2 text-xs text-gray-400 font-ui">
                              {msg.email && <span className="mr-3">{msg.email}</span>}
                              {msg.phone && <span>{msg.phone}</span>}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-2">
            <div className="slide-in-right bg-white rounded-2xl shadow-sm p-8 sticky top-24" style={{ transitionDelay: '0.2s' }}>
              <h3 className="font-display font-semibold text-black mb-6">发表留言</h3>
              
              {status === 'success' ? (
                <div className="text-center py-12" role="alert">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h4 className="font-display font-semibold text-black mb-2">
                    {form.successMessage}
                  </h4>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-sm text-gray-500 hover:text-black font-ui"
                  >
                    继续留言
                  </button>
                </div>
              ) : status === 'error' ? (
                <div className="text-center py-12" role="alert">
                  <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h4 className="font-display font-semibold text-black mb-2">
                    {form.errorMessage}
                  </h4>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-sm text-gray-500 hover:text-black font-ui"
                  >
                    重试
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-sm text-gray-700 mb-2 font-ui">
                      {form.nameLabel} <span className="text-black">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={form.namePlaceholder}
                      autoComplete="name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors font-body"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm text-gray-700 mb-2 font-ui">
                        {form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={form.emailPlaceholder}
                        autoComplete="email"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors font-body"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm text-gray-700 mb-2 font-ui">
                        {form.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={form.phonePlaceholder}
                        autoComplete="tel"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors font-body"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-sm text-gray-700 mb-2 font-ui">
                      {form.messageLabel} <span className="text-black">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      required
                      placeholder={form.messagePlaceholder}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors resize-none font-body"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.name.trim() || !formData.message.trim()}
                    className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {form.submittingText}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {form.submitText}
                      </>
                    )}
                  </button>

                  {guestbookConfig.privacyNotice && (
                    <p className="text-xs text-gray-400 text-center font-body">
                      {guestbookConfig.privacyNotice}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
