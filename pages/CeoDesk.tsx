import React from 'react';
import { CEO_DATA } from '../constants';
import { Quote } from 'lucide-react';

export const CeoDesk = () => {
  return (
    <div className="bg-white pb-12">
      <div className="bg-gk-black text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/3">
              <div className="relative">
                <div className="absolute inset-0 bg-gk-red transform translate-x-4 translate-y-4"></div>
                <img src={CEO_DATA.imageUrl} alt={CEO_DATA.name} className="relative z-10 w-full shadow-2xl grayscale hover:grayscale-0 transition duration-500" />
              </div>
           </div>
           <div className="md:w-2/3">
             <h1 className="text-4xl md:text-6xl font-serif font-black mb-2">CEO Desk</h1>
             <h2 className="text-2xl text-gk-red font-bold mb-6">{CEO_DATA.name}</h2>
             <div className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
               "{CEO_DATA.message}"
             </div>
           </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-900 to-transparent opacity-50"></div>
      </div>

      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
           <h3 className="text-2xl font-bold mb-6 uppercase border-l-4 border-gk-red pl-4">Vision & Journey</h3>
           <p className="text-gray-600 mb-6 leading-relaxed text-lg">
             {CEO_DATA.bio} {CEO_DATA.name} started GK News with a single laptop and a burning desire to bring transparency to the media landscape. Under his leadership, the organization has grown into a multi-platform digital powerhouse.
           </p>
           <p className="text-gray-600 mb-6 leading-relaxed text-lg">
             He believes that "News is not just information; it is the currency of democracy." This philosophy drives every story we publish.
           </p>
           
           <div className="bg-gray-50 p-8 border border-gray-200 rounded-lg mt-8">
             <Quote className="text-gk-red mb-4" size={32} />
             <p className="font-serif italic text-xl text-gray-800">
               "We don't just report history; we help shape the future by empowering our citizens with the truth."
             </p>
           </div>
        </div>

        <div>
           <h3 className="text-2xl font-bold mb-6 uppercase border-l-4 border-gk-red pl-4">Achievements</h3>
           <ul className="space-y-4">
             {CEO_DATA.achievements.map((achievement, index) => (
               <li key={index} className="flex items-center gap-3 bg-white p-4 shadow-sm border border-gray-100">
                 <span className="w-8 h-8 rounded-full bg-gk-black text-white flex items-center justify-center font-bold text-sm">{index + 1}</span>
                 <span className="font-semibold text-gray-800">{achievement}</span>
               </li>
             ))}
           </ul>
        </div>
      </div>
    </div>
  );
};
