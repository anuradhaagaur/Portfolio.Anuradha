import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Magnetic } from './Magnetic';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [dispatchedMailto, setDispatchedMailto] = useState(false);

  const { email, githubUrl, githubUsername, linkedinUrl } = PROFILE.contact;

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
      subject.trim() || `Conversation from ${name.trim()}`
    )}&body=${encodeURIComponent(
      `Name: ${name.trim()}\n${senderEmail.trim() ? `Reply Email: ${senderEmail.trim()}\n` : ''}\nMessage:\n${message.trim()}\n\n— Sent from The Cinema Universe Portfolio`
    )}`;

    window.location.href = mailtoUrl;
    setDispatchedMailto(true);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 pt-28 pb-14 md:px-14 border-t border-[#C8B89A]/20 bg-gradient-to-b from-transparent via-[#060913]/50 to-[#060913]/85"
    >
      <div className="max-w-6xl w-full mx-auto my-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-[11px] tracking-[0.32em] text-[#C8B89A] uppercase block mb-4">
            THE FINAL SCENE
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-8xl font-normal text-[#F4F0E8] uppercase tracking-tight leading-[0.92]">
            CHAPTER 05 —{' '}
            <span className="italic text-[#C8B89A] block sm:inline">THE NEXT STORY?</span>
          </h2>
          <p className="mt-6 font-serif italic text-xl sm:text-3xl text-[#F4F0E8]/90">
            &ldquo;Every great story starts with a conversation.&rdquo;
          </p>
        </div>

        {/* Contact Production Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 rounded-sm bg-[#171615]/95 border border-[#C8B89A]/25 shadow-cinema-frame">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 pb-6 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#242321] lg:pr-8">
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#C8B89A] block mb-1.5">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${email}`}
                  className="font-serif text-xl sm:text-2xl text-[#F4F0E8] hover:text-[#C8B89A] transition-colors break-all"
                >
                  {email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-3 inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-sm border border-[#C8B89A]/25 bg-[#101010] text-[#A5A19A] hover:text-[#F4F0E8] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C8B89A]" />
                      <span className="text-[#C8B89A]">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A5A19A] block">
                  PRODUCTION CHANNELS
                </span>

                <Magnetic className="w-full" strength={0.12}>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-3.5 rounded-sm bg-[#101010] border border-[#242321] hover:border-[#C8B89A]/50 transition-colors w-full"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-4 h-4 text-[#C8B89A]" />
                      <div>
                        <div className="font-sans text-sm font-medium text-[#F4F0E8]">GitHub</div>
                        <div className="font-mono text-[11px] text-[#A5A19A]">
                          @{githubUsername}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A5A19A] group-hover:text-[#F4F0E8]" />
                  </a>
                </Magnetic>

                <Magnetic className="w-full" strength={0.12}>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-3.5 rounded-sm bg-[#101010] border border-[#242321] hover:border-[#C8B89A]/50 transition-colors w-full"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="w-4 h-4 text-[#C8B89A]" />
                      <div>
                        <div className="font-sans text-sm font-medium text-[#F4F0E8]">LinkedIn</div>
                        <div className="font-mono text-[11px] text-[#A5A19A]">Anuradha Gaur</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A5A19A] group-hover:text-[#F4F0E8]" />
                  </a>
                </Magnetic>

                <Magnetic className="w-full" strength={0.12}>
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-center justify-between p-3.5 rounded-sm bg-[#101010] border border-[#242321] hover:border-[#C8B89A]/50 transition-colors w-full"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#C8B89A]" />
                      <div>
                        <div className="font-sans text-sm font-medium text-[#F4F0E8]">
                          Open Email Client
                        </div>
                        <div className="font-mono text-[11px] text-[#A5A19A]">{email}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A5A19A] group-hover:text-[#F4F0E8]" />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="font-mono text-[10px] text-[#A5A19A]">
              Pune, India · Open to Software &amp; AI Engineering Internships
            </div>
          </div>

          <form onSubmit={handleComposeMail} className="lg:col-span-7 space-y-4" noValidate>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-[#F4F0E8] uppercase">
                SEND A NOTE
              </span>
              <span className="font-mono text-[10px] text-[#A5A19A]">
                Opens pre-filled email draft
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[10px] text-[#A5A19A] block mb-1"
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
                  className="w-full px-3.5 py-2.5 rounded-sm bg-[#101010] border border-[#242321] text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8B89A]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[10px] text-[#A5A19A] block mb-1"
                >
                  REPLY EMAIL (OPTIONAL)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 rounded-sm bg-[#101010] border border-[#242321] text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8B89A]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="font-mono text-[10px] text-[#A5A19A] block mb-1"
              >
                SUBJECT
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship / Collaboration / Engineering Inquiry"
                className="w-full px-3.5 py-2.5 rounded-sm bg-[#101010] border border-[#242321] text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8B89A]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="font-mono text-[10px] text-[#A5A19A] block mb-1"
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
                className="w-full px-3.5 py-2.5 rounded-sm bg-[#101010] border border-[#242321] text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C8B89A] resize-y"
              />
            </div>

            {formError && (
              <p role="alert" className="font-mono text-xs text-rose-400">
                {formError}
              </p>
            )}

            {dispatchedMailto && (
              <p role="status" className="font-mono text-xs text-[#C8B89A]">
                Email draft opened in your default mail client targeting {email}.
              </p>
            )}

            <Magnetic>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-sm bg-[#F4F0E8] hover:bg-[#C8B89A] text-[#101010] font-mono text-xs tracking-[0.2em] font-medium transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>START CONVERSATION</span>
              </button>
            </Magnetic>
          </form>
        </div>
      </div>

      {/* Final Screen Credit Card */}
      <div className="max-w-6xl w-full mx-auto mt-20 text-center">
        <motion.p
          initial={{ opacity: 0.35, letterSpacing: '0.25em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.42em' }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-2xl sm:text-4xl text-[#C8B89A] uppercase mb-10"
        >
          TO BE CONTINUED...
        </motion.p>

        <footer className="pt-6 border-t border-[#242321] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#A5A19A]">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} · The Cinema Universe
          </span>
          <a href="#hero" className="text-[#C8B89A] hover:text-[#F4F0E8] transition-colors tracking-widest">
            RETURN TO OPENING SCENE &uarr;
          </a>
        </footer>
      </div>
    </section>
  );
};
