import React from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { ARTICLES, CEO_DATA } from '../constants';
import { ChevronRight, PlayCircle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  const featuredArticle = ARTICLES[0];
  const secondaryArticles = ARTICLES.slice(1, 4);
  const sideArticles = ARTICLES.slice(4, 6);

  return (
    <div className="animate-fade-in pb-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Featured Area */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ArticleCard article={featuredArticle} featured={true} />
            {secondaryArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* Sidebar / Trending */}
          <div className="lg:col-span-1 space-y-6">
             <div className="bg-white p-4 shadow-sm border-t-4 border-gk-black">
               <h3 className="font-bold text-lg uppercase tracking-wide mb-4 flex items-center gap-2">
                 <TrendingUp size={20} className="text-gk-red" /> Trending
               </h3>
               <ul className="space-y-4">
                 {[1, 2, 3, 4, 5].map(i => (
                   <li key={i} className="group cursor-pointer">
                     <span className="text-gk-red font-bold text-lg mr-2">0{i}</span>
                     <span className="text-sm font-semibold group-hover:text-gk-red transition text-gray-800">
                       Massive shifts in global stock markets as new trade deal signed.
                     </span>
                   </li>
                 ))}
               </ul>
             </div>

             {/* CEO Corner Mini */}
             <div className="bg-gk-dark text-white p-6 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-20 h-20 bg-gk-red rounded-bl-full opacity-20 group-hover:opacity-40 transition"></div>
               <h3 className="font-bold text-lg uppercase tracking-wide mb-2 text-gk-red">CEO Desk</h3>
               <div className="flex items-center gap-4 mb-3">
                 <img src={CEO_DATA.imageUrl} alt={CEO_DATA.name} className="w-12 h-12 rounded-full border-2 border-white object-cover" />
                 <div>
                    <p className="font-bold">{CEO_DATA.name}</p>
                    <p className="text-xs text-gray-400">{CEO_DATA.role}</p>
                 </div>
               </div>
               <p className="text-xs text-gray-300 italic mb-4">"{CEO_DATA.message.substring(0, 60)}..."</p>
               <Link to="/ceo-desk" className="text-xs font-bold uppercase flex items-center gap-1 hover:text-gk-red transition">Read Message <ChevronRight size={14} /></Link>
             </div>

             {/* Video News Widget */}
             <div className="bg-black text-white p-1 relative h-48 flex items-center justify-center group cursor-pointer">
                <img src="https://picsum.photos/id/16/400/300" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition" />
                <div className="relative z-10 text-center">
                   <PlayCircle size={48} className="mx-auto mb-2 text-gk-red group-hover:scale-110 transition" />
                   <span className="font-bold uppercase tracking-widest text-sm">Watch Now</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Public Voice Section */}
      <section className="bg-gray-100 py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
           <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-serif font-black text-gk-black">Public Voice</h2>
                <p className="text-gray-500 mt-2">Stories reported by the citizens, for the citizens.</p>
              </div>
              <Link to="/public-voice" className="hidden md:flex items-center font-bold text-gk-red hover:underline">View All <ChevronRight size={16} /></Link>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sideArticles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
              {/* CTA Card */}
              <div className="bg-gk-red text-white p-8 flex flex-col justify-center items-center text-center rounded-sm">
                <h3 className="text-2xl font-bold mb-4">Have a Story?</h3>
                <p className="mb-6 opacity-90">Raise your voice against injustice or highlight an issue in your locality.</p>
                <Link to="/submit-issue" className="bg-white text-gk-red px-6 py-3 font-bold uppercase tracking-wider hover:bg-black hover:text-white transition">Submit Issue</Link>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};
