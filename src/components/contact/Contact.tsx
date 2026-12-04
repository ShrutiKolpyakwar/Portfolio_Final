import { useState } from 'react';
import { Container } from '../layout/Container';
import { contactData } from '../../data/contact';
import { Mail, MapPin, Copy, CheckCircle2, FileText, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <Container id="contact" className="relative pt-20 pb-10">
      {/* Section Header */}
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight flex items-center gap-3">
          <Mail className="text-mint-400" size={32} />
          Contact
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          07 / Contact
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-12 sm:mb-16" />

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Contact Info */}
        <div className="text-left">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-slate-100 mb-6 leading-tight">
            {contactData.title}
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
            {contactData.description}
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-5 text-slate-300 group cursor-pointer" onClick={() => window.location.href = `mailto:${contactData.email}`}>
              <div className="p-4 bg-navy-800 rounded-xl text-mint-400 border border-navy-border group-hover:border-mint-400/50 group-hover:shadow-[0_0_15px_rgba(100,230,180,0.15)] transition-all">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Email Me</div>
                <div className="text-lg font-medium group-hover:text-mint-400 transition-colors">
                  {contactData.email}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5 text-slate-300 group cursor-pointer" onClick={() => window.location.href = `tel:${contactData.phone}`}>
              <div className="p-4 bg-navy-800 rounded-xl text-cyan-400 border border-navy-border group-hover:border-cyan-400/50 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Call / WhatsApp</div>
                <div className="text-lg font-medium group-hover:text-cyan-400 transition-colors">
                  {contactData.phone}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5 text-slate-300">
              <div className="p-4 bg-navy-800 rounded-xl text-indigo-400 border border-navy-border">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Location</div>
                <div className="text-lg font-medium">{contactData.location}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Connect Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a href={contactData.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card p-8 flex flex-col items-center justify-center text-center gap-4 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:-translate-y-1 transition-all group">
            <div className="p-4 bg-navy-800 rounded-full text-slate-400 group-hover:text-blue-500 group-hover:bg-blue-500/10 transition-colors">
              <LinkedinIcon size={32} />
            </div>
            <div>
              <h4 className="text-slate-100 font-bold font-heading text-lg">LinkedIn</h4>
              <p className="text-sm text-slate-400 mt-1 font-mono truncate max-w-[180px]">shruti-kolpyakwar</p>
            </div>
          </a>

          <a href={contactData.github} target="_blank" rel="noopener noreferrer" className="glass-card p-8 flex flex-col items-center justify-center text-center gap-4 hover:border-slate-300/50 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:-translate-y-1 transition-all group">
            <div className="p-4 bg-navy-800 rounded-full text-slate-400 group-hover:text-slate-100 group-hover:bg-slate-100/10 transition-colors">
              <GithubIcon size={32} />
            </div>
            <div>
              <h4 className="text-slate-100 font-bold font-heading text-lg">GitHub</h4>
              <p className="text-sm text-slate-400 mt-1 font-mono truncate max-w-[180px]">ShrutiKolpyakwar</p>
            </div>
          </a>

          <a href="/Certificates/Software_Engineer.pdf" target="_blank" rel="noopener noreferrer" className="glass-card p-8 flex flex-col items-center justify-center text-center gap-4 hover:border-mint-400/50 hover:shadow-[0_0_20px_rgba(100,230,180,0.15)] hover:-translate-y-1 transition-all group">
            <div className="p-4 bg-navy-800 rounded-full text-slate-400 group-hover:text-mint-400 group-hover:bg-mint-400/10 transition-colors">
              <FileText size={32} />
            </div>
            <div>
              <h4 className="text-slate-100 font-bold font-heading text-lg">Resume</h4>
              <p className="text-sm text-slate-400 mt-1">Download PDF</p>
            </div>
          </a>

          <button onClick={copyEmail} className="glass-card p-8 flex flex-col items-center justify-center text-center gap-4 hover:border-indigo-400/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] hover:-translate-y-1 transition-all group">
            <div className={`p-4 bg-navy-800 rounded-full transition-colors ${copied ? 'text-green-400 bg-green-400/10' : 'text-slate-400 group-hover:text-indigo-400 group-hover:bg-indigo-400/10'}`}>
              {copied ? <CheckCircle2 size={32} /> : <Copy size={32} />}
            </div>
            <div>
              <h4 className="text-slate-100 font-bold font-heading text-lg">{copied ? 'Copied!' : 'Copy Email'}</h4>
              <p className="text-sm text-slate-400 mt-1">To Clipboard</p>
            </div>
          </button>
        </div>
      </div>
    </Container>
  );
}
