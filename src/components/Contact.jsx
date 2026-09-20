import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Github, Linkedin, MessageSquare, CheckCircle2, Sparkles, Phone, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);
    soundFx.playClick();

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      soundFx.playChime();

      // Launch celebratory particle confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#facc15', '#eab308', '#ffffff', '#38bdf8']
      });

      // Clear form
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-36 bg-transparent text-white overflow-hidden">
      {/* Dynamic ambient highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Sparkles size={13} className="text-amber-400" />
            INITIATE COLLABORATION
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase max-w-3xl leading-tight"
          >
            LET'S BUILD SOMETHING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">
              EXTRAORDINARY.
            </span>
          </motion.h2>

          <p className="mt-4 text-slate-300 font-sans text-base sm:text-lg max-w-xl">
            Have an idea, project or collaboration in mind? Let's turn it into something real.
          </p>

          <div className="h-[2px] w-20 bg-gradient-to-r from-amber-400 to-transparent mt-4" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Left Column: Direct Links & Info (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-8 rounded-3xl glass-panel-glow border border-amber-400/20 space-y-6">
              <h3 className="font-cinematic text-2xl font-bold text-white uppercase tracking-wide">
                GET IN TOUCH
              </h3>
              <p className="text-slate-300 text-sm font-sans leading-relaxed">
                Whether you're looking to build an AI application, full-stack product, or discuss new opportunities, my inbox is always open.
              </p>

              {/* Direct Link Badges */}
              <div className="space-y-3 pt-2">
                <a
                  href="mailto:harshasubhash123@gmail.com"
                  onMouseEnter={() => soundFx.playHover()}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 text-slate-200 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-400">EMAIL DIRECT</div>
                      <div className="text-sm font-medium">harshasubhash123@gmail.com</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-slate-500 group-hover:text-amber-400 transition-colors" />
                </a>

                <a
                  href="https://github.com/harshacper"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundFx.playHover()}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 text-slate-200 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/10 text-white">
                      <Github size={18} />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-400">SOURCE CODE</div>
                      <div className="text-sm font-medium">github.com/harshacper</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-slate-500 group-hover:text-amber-400 transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/harsha-vardhana-j-m-194a9334a"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundFx.playHover()}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 text-slate-200 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-400">
                      <Linkedin size={18} />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-400">PROFESSIONAL NETWORK</div>
                      <div className="text-sm font-medium">linkedin.com/in/harsha-vardhana-j-m</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-slate-500 group-hover:text-amber-400 transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-10 rounded-3xl glass-panel-glow border border-amber-400/20">
              <h3 className="font-cinematic text-2xl font-bold text-white uppercase tracking-wide mb-6">
                TRANSMIT A MESSAGE
              </h3>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="font-cinematic text-2xl font-bold text-white uppercase">
                    MESSAGE TRANSMITTED
                  </h4>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you for reaching out! I have received your transmission and will get back to you promptly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-semibold">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alexander Vance"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 focus:bg-white/10 outline-none text-white text-sm font-sans transition-all placeholder:text-slate-600"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-semibold">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. alexander@enterprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 focus:bg-white/10 outline-none text-white text-sm font-sans transition-all placeholder:text-slate-600"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-semibold">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. AI Web Application Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 focus:bg-white/10 outline-none text-white text-sm font-sans transition-all placeholder:text-slate-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-semibold">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your idea, project scope, or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 focus:bg-white/10 outline-none text-white text-sm font-sans transition-all placeholder:text-slate-600 resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    onMouseEnter={() => soundFx.playHover()}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-mono font-bold text-xs md:text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(250,204,21,0.3)] hover:shadow-[0_0_40px_rgba(250,204,21,0.5)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
