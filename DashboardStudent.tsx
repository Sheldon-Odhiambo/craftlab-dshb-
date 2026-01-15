
import React, { useState } from 'react';
import { Header } from './components/Header';
import { PostCard } from './components/PostCard';
import { SkillAlignmentMeter } from './components/SkillAlignmentMeter';
import { MOCK_STUDENT, MOCK_POSTS, CANDIDATE_MATCHES } from './mockData';
import { 
  Plus, Calendar, Users, MapPin, Search, Sparkles, Filter, Clock, 
  CheckCircle2, BookOpen, Download, UserCheck, ChevronRight, Layout,
  Briefcase, Activity, Target, FlaskConical
} from 'lucide-react';
import { WorkMode } from './types';

export default function DashboardStudent({ onSwitchRole }: { onSwitchRole: () => void }) {
  const [activeTab, setActiveTab] = useState('Recommended');

  // Simulated: Alex seeing his match with Kijana Amazing Tech Solutions
  const mainMatch = CANDIDATE_MATCHES[0];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header user={{ ...MOCK_STUDENT, type: 'STUDENT' }} onSwitchRole={onSwitchRole} />

      {/* Quick Action Strip */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between">
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-2 rounded-lg font-semibold hover:bg-slate-800 transition-all shadow-sm">
              <Plus className="w-4 h-4" />
              <span>Share Project</span>
            </button>
            <button className="flex items-center space-x-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-all shadow-sm">
              <BookOpen className="w-4 h-4" />
              <span>Sync Skills</span>
            </button>
          </div>
          <button className="flex items-center space-x-2 text-blue-600 font-semibold hover:bg-blue-50 px-4 py-2 rounded-lg transition-all">
            <Activity className="w-4 h-4" />
            <span>Recalculate Alignment</span>
          </button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Profile & Availability */}
        <div className="lg:col-span-3 space-y-6">
          {/* Student Profile Card */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="h-24 bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
              <div className="flex justify-end">
                <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full border border-white/30">
                  {MOCK_STUDENT.completeness}% Ready
                </span>
              </div>
            </div>
            <div className="px-5 pb-5 -mt-12">
              <img src={MOCK_STUDENT.avatar} alt="" className="w-24 h-24 rounded-full border-4 border-white shadow-lg mb-4 object-cover" />
              <h2 className="text-xl font-bold text-slate-900">{MOCK_STUDENT.name}</h2>
              <p className="text-sm font-medium text-slate-500 mb-3">{MOCK_STUDENT.headline}</p>
              
              <div className="mb-6">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">My Skill Stack</h3>
                <div className="flex flex-wrap gap-1.5">
                  {MOCK_STUDENT.skills.map(s => <span key={s} className="px-2 py-1 bg-slate-900 text-white rounded text-[10px] font-bold uppercase">{s}</span>)}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <button className="flex items-center justify-center space-x-2 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-50 transition-all">
                  <Download className="w-3.5 h-3.5" />
                  <span>Portfolio Link</span>
                </button>
              </div>
            </div>
          </section>

          {/* Network Graph */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Network Graph</h3>
            <div className="flex space-x-6 mb-6">
              <div>
                <div className="text-lg font-bold text-slate-900">{MOCK_STUDENT.followers}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Followers</div>
              </div>
              <div>
                <div className="text-lg font-bold text-slate-900">{MOCK_STUDENT.following}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Following</div>
              </div>
            </div>
            <button className="w-full py-2 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-100">Find Collaborators</button>
          </section>
        </div>

        {/* CENTER COLUMN: Showcase & Community */}
        <div className="lg:col-span-6 space-y-6">
          {/* Advanced Skill Analysis Widget (Student Centric) */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 bg-gradient-to-br from-white to-slate-50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Advanced Skill Alignment</h3>
                  <p className="text-xs text-slate-500">How you stack up against your top matched roles.</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Target Role</span>
                <p className="text-xs font-bold text-indigo-600 uppercase">Frontend Engineer</p>
              </div>
            </div>

            <SkillAlignmentMeter alignment={mainMatch.alignment} score={mainMatch.matchScore} />

            <div className="mt-6 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
              <div className="flex items-start space-x-3">
                <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-indigo-900">Career Tip: Closing the Gap</h4>
                  <p className="text-xs text-indigo-700 mt-1 leading-relaxed">
                    You're missing <span className="font-bold">TypeScript</span>, which is a hard requirement for 85% of your matches. 
                    Completing a certification could boost your average match score to <span className="font-bold">96%</span>.
                  </p>
                  <button className="mt-3 text-[10px] font-bold text-indigo-600 uppercase tracking-wider hover:underline flex items-center">
                    Find Learning Resources <ChevronRight className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Community Feed */}
          <div className="space-y-4">
            <div className="flex items-center space-x-6 border-b border-slate-200 w-full mb-2">
              <button className="pb-3 text-sm font-bold border-b-2 border-slate-900">Feed</button>
              <button className="pb-3 text-sm font-bold text-slate-400 border-b-2 border-transparent">Showcase</button>
            </div>
            {MOCK_POSTS.map(post => (
              <PostCard key={post.id} post={post} currentUserId={MOCK_STUDENT.id} />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Matching & Timeline Fit */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Opportunities Mini */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Dream Roles</h3>
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-200 transition-all group">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                     <div className="w-8 h-8 bg-white rounded border border-slate-200 flex items-center justify-center">
                       <FlaskConical className="w-4 h-4 text-slate-400" />
                     </div>
                     <div>
                       <h4 className="text-xs font-bold text-slate-900 truncate">Kijana Amazing Tech</h4>
                       <p className="text-[10px] text-slate-400 font-medium">Internship</p>
                     </div>
                  </div>
                  <div className="text-xs font-bold text-green-600">92%</div>
                </div>
                <button className="w-full mt-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all">Details</button>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-200 transition-all group">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                     <div className="w-8 h-8 bg-white rounded border border-slate-200 flex items-center justify-center">
                       <FlaskConical className="w-4 h-4 text-slate-400" />
                     </div>
                     <div>
                       <h4 className="text-xs font-bold text-slate-900 truncate">Software Lab</h4>
                       <p className="text-[10px] text-slate-400 font-medium">Internship</p>
                     </div>
                  </div>
                  <div className="text-xs font-bold text-green-600">88%</div>
                </div>
                <button className="w-full mt-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all">Details</button>
              </div>
            </div>
          </section>

          {/* Availability Overview */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Availability</h3>
            <div className="mb-4">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1.5 uppercase">
                <span>Jun 1</span>
                <span>Aug 31</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 w-3/4 rounded-full"></div>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">
              "You have 4 opportunities matching this window perfectly."
            </p>
          </section>

          {/* Timeline Fit Overview */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Timeline Fit</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  <span>Your Availability</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full">
                  <div className="h-full bg-blue-600 w-[70%] rounded-full"></div>
                </div>
              </div>
              <div className="opacity-50">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1 uppercase">
                  <span>Kijana Amazing Opportunity</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full">
                  <div className="h-full bg-slate-400 w-[60%] ml-[5%] rounded-full"></div>
                </div>
              </div>
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}
