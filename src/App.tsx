/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  GraduationCap, 
  MapPin, 
  IndianRupee, 
  Star, 
  ChevronRight, 
  Sparkles, 
  Loader2,
  Filter,
  ArrowRight,
  X,
  ExternalLink,
  Award,
  BookOpen,
  Building2
} from 'lucide-react';
import { College, UserPreferences } from './types';

export default function App() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    rank: 5000,
    budget: 300000,
    location: 'Telangana',
    category: 'All'
  });
  const [recommendations, setRecommendations] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);

  const categories = ['All', 'Engineering', 'Medical', 'Law', 'Dental', 'Pharmacy'];

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences)
      });
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [preferences.category]); // Refetch when category changes

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20 selection:bg-indigo-100">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-200/20 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-pink-200/20 blur-[100px] rounded-full" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] bg-blue-200/10 blur-[150px] rounded-full" />
      </div>

      {/* Hero Section */}
      <header className="relative pt-16 pb-12 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-3 vibrant-gradient rounded-2xl text-white shadow-lg shadow-indigo-200">
              <GraduationCap size={28} />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">EduPath <span className="text-indigo-600">AI</span></h1>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tight"
          >
            Unlock Your Future in <br />
            <span className="gradient-text">Telangana & Beyond.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-2xl text-xl leading-relaxed"
          >
            The smartest way for Indian students to navigate college admissions. 
            Real-time data, AI-driven insights, and personalized matches.
          </motion.p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-4 space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 sticky top-8 border-indigo-50/50"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3 text-slate-900 font-bold text-lg">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Filter size={20} />
                </div>
                <h3>Preferences</h3>
              </div>
              <button 
                onClick={() => setPreferences({ rank: 5000, budget: 300000, location: 'Telangana', category: 'All' })}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors uppercase tracking-widest"
              >
                Reset
              </button>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-indigo-600 transition-colors">College Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setPreferences({...preferences, category: cat})}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        preferences.category === cat 
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="group">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-indigo-600 transition-colors">Entrance Rank</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                  <input 
                    type="number"
                    value={preferences.rank}
                    onChange={(e) => setPreferences({...preferences, rank: parseInt(e.target.value) || 0})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all outline-none font-medium"
                    placeholder="e.g. 5000"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-pink-600 transition-colors">Annual Budget (₹)</label>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-pink-500 transition-colors" size={18} />
                  <input 
                    type="number"
                    value={preferences.budget}
                    onChange={(e) => setPreferences({...preferences, budget: parseInt(e.target.value) || 0})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 focus:bg-white transition-all outline-none font-medium"
                    placeholder="e.g. 300000"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-amber-600 transition-colors">Preferred Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input 
                    type="text"
                    value={preferences.location}
                    onChange={(e) => setPreferences({...preferences, location: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 focus:bg-white transition-all outline-none font-medium"
                    placeholder="e.g. Telangana, Delhi"
                  />
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={fetchRecommendations}
                disabled={loading}
                className="w-full vibrant-gradient text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-200 disabled:opacity-50 mt-4"
              >
                {loading ? <Loader2 className="animate-spin" size={22} /> : <Sparkles size={22} />}
                Find Best Matches
              </motion.button>
            </div>
          </motion.div>
        </aside>

        {/* Results Area */}
        <section className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black text-slate-900">Top Recommendations</h3>
              <p className="text-slate-500 font-medium">Handpicked for your profile</p>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">{recommendations.length} Results</span>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {recommendations.map((college, index) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedCollege(college)}
                className="glass-card p-8 hover:shadow-xl hover:shadow-indigo-500/5 transition-all group cursor-pointer border-transparent hover:border-indigo-100 relative overflow-hidden"
              >
                {/* Score Badge */}
                <div className="absolute top-0 right-0 p-6">
                  <div className="flex flex-col items-end">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Match</div>
                    <div className="text-3xl font-black text-indigo-600 leading-none">{college.score}%</div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                        college.type === 'Public' 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                          : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>
                        {college.type}
                      </span>
                      <span className="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-slate-100 text-slate-600 border border-slate-200">
                        {college.category}
                      </span>
                      {college.location.includes('Telangana') && (
                        <span className="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100">
                          Local Choice
                        </span>
                      )}
                    </div>
                    
                    <h4 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors mb-2 leading-tight">{college.name}</h4>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-2 font-medium">{college.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-500 mb-6">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-indigo-50 transition-colors">
                          <MapPin size={16} className="text-slate-400 group-hover:text-indigo-500" />
                        </div>
                        {college.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-amber-50 transition-colors">
                          <Star size={16} className="text-slate-400 group-hover:text-amber-500" />
                        </div>
                        {college.rating} Rating
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {college.courses.map(course => (
                        <span key={course} className="text-[11px] font-bold bg-slate-50 text-slate-500 border border-slate-100 px-4 py-1.5 rounded-xl group-hover:bg-white group-hover:border-indigo-100 group-hover:text-indigo-600 transition-all">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-end gap-4 md:min-w-[180px]">
                    <div className="text-left md:text-right">
                      <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Annual Fees</div>
                      <div className="text-xl font-black text-slate-900">₹{college.annual_fees.toLocaleString()}</div>
                    </div>
                    <motion.button 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-sm font-black text-indigo-600 uppercase tracking-widest group-hover:gap-3 transition-all"
                    >
                      Details <ChevronRight size={18} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {recommendations.length === 0 && !loading && (
            <div className="text-center py-24 glass-card border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap size={40} className="text-slate-300" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">No matches found</h3>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">Try broadening your rank or budget to see more options in Telangana.</p>
            </div>
          )}
        </section>
      </main>

      {/* College Detail Modal */}
      <AnimatePresence>
        {selectedCollege && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCollege(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="vibrant-gradient p-10 text-white relative">
                <button 
                  onClick={() => setSelectedCollege(null)}
                  className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-black px-3 py-1 bg-white/20 rounded-full uppercase tracking-widest">
                    {selectedCollege.type} Institution
                  </span>
                  <div className="flex items-center gap-1 text-amber-300">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold">{selectedCollege.rating}</span>
                  </div>
                </div>
                <h3 className="text-4xl font-black mb-2 leading-tight">{selectedCollege.name}</h3>
                <p className="text-indigo-100/80 text-sm mb-4 font-medium max-w-xl">{selectedCollege.description}</p>
                <div className="flex items-center gap-2 text-indigo-100 font-medium">
                  <MapPin size={18} />
                  {selectedCollege.location}
                </div>
              </div>

              <div className="p-10 space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-3 text-indigo-600">
                      <IndianRupee size={20} />
                      <span className="text-xs font-black uppercase tracking-widest">Annual Fees</span>
                    </div>
                    <div className="text-2xl font-black text-slate-900">₹{selectedCollege.annual_fees.toLocaleString()}</div>
                    <div className="text-xs text-slate-400 font-bold mt-1">Excluding hostel & mess</div>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-3 text-pink-600">
                      <Award size={20} />
                      <span className="text-xs font-black uppercase tracking-widest">Target Cutoff</span>
                    </div>
                    <div className="text-2xl font-black text-slate-900">{selectedCollege.cutoff_rank}</div>
                    <div className="text-xs text-slate-400 font-bold mt-1">Previous year closing rank</div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4 text-slate-900">
                    <BookOpen size={20} className="text-indigo-600" />
                    <h4 className="font-black uppercase tracking-widest text-sm">Available Courses</h4>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {selectedCollege.courses.map(course => (
                      <div key={course} className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 text-sm shadow-sm">
                        <Building2 size={14} className="text-slate-400" />
                        {course}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 vibrant-gradient text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-200 flex items-center justify-center gap-2">
                    Apply Now <ArrowRight size={20} />
                  </button>
                  <button className="px-6 py-4 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 mt-20 pb-10">
        <div className="h-px bg-slate-200 w-full mb-10" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
          <p>© 2026 EduPath AI • Built for Telangana Students</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
