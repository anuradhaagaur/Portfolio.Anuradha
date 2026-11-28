import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Magnetic } from './Magnetic';
import { TiltFrame } from './TiltFrame';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [dispatchedMailto, setDispatchedMailto] = useState(false);

  const { email, githubUrl, githubUsername, linkedinUrl, closingStatement } = PROFILE.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setDispatchedMailto(false);

    if (!name.trim() || !message.trim()) {
      setFormError('Please provide your name and a message before opening your mail client.');
      return;
    }

    if (senderEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormError('Please enter a valid email address or leave the reply field blank.');
      return;
    }

    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    )}&body=${encodeURIComponent(
      `Name: ${name.trim()}\n${senderEmail.trim() ? `Reply Email: ${senderEmail.trim()}\n` : ''}\nMessage:\n${message.trim()}\n\n— Sent from The Impossible Space`
    )}`;

    window.location.href = mailtoUrl;
    setDispatchedMailto(true);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 py-28 md:px-16"
    >
      <div className="max-w-5xl w-full mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-portal/40 bg-portal/10 text-portal-electric font-mono text-xs tracking-[0.22em] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>CHAMBER 10 // THE ABYSS EXIT GATEWAY</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-ivory tracking-tight uppercase text-center leading-[0.95] mb-5">
          CROSS THE{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-ivory to-gold">
            THRESHOLD
          </span>
        </h2>

        <p className="max-w-2xl font-display text-lg sm:text-2xl text-silver text-center mb-12">
          &ldquo;{closingStatement}&rdquo;
        </p>

        {/* Floating Contact Matrix */}
        <TiltFrame maxTilt={2.5} glowColor="rgba(168, 85, 247, 0.2)" className="w-full rounded-sm">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 rounded-sm arch-glass border border-portal/35 shadow-portal-flare">
            {/* Direct Verified Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 pb-6 lg:pb-0 border-b lg:border-b-0 lg:border-r border-lavender/15 lg:pr-8">
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-portal-electric block mb-1.5">
                    PROFESSIONAL EMAIL
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="font-serif text-lg sm:text-xl text-ivory hover:text-gold transition-colors break-all"
                  >
                    {email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-3 inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-sm border border-lavender/20 bg-void/60 text-silver hover:text-ivory hover:border-portal transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">COPIED TO CLIPBOARD</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY EMAIL</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-silver-dim block mb-3">
                    FLOATING CONTACT SATELLITES
                  </span>
                  <div className="space-y-3">
                    <Magnetic className="w-full" strength={0.14}>
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between p-3.5 rounded-sm bg-void/60 border border-lavender/15 hover:border-ether-muted transition-colors w-full"
                      >
                        <div className="flex items-center gap-3">
                          <Github className="w-4 h-4 text-ether-muted" />
                          <div>
                            <div className="font-sans text-sm font-semibold text-ivory">GitHub</div>
                            <div className="font-mono text-[11px] text-silver-dim">
                              @{githubUsername}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-ivory" />
                      </a>
                    </Magnetic>

                    <Magnetic className="w-full" strength={0.14}>
                      <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between p-3.5 rounded-sm bg-void/60 border border-lavender/15 hover:border-gold transition-colors w-full"
                      >
                        <div className="flex items-center gap-3">
                          <Linkedin className="w-4 h-4 text-gold" />
                          <div>
                            <div className="font-sans text-sm font-semibold text-ivory">
                              LinkedIn
                            </div>
                            <div className="font-mono text-[11px] text-silver-dim">
                              Anuradha Gaur
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-ivory" />
                      </a>
                    </Magnetic>

                    <Magnetic className="w-full" strength={0.14}>
                      <a
                        href={`mailto:${email}`}
                        className="group flex items-center justify-between p-3.5 rounded-sm bg-void/60 border border-lavender/15 hover:border-portal transition-colors w-full"
                      >
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-portal-electric" />
                          <div>
                            <div className="font-sans text-sm font-semibold text-ivory">
                              Direct Mail
                            </div>
                            <div className="font-mono text-[11px] text-silver-dim">
                              Open default email app
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-silver-dim group-hover:text-ivory" />
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>

              <div className="font-mono text-[10px] text-silver-dim">
                Based in {PROFILE.educationSummary.location} · Open to Software &amp; AI Internships
              </div>
            </div>

            {/* Honest Mail Composer */}
            <form onSubmit={handleComposeMail} className="lg:col-span-7 space-y-4" noValidate>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-ivory uppercase">
                  COMPOSE DIRECT DISPATCH
                </span>
                <span className="font-mono text-[10px] text-silver-dim">
                  Opens pre-filled email client
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[10px] text-silver-muted block mb-1"
                  >
                    YOUR NAME *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-void/70 border border-lavender/20 text-sm text-ivory focus:outline-none focus:border-portal"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[10px] text-silver-muted block mb-1"
                  >
                    REPLY EMAIL (OPTIONAL)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-void/70 border border-lavender/20 text-sm text-ivory focus:outline-none focus:border-portal"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[10px] text-silver-muted block mb-1"
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration / Engineering Inquiry"
                  className="w-full px-3.5 py-2.5 rounded-sm bg-void/70 border border-lavender/20 text-sm text-ivory focus:outline-none focus:border-portal"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[10px] text-silver-muted block mb-1"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Share what you're building or the opportunity you'd like to discuss..."
                  className="w-full px-3.5 py-2.5 rounded-sm bg-void/70 border border-lavender/20 text-sm text-ivory focus:outline-none focus:border-portal resize-y"
                />
              </div>

              {formError && (
                <p role="alert" className="font-mono text-xs text-rose-400">
                  {formError}
                </p>
              )}

              {dispatchedMailto && (
                <p role="status" className="font-mono text-xs text-ether-muted">
                  Mail draft prepared in your default email application targeting {email}.
                </p>
              )}

              <Magnetic>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-sm border border-portal/70 bg-portal/20 hover:bg-portal hover:text-void font-mono text-xs tracking-widest text-portal-core font-semibold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>LAUNCH EMAIL DISPATCH</span>
                </button>
              </Magnetic>
            </form>
          </div>
        </TiltFrame>

        {/* Closing Architectural Portal Seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 flex flex-col items-center gap-4"
        >
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-gold/40 animate-spin-slow" />
            <div className="absolute inset-2 border border-portal/40 rotate-45" />
            <span className="font-serif text-xs text-gold">AG</span>
          </div>
          <footer className="pt-4 border-t border-lavender/15 w-full flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-silver-dim">
            <span>
              &copy; {new Date().getFullYear()} {PROFILE.name} · The Impossible Space
            </span>
            <a
              href="#hero"
              className="text-lavender-light hover:text-gold transition-colors tracking-widest"
            >
              ASCEND TO THRESHOLD &uarr;
            </a>
          </footer>
        </motion.div>
      </div>
    </section>
  );
};
