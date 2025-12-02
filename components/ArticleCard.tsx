import React from 'react';
import { Article } from '../types';
import { MessageSquare, Heart, Share2 } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false }) => {
  return (
    <div className={`group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border-b-2 border-transparent hover:border-gk-red flex flex-col ${featured ? 'md:col-span-2 md:row-span-2' : ''}`}>
      <div className={`relative overflow-hidden ${featured ? 'h-64 md:h-96' : 'h-48'}`}>
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute top-0 left-0 bg-gk-red text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
          {article.category}
        </div>
        {article.isBreaking && (
          <div className="absolute top-0 right-0 bg-gk-black text-white text-xs font-bold px-3 py-1 animate-pulse uppercase tracking-wider">
            Breaking
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center text-xs text-gray-500 mb-2 gap-2">
          <span className="font-bold text-gk-red">{article.author}</span>
          <span>•</span>
          <span>{article.timestamp}</span>
        </div>
        
        <h3 className={`font-serif font-bold leading-tight mb-2 group-hover:text-gk-red transition-colors ${featured ? 'text-2xl md:text-4xl' : 'text-lg'}`}>
          {article.title}
        </h3>
        
        <p className={`text-gray-600 mb-4 line-clamp-3 ${featured ? 'text-base md:text-lg' : 'text-sm'}`}>
          {article.excerpt}
        </p>
        
        <div className="mt-auto flex justify-between items-center border-t border-gray-100 pt-4 text-gray-500 text-xs md:text-sm">
          <div className="flex gap-4">
             <button className="flex items-center gap-1 hover:text-gk-red transition"><Heart size={16} /> {article.likes}</button>
             <button className="flex items-center gap-1 hover:text-gk-black transition"><MessageSquare size={16} /> {article.comments}</button>
          </div>
          <button className="hover:text-gk-blue transition"><Share2 size={16} /></button>
        </div>
      </div>
    </div>
  );
};
