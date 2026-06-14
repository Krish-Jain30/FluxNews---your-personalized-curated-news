import React, { useRef, useState, useEffect } from 'react';
import { Download, Printer, Save, ChevronLeft, ChevronRight } from 'lucide-react';

const NewsImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) return null;

  return (
    <div className="w-full h-full overflow-hidden fadeIn">
      <img 
        src={src} 
        alt={alt} 
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${className} animate-in fade-in duration-700`} 
      />
    </div>
  );
};

const truncateText = (text: string, maxWords: number = 100) => {
  if (!text) return '';
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(' ') + '...';
};

export default function EPaperLayout({ news, newsletterName, loadMore, hasMore, isLoadingMore, lastNewsElementRef, onSave, isSaving }: any) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const frontPageCount = 5;
  const otherPageCount = 9;
  
  const chunks = [];
  if (news && news.length > 0) {
    chunks.push(news.slice(0, frontPageCount));
    let start = frontPageCount;
    while (start < news.length) {
      chunks.push(news.slice(start, start + otherPageCount));
      start += otherPageCount;
    }
  }

  const totalPages = chunks.length || 1;
  
  // Preload next page
  useEffect(() => {
    if (currentPage >= totalPages - 2 && hasMore && !isLoadingMore) {
      loadMore();
    }
  }, [currentPage, totalPages, hasMore, isLoadingMore, loadMore]);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  if (!news || news.length === 0) return null;

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(p => p + 1);
    } else if (hasMore) {
      loadMore();
      if (!isLoadingMore) setCurrentPage(p => p + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1);
    }
  };

  return (
    <div className="w-full h-full flex-1 relative bg-[#efefef] p-0 md:p-8 rounded-xl print:ring-0 print:p-0 print:bg-white overflow-hidden print:overflow-visible print:h-auto flex flex-col items-center">
      {/* Action Bar */}
      <div className="w-full max-w-6xl mb-6 flex flex-col md:flex-row justify-between items-center print:hidden border-b border-black/10 pb-4 gap-4">
        <h2 className="text-black/50 font-bold tracking-widest text-sm uppercase">E-Paper Mode</h2>
        
        {/* Pagination Controls */}
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded shadow-sm border border-black/10">
          <button 
            onClick={prevPage}
            disabled={currentPage === 0}
            className="p-1 hover:bg-black/5 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>
          <span className="text-xs font-bold uppercase tracking-widest text-black/70 min-w-[80px] text-center">
            {totalPages > 0 ? `Page ${currentPage + 1} of ${totalPages}` : 'Loading'}
          </span>
          <button 
            onClick={nextPage}
            disabled={currentPage >= totalPages - 1 && !hasMore}
            className="p-1 hover:bg-black/5 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={onSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-[#e34234] hover:bg-[#c93a2e] text-white px-5 py-2.5 rounded-sm shadow transition-colors font-bold text-sm tracking-wide uppercase"
          >
            {isSaving ? <span className="animate-spin w-4 h-4 rounded-full border-2 border-white/20 border-t-white"></span> : <Save className="w-4 h-4" />} Save Edition
          </button>
        </div>
      </div>

      {/* Internal scroll wrapper for the paper */}
      <div className="w-full overflow-y-auto no-scrollbar flex flex-col items-center pb-20 print:overflow-visible print:pb-0">
        {chunks.map((pageNews, pageIndex) => (
        <div 
          key={pageIndex}
          ref={pageIndex === currentPage ? containerRef : null}
          className={`epaper-sheet w-full max-w-[1400px] bg-[#f9e9d9] text-black shadow-2xl p-6 md:p-10 print:shadow-none print:w-[100%] print:max-w-none print:p-4 transition-opacity duration-300 ${pageIndex === currentPage ? 'block' : 'hidden print:block print:break-before-page print:mb-8'} min-h-[80vh] print:min-h-0 print:bg-[#f9e9d9] border-[1px] border-black/10 print:border-none`}
        >
          {/* Header Ribbon */}
          <div className="border-y-[1px] border-black/60 py-2 mb-2 flex justify-between items-center uppercase tracking-widest text-[10px] font-bold text-black flex-wrap gap-2">
            <span className="text-left w-1/4 truncate">{today}</span>
            <div className="flex gap-4 items-center flex-1 justify-center shrink-0">
               <div className="flex items-center gap-2 border-r border-black/20 pr-4">
                 <div className="w-5 h-5 rounded-full bg-[#cc3333] text-white flex items-center justify-center font-serif shadow-sm">K</div>
                 <span className="text-[8px] leading-tight">EDITOR<br/>K.J.</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-5 h-5 rounded-full bg-[#cc3333] text-white flex items-center justify-center font-serif shadow-sm">M</div>
                 <span className="text-[8px] leading-tight">CHIEF<br/>AUTHOR</span>
               </div>
            </div>
            <span className="text-right w-1/4 text-[#cc3333] font-black truncate">{newsletterName || 'Custom Edition'} - PG {pageIndex + 1}</span>
          </div>

          <div className="w-full bg-[#cc3333] text-white py-1.5 text-center font-black uppercase tracking-[0.2em] text-[10px] mb-8 shadow-sm">
            THE ECONOMIC TIMES INFLUENCE
          </div>

          {/* Header Title (Only on first page) */}
          {pageIndex === 0 && (
            <div className="flex justify-between items-end border-b-[6px] border-black pb-2 mb-6">
              <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-black leading-none" style={{ transform: 'scaleY(1.02)'}}>Flux News</h1>
              <div className="text-right pb-2 hidden md:block">
                <div className="text-xs font-bold uppercase tracking-widest border-b border-black mb-1 pb-1 text-black/60">Price: Free</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#cc3333]">Vol. 1</div>
              </div>
            </div>
          )}

          {/* Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-t-[3px] border-b-[3px] border-black mt-2 print:border-t-[3px] print:border-b-[3px] print:grid-cols-12">
            
            {/* Left Sidebar (Narrow) */}
            <div className="lg:col-span-3 flex flex-col h-full border-b-[1px] border-black lg:border-b-0 lg:border-r-[1px] print:border-r-[1px]">
              <div className="bg-black/5 text-black px-3 py-1.5 font-bold uppercase text-[10px] tracking-widest text-center border-b-[1px] border-black">
                In Brief
              </div>
              <div className="flex flex-col p-5 gap-6">
                {pageNews.slice(1, 3).map((item: any, idx: number) => (
                  <div key={idx} className="pb-6 border-b-[1px] border-black/20 last:border-b-0 last:pb-0">
                    <div className="text-[#cc3333] uppercase tracking-widest text-[9px] font-black mb-2">
                      {item.source?.name}
                    </div>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 hover:underline block group">
                      <h3 className="text-xl font-serif font-bold leading-[1.2] tracking-tight mb-2 group-hover:text-blue-800 transition-colors">
                        {item.title}
                      </h3>
                    </a>
                    <div className="text-[13px] font-serif leading-[1.6] text-black/80 text-justify">
                      {truncateText(item.description, 100)}
                    </div>
                  </div>
                ))}
                
                {pageIndex === 0 && (
                  <div className="bg-black/5 p-4 border-[1px] border-black/20 mt-auto">
                     <div className="text-[10px] font-black uppercase tracking-widest mb-2 border-b-[1px] border-black/30 pb-1">Key Statistics</div>
                     <div className="flex justify-between text-xs py-1 border-b-[1px] border-black/10"><span>Articles</span><span className="font-bold">{news.length}</span></div>
                     <div className="flex justify-between text-xs py-1 border-b-[1px] border-black/10"><span>Topics</span><span className="font-bold">Mixed</span></div>
                     <div className="flex justify-between text-xs py-1"><span>Format</span><span className="font-bold">E-Paper</span></div>
                  </div>
                )}
              </div>
            </div>

            {/* Main Story (Center) */}
            {pageNews[0] && (
              <div className="lg:col-span-6 flex flex-col h-full border-b-[1px] border-black lg:border-b-0 lg:border-r-[1px] print:border-r-[1px]">
                <div className="p-6 md:p-8">
                  <span className="bg-[#cc3333] text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 inline-block mb-4 shadow-sm">
                    {pageIndex === 0 ? 'Front Page' : 'Featured Story'}
                  </span>
                  <a href={pageNews[0].url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 hover:underline block group">
                    <h2 className="text-4xl md:text-5xl font-serif font-black leading-[1.1] tracking-tight mb-4 group-hover:text-blue-800 transition-colors">{pageNews[0].title}</h2>
                  </a>
                  <div className="text-sm font-serif leading-[1.6] text-black/80 mb-6 font-bold text-justify border-b-[1px] border-black/30 pb-4">
                     {truncateText(pageNews[0].description, 150)}
                  </div>
                  
                  {pageNews[0].image && (
                    <a href={pageNews[0].url} target="_blank" rel="noopener noreferrer" className="block w-full mb-6 relative grayscale hover:grayscale-0 transition-all duration-700 border-[1px] border-black/20 p-1 bg-white">
                      <NewsImage src={pageNews[0].image} alt={pageNews[0].title} className="w-full min-h-[250px] max-h-[400px] object-cover" />
                    </a>
                  )}
                  
                  <div className="columns-1 md:columns-2 gap-8 text-black font-serif text-[14px] leading-[1.8] text-justify">
                    <span className="float-left text-5xl leading-[0.8] font-black pr-2 pt-2">{pageNews[0].content ? pageNews[0].content.charAt(0).toUpperCase() : ''}</span>
                    {pageNews[0].content ? truncateText(pageNews[0].content.substring(1), 200) : ''}
                  </div>
                </div>
              </div>
            )}

            {/* Right Sidebar */}
            <div className="lg:col-span-3 flex flex-col h-full">
              <div className="bg-black/5 text-black px-3 py-1.5 font-bold uppercase text-[10px] tracking-widest text-center border-b-[1px] border-black">
                Global Perspective
              </div>
              <div className="flex flex-col p-5 gap-6">
                {pageNews.slice(3, 5).map((item: any, idx: number) => (
                  <div key={idx} className="pb-6 border-b-[1px] border-black/20 last:border-b-0 last:pb-0">
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 hover:underline block group">
                      <h4 className="text-[17px] font-serif font-bold leading-[1.2] mb-3 tracking-tight group-hover:text-blue-800 transition-colors">{item.title}</h4>
                    </a>
                     {item.image && idx === 0 && (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="block w-full h-32 mb-4 grayscale hover:grayscale-0 transition-all duration-500 border-[1px] border-black/20 p-1 bg-white">
                          <NewsImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </a>
                      )}
                    <p className="text-[13px] font-serif leading-[1.6] text-black/80 text-justify">
                      {truncateText(item.description, 80)}
                    </p>
                  </div>
                ))}
                
                {/* Decorative ad or quote block */}
                {pageIndex % 2 === 0 && (
                  <div className="mt-4 p-5 border-[1px] border-black/20 text-center relative overflow-hidden group hover:bg-black/5 transition-colors bg-black/5">
                    <div className="text-[10px] font-bold tracking-widest uppercase mb-3 text-black/50">Quote of the day</div>
                    <div className="font-serif italic text-[15px] leading-snug">"Information is the oxygen of the modern age."</div>
                  </div>
                )}
              </div>
            </div>
            
          </div>

          {/* More Stories grid */}
          {pageNews.length > 5 && (
            <div className="mt-6 border-t-[3px] border-b-[3px] border-black">
              <div className="bg-black/5 text-black px-4 py-2 font-bold uppercase text-[12px] tracking-widest border-b-[1px] border-black">
                News Digest
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black/30 border-b-[1px] border-black/30">
                {pageNews.slice(5).map((item: any, idx: number) => (
                  <div key={idx} ref={(pageIndex === totalPages - 1 && pageNews.length === 5 + idx + 1) ? lastNewsElementRef : null} className="p-5 flex flex-col hover:bg-black/5 transition-colors border-b-[1px] md:border-b-0 border-black/20">
                    <div className="text-[10px] uppercase font-black text-[#cc3333] mb-2">{item.source?.name}</div>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-800 hover:underline block group mb-3">
                      <h4 className="text-[17px] font-serif font-bold leading-[1.2] tracking-tight group-hover:text-blue-800 transition-colors">{item.title}</h4>
                    </a>
                    {item.image && idx % 3 === 0 && ( /* Scatter some images */
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block w-full h-32 mb-4 grayscale border-[1px] border-black/20 hover:grayscale-0 transition-all duration-500 p-1 bg-white">
                        <NewsImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </a>
                    )}
                    <p className="text-[13px] font-serif leading-[1.6] text-black/80 text-justify mt-auto">
                      {truncateText(item.description, 100)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isLoadingMore && pageIndex === totalPages - 1 && (
             <div className="flex justify-center py-8 print:hidden">
               <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
             </div>
          )}
          
          {!isLoadingMore && !hasMore && pageIndex === totalPages - 1 && pageNews.length > 0 && (
            <div className="text-center font-serif text-black/50 font-bold tracking-[0.3em] uppercase text-xs print:hidden border-t border-black/30 pt-12 mt-12 pb-4">
              ✤ End of Edition ✤
            </div>
          )}
        </div>
        ))}
      </div>
    </div>
  );
}
