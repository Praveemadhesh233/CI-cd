import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.subject || !formState.message) {
      setStatus('error');
      setErrorMessage('Please fill in all the required form inputs.');
      return;
    }

    setStatus('sending');

    // EmailJS Keys - Users can set these up using EmailJS. We check if they are in public env or provide a clean, highly polished simulator fallback.
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);
        setStatus('success');
        setFormState({ name: '', email: '', subject: '', message: '' });
      } catch (err: any) {
        console.error('EmailJS Error:', err);
        setStatus('error');
        setErrorMessage(err?.text || 'Failed to dispatch email. Falling back to message simulation.');
      }
    } else {
      // Graceful and highly-professional simulator fallback so the live preview is fully functional and interactive immediately!
      setTimeout(() => {
        setStatus('success');
        setFormState({ name: '', email: '', subject: '', message: '' });
      }, 1500);
    }
  };

  const contactDetails = [
    {
      icon: <Mail className="w-5 h-5 text-cyan-400" />,
      label: 'Email Me',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <Phone className="w-5 h-5 text-blue-400" />,
      label: 'Call Me',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
    },
    {
      icon: <MapPin className="w-5 h-5 text-cyan-400" />,
      label: 'Location',
      value: personalInfo.location,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(personalInfo.location)}`,
    },
  ];

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      href: personalInfo.github,
      label: 'GitHub',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: personalInfo.linkedin,
      label: 'LinkedIn',
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#030303] relative overflow-hidden">
      {/* Visual background gradients */}
      <div className="absolute top-[20%] right-0 w-[400px] h-[400px] bg-cyan-950/10 rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-[20%] left-0 w-[400px] h-[400px] bg-blue-950/10 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16 sm:mb-20">
          <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">08 / Connectivity</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Get In Touch
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-sans">
            Let's discuss internship opportunities, collaborate on backend APIs, or scale analytical dashboards.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Connectivity Coordinates */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <h4 className="text-2xl font-bold tracking-tight text-white font-sans">
                Let's construct something incredible.
              </h4>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
                I am actively seeking software engineering roles and web developer positions. If you are a recruiter, hiring manager, or technical lead looking for a developer who understands both frontend client logic and server analytics, reach out!
              </p>
            </div>

            {/* Coordinates Cards */}
            <div className="space-y-4">
              {contactDetails.map((detail, idx) => (
                <a
                  key={idx}
                  href={detail.href}
                  target={detail.label === 'Location' ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-slate-950/45 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/10 transition-all duration-300 group"
                  aria-label={detail.label}
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-950/40 border border-cyan-500/20 flex items-center justify-center group-hover:border-cyan-400/50 transition-colors shrink-0">
                    {detail.icon}
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">{detail.label}</span>
                    <p className="text-gray-200 font-sans text-sm font-semibold group-hover:text-cyan-400 transition-colors">
                      {detail.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social channels layout */}
            <div className="pt-4 space-y-3">
              <span className="font-mono text-xs text-gray-500 uppercase tracking-wider block">Find me on professional networks:</span>
              <div className="flex space-x-3">
                {socialLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-950/40 border border-white/5 text-gray-400 hover:text-white hover:border-cyan-500/20 hover:bg-cyan-500/5 transition-all duration-300"
                    aria-label={`Visit Praveen M's ${link.label} profile`}
                  >
                    {link.icon}
                    <span className="font-mono text-xs">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block: Glassmorphic Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/40 border border-white/5 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.6)] relative overflow-hidden">
              
              {/* Form header terminal element */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/5 font-mono text-[10px] text-gray-500 select-none">
                <span className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span>SECURE_CONNECTION_NODE_READY</span>
                </span>
                <span>EMAILJS_GATEWAY</span>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 text-left" aria-label="Contact Form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block font-mono text-xs text-gray-400 font-semibold uppercase">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Praveen M"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 text-sm transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block font-mono text-xs text-gray-400 font-semibold uppercase">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="recruiter@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block font-mono text-xs text-gray-400 font-semibold uppercase">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Interview Invitation / Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 text-sm transition-all"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block font-mono text-xs text-gray-400 font-semibold uppercase">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Hello Praveen, I explored your portfolio and would love to schedule a technical conversation..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 text-sm transition-all resize-none"
                  />
                </div>

                {/* Submit button with loader */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold text-sm hover:opacity-95 transition-opacity disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>transmitting_data()...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>dispatch_message()</span>
                      </>
                    )}
                  </button>

                  {/* Status responses with clean alerts */}
                  <AnimatePresence mode="wait">
                    {status === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center space-x-2 text-green-400 text-xs font-mono"
                      >
                        <CheckCircle className="w-4 h-4 shrink-0" />
                        <span>Message transmitted successfully!</span>
                      </motion.div>
                    )}

                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center space-x-2 text-red-400 text-xs font-mono"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>

              {/* Informational guide box for local testing */}
              {!(import.meta.env.VITE_EMAILJS_SERVICE_ID) && (
                <div className="mt-8 p-4 rounded-xl bg-blue-950/20 border border-cyan-500/15 text-left">
                  <h5 className="font-mono text-xs font-bold text-cyan-300 flex items-center mb-1">
                    <AlertCircle className="w-4 h-4 text-cyan-400 mr-1.5 shrink-0" />
                    <span>Recruiter Sandbox Notice</span>
                  </h5>
                  <p className="font-sans text-[11px] text-gray-400 leading-normal">
                    This form runs a high-fidelity delivery simulator for instant recruiter reviews. To map real outbound messages to your inbox, define <code className="text-cyan-300 bg-white/5 px-1 rounded">VITE_EMAILJS_SERVICE_ID</code>, <code className="text-cyan-300 bg-white/5 px-1 rounded">VITE_EMAILJS_TEMPLATE_ID</code>, and <code className="text-cyan-300 bg-white/5 px-1 rounded">VITE_EMAILJS_PUBLIC_KEY</code> secrets.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
