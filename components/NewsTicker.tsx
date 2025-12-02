import React from 'react';
import { BREAKING_NEWS } from '../constants';

export const NewsTicker = () => {
  return (
    <div className="bg-gk-red text-white text-sm font-bold py-2 relative z-30 overflow-hidden flex items-center shadow-md">
      <div className="bg-gk-black px-4 py-2 absolute left-0 top-0 bottom-0 z-10 flex items-center uppercase tracking-wider text-xs md:text-sm">
        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></span>
        Breaking News
      </div>
      <div className="ticker-wrap w-full ml-32 md:ml-40">
        <div className="inline-block whitespace-nowrap animate-marquee">
          {BREAKING_NEWS.map((news, idx) => (
            <span key={idx} className="mx-8">
              {news} <span className="text-black/30 mx-2">|</span>
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {BREAKING_NEWS.map((news, idx) => (
            <span key={`dup-${idx}`} className="mx-8">
              {news} <span className="text-black/30 mx-2">|</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
