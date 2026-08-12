import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Github, Copy, Check } from 'lucide-react';

export const Contact = () => {
  const { profile } = usePortfolioData();
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const subject = encodeURIComponent(formData.subject || `Message from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:syahbintang30@gmail.com?subject=${subject}&body=${body}`;

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[#c496ff] tracking-widest uppercase block mb-2 font-bold">// 07. LET'S TALK & COLLABORATE</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Get In <span className="text-[#c496ff]">Touch</span>
          </h2>
          <p className="mt-3 text-[#929292] text-sm font-mono max-w-2xl mx-auto">
            Interested in hiring me as a Software Engineer or discussing custom engineering solutions? Feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="blueprint-card p-6 rounded-2xl flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#c496ff]/10 border border-[#c496ff]/20 flex items-center justify-center text-[#c496ff]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#929292] uppercase block">OFFICIAL EMAIL</span>
                  <a href={`mailto:${profile.email}`} className="text-xs sm:text-sm font-mono font-bold text-[#f7f5f2] hover:text-[#c496ff] transition-colors">
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(profile.email, 'email')}
                className="p-2 text-[#929292] hover:text-[#f7f5f2] bg-[#18181b] rounded-lg border border-white/10"
                title="Salin Email"
              >
                {copiedField === 'email' ? <Check className="w-4 h-4 text-[#a1d8c0]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="blueprint-card p-6 rounded-2xl flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#a1d8c0]/10 border border-[#a1d8c0]/20 flex items-center justify-center text-[#a1d8c0]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#929292] uppercase block">WHATSAPP / PHONE</span>
                  <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm font-mono font-bold text-[#f7f5f2] hover:text-[#a1d8c0] transition-colors">
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(profile.phone, 'phone')}
                className="p-2 text-[#929292] hover:text-[#f7f5f2] bg-[#18181b] rounded-lg border border-white/10"
                title="Salin Phone"
              >
                {copiedField === 'phone' ? <Check className="w-4 h-4 text-[#a1d8c0]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="blueprint-card p-6 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#c496ff]/10 border border-[#c496ff]/20 flex items-center justify-center text-[#c496ff]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#929292] uppercase block">LOCATION</span>
                <span className="text-xs font-mono font-bold text-[#f7f5f2]">{profile.location}</span>
              </div>
            </div>

            {/* Social Connect */}
            <div className="blueprint-card p-6 rounded-2xl">
              <span className="text-[10px] font-mono text-[#929292] uppercase block mb-3">SOCIAL NETWORKS</span>
              <div className="flex gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 bg-[#18181b] border border-white/10 hover:border-[#c496ff]/40 rounded-xl text-xs font-mono font-bold text-[#f7f5f2] flex items-center justify-center gap-2 hover:bg-[#222226] transition-all"
                >
                  <Github className="w-4 h-4 text-[#c496ff]" />
                  <span>GITHUB</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 bg-[#18181b] border border-white/10 hover:border-[#c496ff]/40 rounded-xl text-xs font-mono font-bold text-[#f7f5f2] flex items-center justify-center gap-2 hover:bg-[#222226] transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#c496ff]" />
                  <span>LINKEDIN</span>
                </a>
              </div>
            </div>

          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7 blueprint-card p-8 rounded-3xl relative">
            {formSubmitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#a1d8c0]/20 text-[#a1d8c0] border border-[#a1d8c0]/40 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[#f7f5f2] mb-2">Message Sent!</h3>
                <p className="text-[#929292] text-xs font-mono max-w-md">
                  Thank you for reaching out. Syah Bintang will respond to your message shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-[#f7f5f2] mb-6 flex items-center gap-2 font-mono">
                  <span>SEND DIRECT MESSAGE</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c496ff]"></span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono text-[#929292] uppercase mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181b] border border-white/10 text-[#f7f5f2] placeholder-[#929292]/50 text-xs font-mono focus:outline-none focus:border-[#c496ff]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-[#929292] uppercase mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181b] border border-white/10 text-[#f7f5f2] placeholder-[#929292]/50 text-xs font-mono focus:outline-none focus:border-[#c496ff]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#929292] uppercase mb-1">Subject</label>
                  <input
                    type="text"
                    placeholder="Software Engineer Job Opportunity / Project"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#18181b] border border-white/10 text-[#f7f5f2] placeholder-[#929292]/50 text-xs font-mono focus:outline-none focus:border-[#c496ff]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#929292] uppercase mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write details regarding job offer or project collaboration..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#18181b] border border-white/10 text-[#f7f5f2] placeholder-[#929292]/50 text-xs font-mono focus:outline-none focus:border-[#c496ff] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full btn-blueprint-primary py-3 px-6 text-xs uppercase flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
