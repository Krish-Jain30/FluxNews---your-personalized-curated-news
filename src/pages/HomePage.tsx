import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { LogOut, Globe, Globe2, BookOpen, Layers, Newspaper, Save, Search, Settings, User, ExternalLink, ShieldAlert, ArrowRight, Asterisk, Square, Clock, Download, PanelLeftClose, PanelLeftOpen, Trash2, MessageSquare, Share2, Sparkles, Mail } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp, doc, deleteDoc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import EPaperLayout from '../components/EPaperLayout';

const TOPICS = ['Technology', 'Business', 'Finance', 'Politics', 'Sports', 'Science', 'Health', 'Entertainment'];
const COUNTRIES = ['Global', 'US', 'UK', 'India', 'Australia', 'Canada', 'Europe'];
const EDITION_STYLES = [
  { id: 'shorts', name: 'Shorts', desc: 'Punchy 50-100 word summaries' },
  { id: 'deep-read', name: 'Deep Read', desc: 'Full web article length' },
  { id: 'article', name: 'Article Read', desc: 'Standard news format' }
];

function CommentSection({ item, onOpinionAdded }: { item: any, onOpinionAdded?: () => void }) {
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if(!comment.trim() || !auth.currentUser) return;
    setSaving(true);
    try {
      const opinionsRef = collection(db, 'users', auth.currentUser.uid, 'opinions');
      await addDoc(opinionsRef, {
        newsUrl: item.url,
        newsTitle: item.title,
        comment: comment,
        createdAt: serverTimestamp()
      });
      setSaved(true);
      if (onOpinionAdded) onOpinionAdded();
      setTimeout(() => setShowInput(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-4 pt-4 border-t border-white/10 w-full z-20 relative px-1">
      {!showInput && !saved ? (
        <button onClick={() => setShowInput(true)} className="flex items-center gap-2 text-white/50 hover:text-orange-400 transition-colors text-sm font-bold uppercase tracking-wider backdrop-blur-sm bg-black/20 p-2 rounded-lg border border-white/5">
          <MessageSquare className="w-4 h-4" /> Add Opinion
        </button>
      ) : saved ? (
        <div className="text-green-500 text-sm font-bold backdrop-blur-sm bg-black/20 p-2 rounded-lg inline-block border border-green-500/20">Opinion saved!</div>
      ) : (
        <div className="flex flex-col gap-2 backdrop-blur-md bg-black/40 p-4 rounded-xl border border-white/10">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-orange-500/50 resize-none"
            placeholder="Share your thoughts on this news..."
            rows={3}
          />
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowInput(false)} className="px-3 py-1.5 text-xs text-white/50 hover:text-white transition-colors">Cancel</button>
            <button onClick={handleSave} disabled={saving} className="px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-lg transition-colors disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Opinion'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ShareButton({ url, className = "", iconClassName = "w-4 h-4" }: { url: string, className?: string, iconClassName?: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex items-center">
      <button onClick={handleShare} className={`flex items-center justify-center transition-colors ${className}`} title="Copy URL">
        <Share2 className={iconClassName} />
      </button>
      {copied && <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-green-400 backdrop-blur-md bg-black/80 px-2 py-1 rounded shadow border border-white/10 pointer-events-none z-50">Copied!</span>}
    </div>
  );
}

function AISummaryBlock({ item }: { item: any }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSummary(null);
    setLoading(false);
    setError(null);
  }, [item?.url, item?.id]);

  const handleSummarize = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (summary || loading) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/summarize-single', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: item.title, description: item.description || item.content })
      });
      const data = await res.json();
      if (res.ok) {
        setSummary(data.summary);
      } else {
        setError(data.error || 'Failed to summarize.');
      }
    } catch (err: any) {
      setError('An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mt-4 mb-8">
      {!summary && !loading && !error && (
        <button 
          onClick={handleSummarize}
          className="w-full py-3 px-4 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/20 transition-colors flex items-center justify-center gap-2 text-sm font-semibold group"
        >
          <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Generate Quick Summary
        </button>
      )}
      
      {loading && (
        <div className="w-full py-4 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-3">
          <div className="w-4 h-4 rounded-full border-2 border-orange-400/50 border-t-orange-400 animate-spin"></div>
          <span className="text-sm text-white/50 font-medium">Generating quick summary...</span>
        </div>
      )}

      {error && (
        <div className="w-full p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
          {error}
          <button onClick={() => setError(null)} className="ml-4 underline hover:text-red-300">Retry</button>
        </div>
      )}

      {summary && (
        <div className="w-full p-5 rounded-2xl bg-zinc-900 border border-white/5 relative">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400/80">Quick Summary</span>
          </div>
          <p className="text-[15px] text-white/90 leading-relaxed font-medium">
            {summary}
          </p>
        </div>
      )}
    </div>
  );
}

