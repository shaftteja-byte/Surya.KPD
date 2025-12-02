import React, { useState } from 'react';
import { Upload, Send, AlertCircle } from 'lucide-react';

export const SubmitIssue = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000); // Reset after 5s
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-black text-gk-black mb-4">Public Voice Portal</h1>
          <p className="text-xl text-gray-600">Be a citizen journalist. Report issues that matter to your community.</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col md:flex-row">
          <div className="bg-gk-black text-white p-8 md:w-1/3 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Why Report?</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex gap-3"><AlertCircle className="text-gk-red shrink-0" />Highlight Infrastructure Failures</li>
                <li className="flex gap-3"><AlertCircle className="text-gk-red shrink-0" />Expose Corruption</li>
                <li className="flex gap-3"><AlertCircle className="text-gk-red shrink-0" />Demand Civic Amenities</li>
                <li className="flex gap-3"><AlertCircle className="text-gk-red shrink-0" />Share Local Success Stories</li>
              </ul>
            </div>
            <div className="mt-8">
              <p className="text-xs text-gray-500">Your identity will be protected if requested.</p>
            </div>
          </div>

          <div className="p-8 md:w-2/3">
            {submitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                 <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                   <Send size={32} />
                 </div>
                 <h3 className="text-2xl font-bold text-green-700 mb-2">Report Submitted!</h3>
                 <p className="text-gray-600">Thank you for being a responsible citizen. Our editorial team will verify your report shortly.</p>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                    <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-gk-red focus:border-transparent outline-none" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Contact Number</label>
                    <input type="tel" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-gk-red focus:border-transparent outline-none" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location of Incident</label>
                  <input type="text" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-gk-red focus:border-transparent outline-none" placeholder="City, Area, Street" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-gk-red focus:border-transparent outline-none">
                    <option>Civic Issue (Roads, Water, etc.)</option>
                    <option>Crime / Safety</option>
                    <option>Corruption</option>
                    <option>Environment</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                  <textarea rows={4} required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-gk-red focus:border-transparent outline-none" placeholder="Describe the issue in detail..."></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Evidence (Images/Video)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition cursor-pointer">
                    <Upload className="mx-auto text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500">Click to upload or drag and drop</span>
                    <input type="file" className="hidden" />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="anon" className="w-4 h-4 text-gk-red focus:ring-gk-red border-gray-300 rounded" />
                  <label htmlFor="anon" className="text-sm text-gray-600">Keep my identity anonymous</label>
                </div>

                <button type="submit" className="w-full bg-gk-red text-white font-bold py-3 rounded hover:bg-red-700 transition shadow-lg transform hover:-translate-y-1">
                  Submit Report
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
