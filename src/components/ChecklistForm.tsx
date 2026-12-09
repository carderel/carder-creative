import React, { useState } from 'react';
import { trackEvent } from '../lib/analytics';
import { CONTACT_CHANNELS } from '../data/contactPage';

// REPLACE THIS WITH YOUR FORMSPREE ID
const FORMSPREE_ID = "mjgzvwvg";

const ChecklistForm = () => {
  const [status, setStatus] = useState<'idle' | 'fetching' | 'success' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  // Signed, expiring link from /api/checklist; null when the token call failed.
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  // The PDF is not a public file. Ask the Pages Function for a 24-hour token.
  const fetchDownloadUrl = async (email: string, website: string): Promise<string | null> => {
    try {
      const res = await fetch('/api/checklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, hp_field: website }),
      });
      if (!res.ok) return null;
      const { token } = (await res.json()) as { token?: unknown };
      return typeof token === 'string' && token ? `/api/checklist?token=${encodeURIComponent(token)}` : null;
    } catch {
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('fetching');
    setProgress(0);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') ?? '');
    const website = String(formData.get('hp_field') ?? '');
    // `hp_field` is a honeypot; Formspree also drops submissions with `_gotcha` set.
    const data = { email, _gotcha: website };

    // Start UI progress animation
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 10;
      if (currentProgress >= 90) {
        currentProgress = 90;
        clearInterval(interval);
      }
      setProgress(Math.floor(currentProgress));
    }, 100);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      clearInterval(interval);
      if (response.ok) {
        setProgress(100);
        trackEvent('checklist_signup', { lead_type: 'checklist', page_path: window.location.pathname });
        setDownloadUrl(await fetchDownloadUrl(email, website));
        setTimeout(() => setStatus('success'), 500);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      clearInterval(interval);
      setStatus('error');
    }
  };

  if (status === 'fetching') {
    return (
      <div className="p-6 sm:p-10 font-mono text-left">
        <div className="text-neon-cyan text-xs mb-4 uppercase tracking-[0.2em]">_Initializing_Secure_Fetch</div>
        <div className="w-full bg-white/5 h-2 mb-6 overflow-hidden">
          <div 
            className="bg-neon-cyan h-full transition-all duration-300 shadow-[0_0_10px_#00f2ff]" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="text-slate-500 text-[10px] space-y-1 uppercase tracking-widest text-left">
          <div>{">"} Connecting to node_columbus_614...</div>
          <div>{">"} Requesting asset: visibility_checklist.pkg</div>
          <div>{">"} Verifying credentials...</div>
          {progress > 40 && <div>{">"} Decrypting payload...</div>}
          {progress > 70 && <div>{">"} Bypassing crawler blocks...</div>}
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="p-6 sm:p-10 text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="flex items-center justify-center h-20 w-20 bg-neon-purple/20 mx-auto mb-8">
          <svg className="h-10 w-10 text-neon-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </div>
        <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Payload_Ready</h3>
        <p className="text-slate-400 font-medium uppercase text-[10px] tracking-widest leading-loose mb-10">
          The AI Visibility Checklist has been <br /> synchronized with your device.
        </p>
        {downloadUrl ? (
          <a
            href={downloadUrl}
            download="visibility_checklist.pdf"
            onClick={() => trackEvent('file_download', { file_name: 'visibility_checklist.pdf', lead_type: 'checklist', link_location: 'checklist_modal' })}
            className="inline-block bg-neon-purple text-white px-10 py-5 font-black uppercase text-xs tracking-[0.4em] shadow-[0_0_20px_rgba(255,0,229,0.3)] hover:bg-white hover:text-dark-bg transition-all active:scale-95"
          >
            Execute_Download
          </a>
        ) : (
          <p className="text-slate-300 text-sm font-medium leading-relaxed">
            We could not load your download link. Email{' '}
            <a href={`mailto:${CONTACT_CHANNELS.email}`} className="text-neon-cyan font-bold underline underline-offset-4 hover:text-white transition-colors">
              {CONTACT_CHANNELS.email}
            </a>{' '}
            and we will send the checklist.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-10 text-left">
      <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">
        ACCESS <br />
        <span className="text-transparent bg-clip-text vapor-gradient">INTEL</span>
      </h2>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-10 leading-loose">
        Enter your terminal address to unlock the <br /> AI Visibility Self-Assessment Checklist.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label htmlFor="check-email" className="block text-[10px] font-black text-neon-cyan uppercase tracking-[0.3em] mb-4">Work Email</label>
          <input
            type="email"
            id="check-email"
            name="email"
            required
            className="w-full bg-transparent border-b border-white/20 py-4 text-white font-bold placeholder:text-white/10 focus:border-neon-cyan outline-none transition-all"
            placeholder="j.doe@network.com"
          />
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots that fill it get no token. */}
        <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        {status === 'error' && (
          <p role="alert" className="text-red-400 text-xs font-bold leading-relaxed">
            We may not have received your request. Email{' '}
            <a href={`mailto:${CONTACT_CHANNELS.email}`} className="underline hover:text-white">{CONTACT_CHANNELS.email}</a>{' '}
            or call <a href={CONTACT_CHANNELS.phoneHref} className="underline hover:text-white">{CONTACT_CHANNELS.phone}</a>{' '}
            and we will send the checklist.
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-white text-dark-bg py-6 font-black uppercase text-sm tracking-[0.3em] hover:bg-neon-cyan transition-all active:scale-95 shadow-xl"
        >
          Request_Access
        </button>
      </form>
    </div>
  );
};

export default ChecklistForm;