function NewsCard({ item, style, idx, onOpinionAdded }: { item: any, style: string, idx?: number, onOpinionAdded?: () => void }) {
  if (style === 'shorts') {
    const hasImage = !!item.image;
    let variant = (idx || 0) % 4;

    if (!hasImage && (variant === 0 || variant === 1)) {
      variant = (variant % 2) + 2; 
    }

    if (variant === 0) {
      return (
        <div className="relative group flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#050505] min-h-[520px] p-8 transition-transform duration-500 hover:-translate-y-2">
          <div className="absolute inset-0">
            <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent"></div>
          </div>
          
          <div className="flex items-start justify-between z-10 relative mb-8">
            <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/20 text-white backdrop-blur-md bg-black/40">
              {item.source?.name || 'News API'}
            </span>
            <div className="w-8 h-8 flex items-center justify-center text-white">
              <Asterisk className="w-6 h-6 animate-[spin_10s_linear_infinite]" />
            </div>
          </div>

          <div className="z-10 relative mt-auto">
            <h3 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15] mb-6 drop-shadow-xl line-clamp-4">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">{item.title}</a>
            </h3>
            <div className="flex items-center justify-between pt-4">
               <span className="text-xs font-bold text-white/90 uppercase tracking-wider drop-shadow-md">
                 View More
               </span>
               <div className="flex items-center gap-3">
                 <ShareButton url={item.url} className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors shadow-lg" iconClassName="w-4 h-4" />
                 <a href={item.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
                   <ArrowRight className="w-5 h-5" />
                 </a>
               </div>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 1) {
      return (
        <div className="relative group flex flex-col justify-between overflow-hidden rounded-[2rem] bg-zinc-900 min-h-[460px] transition-transform duration-500 hover:-translate-y-2">
          <div className="p-8 pb-6 flex-1 flex flex-col z-10 relative bg-gradient-to-b from-[#111111] to-transparent">
            <div className="flex items-start justify-between mb-6">
              <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/10 text-white bg-white/5">
                {item.source?.name || 'News API'}
              </span>
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                 <div className="w-3 h-3 bg-white/50 rounded-full rounded-tr-none"></div>
              </div>
            </div>
            <h3 className="text-2xl lg:text-[1.75rem] font-bold text-white tracking-tight leading-snug line-clamp-4">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">{item.title}</a>
            </h3>
          </div>

          <div className="relative h-64 w-full mt-auto border-t border-white/5 overflow-hidden">
            <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="absolute bottom-6 left-8 right-8 flex items-center justify-between z-20">
               <span className="text-xs font-bold text-white drop-shadow-md uppercase tracking-wider backdrop-blur-sm bg-black/20 px-3 py-1 rounded-full border border-white/10">
                 Read Source
               </span>
               <div className="flex items-center gap-3">
                 <ShareButton url={item.url} className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm border border-white/10 text-white hover:bg-black/40 transition-colors shadow-xl" iconClassName="w-4 h-4" />
                 <a href={item.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:scale-110 shadow-xl">
                   <ArrowRight className="w-5 h-5" />
                 </a>
               </div>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 2) {
      return (
        <div className="relative group flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#B5B2D6] p-8 min-h-[380px] transition-transform duration-500 hover:-translate-y-2">
          <div className="flex items-start justify-between mb-8 z-10 relative">
            <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-black/20 text-black">
              {item.source?.name || 'News API'}
            </span>
            <div className="text-black font-bold text-xl leading-none">
              <Square className="w-5 h-5 fill-black" />
            </div>
          </div>

          <div className="z-10 relative flex-1 flex flex-col justify-center">
            <h3 className="text-2xl md:text-[1.75rem] font-bold text-black tracking-tight leading-[1.1] mb-4">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-black/70 transition-colors">{item.title}</a>
            </h3>
            {hasImage && (
               <div className="mt-4 rounded-xl overflow-hidden h-32 w-full shadow-inner border border-black/10">
                 <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 mix-blend-multiply transition-opacity duration-500" />
               </div>
            )}
            {!hasImage && (
              <p className="text-black/70 text-sm leading-relaxed line-clamp-3 font-medium mt-2">
                {item.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between z-10 relative mt-8 pt-6 border-t border-black/10">
            <span className="text-xs font-bold text-black/60 uppercase tracking-wider">
               Discover
            </span>
            <div className="flex items-center gap-3">
              <ShareButton url={item.url} className="w-10 h-10 rounded-full bg-black/10 text-black hover:bg-black/20 transition-colors" iconClassName="w-4 h-4" />
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:scale-110">
                 <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="relative group flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#EA6D2D] border border-black/5 p-8 min-h-[340px] transition-transform duration-500 hover:-translate-y-2">
        <div className="flex items-start justify-between mb-6 z-10 relative">
          <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-black/20 text-black/80">
            {item.source?.name || 'News API'}
          </span>
          <div className="w-6 h-6 rounded-full border-[3px] border-black/30"></div>
        </div>

        <div className="z-10 relative flex-1 mt-6">
          <h3 className="text-2xl md:text-[1.8rem] font-[800] text-black tracking-tight leading-[1.15] mb-4">
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-black/70 transition-colors">{item.title}</a>
          </h3>
          <p className="text-black/80 text-sm leading-relaxed line-clamp-3 font-medium mt-2">
             {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between z-10 relative mt-8 pt-6 border-t border-black/10">
          <span className="text-xs font-bold text-black/80 uppercase tracking-wider">
             Explore
          </span>
          <div className="flex items-center gap-3">
            <ShareButton url={item.url} className="w-10 h-10 rounded-full bg-black/10 text-black hover:bg-black/20 transition-colors" iconClassName="w-4 h-4" />
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center transition-all group-hover:-rotate-45">
               <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'deep-read') {
    return (
      <article className="bg-[#0A0A0A] border border-white/5 rounded-3xl overflow-hidden mb-12">
        <div className="p-8 md:p-12 border-b border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
            <span className="text-xs font-bold tracking-widest uppercase text-white/50">Deep Dive Analysis</span>
            <span className="text-xs font-medium text-white/30">•</span>
            <span className="text-xs font-medium text-white/30">{item.source?.name}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">{item.title}</h2>
        </div>
        {item.image && (
          <div className="w-full h-[40vh] md:h-[60vh] bg-neutral-900 border-b border-white/5 overflow-hidden">
            <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-8 md:p-12 max-w-4xl mx-auto">
          {item.description && <p className="text-xl text-white/60 leading-relaxed font-serif mb-8 border-b border-white/10 pb-8">{item.description}</p>}
          <div className="text-white/80 text-lg leading-[1.8] font-serif mb-12 whitespace-pre-wrap">
            {item.content || "Full detailed analysis of the event is available at the publisher's origin. The deep reading mode synthesizes multi-perspective analysis when context is provided, else highlights the publisher's primary excerpt."}
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-sm font-bold bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-full transition-colors border border-white/10 w-fit">
                Read Source Article on {item.source?.name} <ExternalLink className="w-4 h-4" />
              </a>
              <ShareButton url={item.url} className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10" iconClassName="w-4 h-4" />
            </div>
            <AISummaryBlock item={item} />
            <CommentSection item={item} onOpinionAdded={onOpinionAdded} />
          </div>
        </div>
      </article>
    );
  }

  if (style === 'article') {
    return (
      <div className="flex flex-col md:flex-row gap-6 p-6 bg-white/[0.01] hover:bg-white/[0.03] border-b border-white/5 transition-colors items-start">
        {item.image && (
          <div className="w-full md:w-64 h-40 shrink-0 rounded-xl overflow-hidden bg-neutral-900">
            <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 text-xs font-bold text-white/40 uppercase tracking-wider">
            <span>{item.source?.name}</span>
            <span>•</span>
            <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3 hover:text-orange-400 transition-colors cursor-pointer line-clamp-2">
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
          </h3>
          <p className="text-white/60 leading-relaxed line-clamp-3 mb-4">{item.description}</p>
          <div className="flex items-center justify-end gap-2">
            <ShareButton url={item.url} className="w-8 h-8 rounded-full bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-colors" iconClassName="w-4 h-4" />
          </div>
        </div>
      </div>
    );
  }

  // Source Read
  return (
    <div className="p-6 bg-[#050505] border border-white/10 rounded-xl flex items-center justify-between group hover:border-orange-500/50 transition-colors">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Globe2 className="w-4 h-4 text-orange-500" />
          <span className="text-xs font-bold uppercase tracking-widest text-white/50">{item.source?.name}</span>
        </div>
        <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">{item.title}</h3>
      </div>
      <div className="flex items-center gap-4 shrink-0 ml-6">
        <ShareButton url={item.url} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all" iconClassName="w-4 h-4" />
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-all text-white/50">
          <ArrowRightIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}

function ShortCarousel({ news, loadMore, hasMore, isLoadingMore, onOpinionAdded }: any) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevLength = useRef(news.length);
  useEffect(() => {
    if (news.length > prevLength.current && currentIndex === prevLength.current - 1) {
       setCurrentIndex(prevLength.current);
    }
    prevLength.current = news.length;
  }, [news.length, currentIndex]);

  // Reset index when news array is entirely replaced (e.g. new curation request)
  useEffect(() => {
    if (news.length > 0 && currentIndex >= news.length) {
      setCurrentIndex(0);
    }
  }, [news, currentIndex]);

  if (!news || news.length === 0) return null;

  const item = news[currentIndex];
  
  const handleNext = () => {
    if (currentIndex < news.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (hasMore && !isLoadingMore) {
      loadMore();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="relative w-full min-h-full flex-1 overflow-hidden rounded-[2rem] bg-neutral-900 border border-white/10 group flex flex-col shadow-[0_0_30px_rgba(0,0,0,0.8)]">
      {item.image ? (
        <div className="absolute inset-0 z-0">
          <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none"></div>
        </div>
      ) : (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-neutral-900 to-black"></div>
      )}
      
      <div className="relative flex-1 p-8 md:p-14 flex flex-col justify-end z-10 w-full h-full">
        <div className="mb-5 flex items-center justify-between w-full mt-auto">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-black bg-orange-400 px-3 py-1.5 rounded-full">
              {item.source?.name || 'News API'}
            </span>
            <span className="text-xs font-medium text-white/70 drop-shadow-md">{new Date(item.publishedAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-3">
            <ShareButton url={item.url} className="text-white/50 hover:text-white transition-colors" iconClassName="w-5 h-5" />
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors drop-shadow-md" title="Read Original">
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-[1.15] tracking-tight drop-shadow-lg pb-2 mt-auto">
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="line-clamp-4 hover:text-orange-300 transition-colors">{item.title}</a>
        </h2>
        
        <div className="text-white/80 text-base md:text-lg leading-relaxed mb-8 font-light whitespace-pre-wrap drop-shadow-md pb-4">
          {item.content || item.description || "No detailed summary available for this item."}
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/20 w-full mt-auto mb-4">
          <button 
            onClick={handlePrev} 
            disabled={currentIndex === 0}
            className="w-14 h-14 rounded-full border border-white/30 bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 hover:border-white/50 transition-all disabled:opacity-30 disabled:pointer-events-none shrink-0"
          >
            <ArrowRight className="w-6 h-6 rotate-180" />
          </button>

          <button 
            onClick={handleNext}
            disabled={(!hasMore && currentIndex === news.length - 1) || isLoadingMore}
            className="w-14 h-14 rounded-full border border-orange-500/50 bg-orange-500/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-orange-500 hover:border-orange-500 hover:scale-105 transition-all disabled:opacity-30 disabled:pointer-events-none shadow-lg shrink-0"
          >
            {isLoadingMore && currentIndex === news.length - 1 ? (
              <div className="w-6 h-6 border-[3px] border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <ArrowRight className="w-6 h-6" />
            )}
          </button>
        </div>
        <AISummaryBlock item={item} />
        <CommentSection item={item} onOpinionAdded={onOpinionAdded} />
      </div>
    </div>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

export default function HomePage() {
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Selections
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedCountry, setSelectedCountry] = useState('Global');
  const [editionStyle, setEditionStyle] = useState('shorts');
  const [frequency, setFrequency] = useState('live');
  const [newsletterName, setNewsletterName] = useState('');

  const [news, setNews] = useState<any[]>([]);
  const [isCurating, setIsCurating] = useState(false);
  const [curationError, setCurationError] = useState('');
  const [currentStyle, setCurrentStyle] = useState('shorts');
  
  const [pageToken, setPageToken] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [savedEditionsList, setSavedEditionsList] = useState<any[]>([]);
  const [opinionsList, setOpinionsList] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [followedTopicsList, setFollowedTopicsList] = useState<any[]>([]);
  const [customTopicInput, setCustomTopicInput] = useState('');

  const observer = useRef<IntersectionObserver | null>(null);
  const lastNewsElementRef = useCallback((node: any) => {
    if (isLoadingMore || isCurating) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });
    if (node) observer.current.observe(node);
  }, [isLoadingMore, isCurating, hasMore]);

  const loadSavedEditions = async (uid: string) => {
    try {
      const editionsRef = collection(db, 'users', uid, 'editions');
      const q = query(editionsRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const editions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSavedEditionsList(editions);
    } catch (err: any) {
      console.error("Error loading editions", err);
    }
  };

  const loadOpinions = async (uid: string) => {
    try {
      const opinionsRef = collection(db, 'users', uid, 'opinions');
      const q = query(opinionsRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const opinions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOpinionsList(opinions);
    } catch (err: any) {
      console.error("Error loading opinions", err);
    }
  };

  const loadFollowedTopics = async (uid: string) => {
    try {
      const userRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        const topics = data.followedTopics || [];
        setFollowedTopicsList(topics.map((t: string) => ({ id: t, name: t })));
      }
    } catch (err: any) {
      console.error("Error loading topics", err);
    }
  };

  const handleFollowTopic = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!customTopicInput.trim() || !auth.currentUser) return;
    
    try {
      const topicName = customTopicInput.trim();
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        await setDoc(userRef, { followedTopics: [topicName] }, { merge: true });
      } else {
        const currentTopics = userSnap.data().followedTopics || [];
        if (!currentTopics.includes(topicName)) {
           await updateDoc(userRef, { followedTopics: [...currentTopics, topicName] });
        }
      }
      setCustomTopicInput('');
      loadFollowedTopics(auth.currentUser.uid);
      if (!selectedTopics.includes(topicName)) {
        setSelectedTopics(prev => [...prev, topicName]);
      }
    } catch (err) {
      console.error("Error following topic", err);
    }
  };

  const handleUnfollowTopic = async (topicId: string, topicName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!auth.currentUser) return;
    try {
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
         const currentTopics = userSnap.data().followedTopics || [];
         const newTopics = currentTopics.filter((t: string) => t !== topicName);
         await updateDoc(userRef, { followedTopics: newTopics });
      }
      loadFollowedTopics(auth.currentUser.uid);
      setSelectedTopics(prev => prev.filter(t => t !== topicName));
    } catch (err) {
      console.error('Error unfollowing topic:', err);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserName(user.displayName || user.email?.split('@')[0] || 'Curator');
        setLoading(false);
        loadSavedEditions(user.uid);
        loadOpinions(user.uid);
        loadFollowedTopics(user.uid);
      } else {
        navigate('/auth');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = () => {
    signOut(auth);
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev => prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]);
  };

  const fetchNewsFromApi = async (currentToken: string | null) => {
    const res = await fetch('/api/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topics: selectedTopics,
        country: selectedCountry,
        editionStyle: editionStyle,
        frequency: frequency,
        pageToken: currentToken
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to curate');
    return data;
  };

  const curateEdition = async () => {
    setIsCurating(true);
    setCurationError('');
    setPageToken(null);
    try {
      const data = await fetchNewsFromApi(null);
      setNews(data.articles || []);
      setHasMore(data.hasMore);
      if (data.nextPageToken) setPageToken(data.nextPageToken);
      setCurrentStyle(editionStyle);
    } catch (err: any) {
      setCurationError(err.message);
    } finally {
      setIsCurating(false);
    }
  };

  const loadMore = async () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    try {
      const data = await fetchNewsFromApi(pageToken);
      
      setNews(prevList => {
        const existingUrls = new Set(prevList.map((item: any) => item.url));
        const newUniqueArticles = (data.articles || []).filter((item: any) => !existingUrls.has(item.url));
        return [...prevList, ...newUniqueArticles];
      });
      
      setHasMore(data.hasMore);
      if (data.nextPageToken) setPageToken(data.nextPageToken);
    } catch (err: any) {
      console.error("Failed to load more:", err.message);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleSaveEdition = async () => {
    if (!auth.currentUser || news.length === 0) return;
    setIsSaving(true);
    try {
      const editionsRef = collection(db, 'users', auth.currentUser.uid, 'editions');
      await addDoc(editionsRef, {
        name: newsletterName || 'Custom Edition',
        style: currentStyle,
        news: news,
        topics: selectedTopics,
        country: selectedCountry,
        createdAt: serverTimestamp()
      });
      loadSavedEditions(auth.currentUser.uid);
    } catch (err) {
      console.error('Error saving edition:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEdition = async (editionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!auth.currentUser) return;
    
    try {
      const editionRef = doc(db, 'users', auth.currentUser.uid, 'editions', editionId);
      await deleteDoc(editionRef);
      loadSavedEditions(auth.currentUser.uid);
    } catch (err) {
      console.error('Error deleting edition:', err);
    }
  };

  const handleDeleteOpinion = async (opinionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!auth.currentUser) return;
    
    try {
      const opinionRef = doc(db, 'users', auth.currentUser.uid, 'opinions', opinionId);
      await deleteDoc(opinionRef);
      loadOpinions(auth.currentUser.uid);
    } catch (err) {
      console.error('Error deleting opinion:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#050505] text-white flex flex-col font-sans overflow-hidden print:bg-white print:text-black print:h-auto print:overflow-visible">
      {/* Navbar exactly like landing page */}
      <nav className="border-b border-white/5 bg-[#050505]/95 backdrop-blur-xl z-50 py-4 px-6 relative shrink-0 print:hidden">
        <div className="absolute top-[-50%] left-[10%] w-[300px] h-[300px] rounded-full bg-orange-600/10 blur-[100px] pointer-events-none mix-blend-screen"></div>
        <div className="max-w-[1600px] mx-auto w-full flex items-center justify-between relative z-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-600 to-orange-400 rotate-45 scale-110"></div>
                <div className="absolute inset-[2px] bg-[#050505] rounded-md"></div>
                <div className="absolute w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
              </div>
              <span className="font-sans font-bold text-xl tracking-tight">FluxNews</span>
            </div>
            
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/70 hover:text-white"
              title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
            </button>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-xs font-semibold text-white/50 cursor-pointer pl-4" title="Email Delivery is coming soon">
              <Mail className="w-3.5 h-3.5" />
              <span>Email Delivery</span>
              <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded text-[9px] tracking-wider uppercase ml-1">Coming Soon</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-2">
              <span className="text-xs font-bold text-white/50 tracking-wider">WELCOME BACK</span>
              <span className="text-sm font-semibold">{userName}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-orange-500 font-bold">
              {userName.charAt(0).toUpperCase()}
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 ml-2 hover:bg-white/5 rounded-full transition-colors text-white/50 hover:text-white"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden print:overflow-visible">
        {/* Sidebar */}
        <aside className={`shrink-0 border-r border-white/5 bg-white/[0.01] backdrop-blur-3xl overflow-y-auto overflow-x-hidden flex flex-col hide-scrollbar relative z-10 print:hidden transition-all duration-300 ${isSidebarOpen ? 'w-[380px]' : 'w-0 border-r-0 opacity-0'}`}>
          <div className="w-[380px]">
            <div className="p-6 space-y-10">
            {/* Section 1: Topics */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold mb-4">
                <Layers className="w-4 h-4" />
                <h2>1. Topics</h2>
              </div>
              
              <form onSubmit={handleFollowTopic} className="mb-4 relative">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={customTopicInput}
                    onChange={(e) => setCustomTopicInput(e.target.value)}
                    placeholder="Search any topic..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-full py-2 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-orange-500/50 transition-colors"
                  />
                  <div className="absolute right-1">
                    <button
                      type="submit"
                      disabled={!customTopicInput.trim()}
                      className="p-1.5 bg-orange-600 hover:bg-orange-700 disabled:bg-white/10 disabled:text-white/30 text-white rounded-full transition-colors flex items-center justify-center"
                      title="Follow Topic"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </form>

              <div className="flex flex-wrap gap-2 mb-4">
                {followedTopicsList.map((topicItem, index) => (
                  <div key={topicItem.id || index} className="relative group inline-flex">
                    <button
                      onClick={() => toggleTopic(topicItem.name)}
                      className={`px-4 py-2 pr-8 rounded-full text-xs font-semibold border transition-all duration-300 ${
                        selectedTopics.includes(topicItem.name)
                          ? 'bg-orange-500/10 border-orange-500/50 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.1)]'
                          : 'bg-white/[0.03] border-white/10 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      {topicItem.name}
                    </button>
                    <button
                      onClick={(e) => handleUnfollowTopic(topicItem.id, topicItem.name, e)}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-white/30 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                      title="Unfollow"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {TOPICS.map(topic => (
                  <button
                    key={topic}
                    onClick={() => toggleTopic(topic)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
                      selectedTopics.includes(topic)
                        ? 'bg-orange-500/10 border-orange-500/50 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.1)]'
                        : 'bg-white/[0.03] border-white/10 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 2: News Origin */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold mb-4">
                <Globe2 className="w-4 h-4" />
                <h2>2. News Origin</h2>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-medium text-white/60">Region / Country</label>
                <div className="relative">
                  <select 
                    value={selectedCountry}
                    onChange={(e) => {
                      setSelectedCountry(e.target.value);
                    }}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500/50 appearance-none text-white transition-colors"
                  >
                    {COUNTRIES.map(c => <option key={c} value={c} className="bg-[#111]">{c}</option>)}
                  </select>
                  <Globe className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Section 3: Edition Style */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold mb-4">
                <BookOpen className="w-4 h-4" />
                <h2>3. Edition Style</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {EDITION_STYLES.map(style => (
                  <button
                    key={style.id}
                    onClick={() => setEditionStyle(style.id)}
                    className={`p-4 rounded-xl border text-left flex flex-col gap-1 transition-all duration-300 ${
                      editionStyle === style.id
                        ? 'bg-orange-500/10 border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.1)]'
                        : 'bg-white/[0.02] border-white/5 hover:bg-white/5 hover:border-white/10'
                    }`}
                  >
                    <span className={`text-sm font-bold ${editionStyle === style.id ? 'text-orange-400' : 'text-white/90'}`}>{style.name}</span>
                    <span className="text-[10px] text-white/40 leading-snug">{style.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full h-px bg-white/5"></div>

            {/* Section 4: Naming & Curate */}
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/60 px-1">Edition Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Morning Tech Brew"
                  value={newsletterName}
                  onChange={(e) => setNewsletterName(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500/50 text-white transition-colors placeholder:text-white/20"
                />
              </div>

              <button onClick={curateEdition} className="w-full relative group overflow-hidden bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white font-extrabold text-[13px] tracking-[0.15em] uppercase py-4 rounded-xl transition-all duration-500 hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.6)] flex items-center justify-center gap-2">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,rgba(255,255,255,0.4)_50%,transparent_100%)] -translate-x-[150%] skew-x-[-20deg] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out"></div>
                <div className="absolute inset-0 bg-white/20 mix-blend-overlay translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <span className="relative z-10 drop-shadow-lg">Curate My Edition</span>
                <svg className="w-4 h-4 relative z-10 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

            {/* Section 6: Saved Editions */}
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold mb-4">
                <Save className="w-4 h-4" />
                <h2>6. Saved Editions</h2>
              </div>
              
              <div className="space-y-2">
                {savedEditionsList.length === 0 ? (
                  <div className="text-white/30 text-xs italic p-4 text-center border border-white/5 bg-white/[0.01] rounded-lg">No saved editions yet.</div>
                ) : (
                  savedEditionsList.map((saved, i) => (
                  <div key={i} onClick={() => {
                      setNews(saved.news || []);
                      setCurrentStyle(saved.style || 'shorts');
                      setNewsletterName(saved.name || 'Saved Edition');
                      setHasMore(false);
                      setIsCurating(false);
                      setCurationError('');
                    }} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                        <Newspaper className="w-4 h-4 text-white/50 group-hover:text-orange-400" />
                      </div>
                      <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors truncate max-w-[120px]">{saved.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] text-white/30 uppercase tracking-wider font-bold group-hover:text-white/50 transition-colors">Load</span>
                       <button 
                         onClick={(e) => handleDeleteEdition(saved.id, e)}
                         className="p-1.5 rounded-md hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-colors"
                         title="Delete Edition"
                       >
                         <Trash2 className="w-3.5 h-3.5" />
                       </button>
                    </div>
                  </div>
                  ))
                )}
              </div>
            </div>

            {/* Section 7: Your Opinions */}
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold mb-4">
                <MessageSquare className="w-4 h-4" />
                <h2>7. Your Opinions</h2>
              </div>
              
              <div className="space-y-2">
                {opinionsList.length === 0 ? (
                  <div className="text-white/30 text-xs italic p-4 text-center border border-white/5 bg-white/[0.01] rounded-lg">No opinions yet.</div>
                ) : (
                  opinionsList.map((op, i) => (
                  <div key={i} className="flex flex-col gap-2 p-3 rounded-lg bg-white/[0.02] border border-white/5 transition-colors group relative">
                    <a href={op.newsUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-white/80 group-hover:text-orange-400 transition-colors line-clamp-2 pr-6">
                      {op.newsTitle}
                    </a>
                    <p className="text-sm text-white/60 bg-black/20 p-2 rounded border border-white/5 italic">"{op.comment}"</p>
                    <button 
                      onClick={(e) => handleDeleteOpinion(op.id, e)}
                      className="absolute top-2 right-2 p-1.5 rounded-md hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete Opinion"
                     >
                       <Trash2 className="w-3.5 h-3.5" />
                     </button>
                  </div>
                  ))
                )}
              </div>
            </div>

          </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-y-auto bg-[#000000] z-0 p-8 print:p-0 print:bg-white print:overflow-visible">
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-orange-900/5 blur-[150px] pointer-events-none mix-blend-screen print:hidden"></div>
          
          {news.length === 0 && !isCurating && !curationError ? (
            <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center relative z-10">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-32 h-32 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-2xl flex items-center justify-center mb-8 relative group"
              >
                <div className="absolute inset-0 rounded-full border border-orange-500/20 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700"></div>
                <div className="w-16 h-16 bg-gradient-to-tr from-orange-600 to-orange-400 rounded-xl rotate-45 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                  <Newspaper className="w-6 h-6 text-white -rotate-45" />
                </div>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
              >
                Your personal <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Autonomous Desktop</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-white/50 text-lg max-w-xl leading-relaxed"
              >
                Configure your topics, select your sources, and choose your reading style from the sidebar to curate your next unique edition of FluxNews.
              </motion.p>
            </div>
          ) : isCurating ? (
             <div className="flex flex-col items-center justify-center min-h-[80vh] relative z-10">
               <div className="w-12 h-12 border-4 border-white/10 border-t-orange-500 rounded-full animate-spin mb-6"></div>
               <p className="text-orange-500 font-bold tracking-widest uppercase text-sm animate-pulse">Curating your edition...</p>
             </div>
          ) : curationError ? (
             <div className="max-w-xl mx-auto flex flex-col items-center justify-center min-h-[50vh] text-center relative z-10">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-6">
                  <ShieldAlert className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">API Connectivity Issue</h3>
                <p className="text-white/50 leading-relaxed max-w-md mx-auto">{curationError}</p>
             </div>
          ) : currentStyle === 'article' ? (
            <div className="mx-auto relative z-10 h-full flex flex-col max-w-none w-full print:absolute print:inset-0 print:bg-white print:z-50 text-black">
              <EPaperLayout 
                 news={news} 
                 newsletterName={newsletterName} 
                 loadMore={loadMore} 
                 hasMore={hasMore} 
                 isLoadingMore={isLoadingMore} 
                 lastNewsElementRef={lastNewsElementRef}
                 onSave={handleSaveEdition}
                 isSaving={isSaving}
              />
            </div>
          ) : (
            <div className={`mx-auto relative z-10 pb-6 h-full flex flex-col ${currentStyle === 'shorts' ? 'max-w-none w-full' : 'max-w-5xl space-y-8'}`}>
              <header className={`border-white/5 ${currentStyle === 'shorts' ? 'mb-4 pb-0 border-none px-4' : 'mb-12 pb-8 border-b'} flex justify-between items-start`}>
                <div>
                  <h1 className="text-3xl font-extrabold text-white mb-2">{newsletterName || 'Your Custom Edition'}</h1>
                  <p className="text-white/50 text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • <span className="text-orange-500 font-bold">{currentStyle.toUpperCase()} FORMAT</span></p>
                </div>
                <div className="flex items-center gap-3">
                   <button onClick={handleSaveEdition} disabled={isSaving} className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-sm transition-colors text-white font-bold">
                     {isSaving ? <span className="animate-spin w-4 h-4 rounded-full border-2 border-white/20 border-t-white"></span> : <Save className="w-4 h-4" />} Save Edition
                   </button>
                </div>
              </header>

              {currentStyle === 'shorts' ? (
                <div className="flex-1 min-h-[75vh] w-full">
                  <ShortCarousel news={news} loadMore={loadMore} hasMore={hasMore} isLoadingMore={isLoadingMore} onOpinionAdded={() => auth.currentUser && loadOpinions(auth.currentUser.uid)} />
                </div>
              ) : (
                <>
                  <div className="space-y-12">
                    {news.map((item, idx) => (
                      <div 
                        ref={news.length === idx + 1 ? lastNewsElementRef : null} 
                        key={idx} 
                      >
                        <NewsCard item={item} style={currentStyle} idx={idx} onOpinionAdded={() => auth.currentUser && loadOpinions(auth.currentUser.uid)} />
                      </div>
                    ))}
                  </div>

                  {isLoadingMore && (
                    <div className="flex justify-center py-8 print:hidden">
                      <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                  
                  {!isLoadingMore && !hasMore && news.length > 0 && (
                    <div className="text-center py-12 text-white/40 font-bold tracking-widest uppercase text-xs print:hidden">
                      You've reached the end of this edition
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </main>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </div>
  );
}
