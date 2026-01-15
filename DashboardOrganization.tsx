
import React, { useState } from 'react';
import { Header } from './components/Header';
import { PostCard } from './components/PostCard';
import { SkillAlignmentMeter } from './components/SkillAlignmentMeter';
import { MOCK_ORG, MOCK_POSTS, CANDIDATE_MATCHES } from './mockData';
import { 
  Plus, Calendar, Users, MapPin, Globe, Mail, Phone, ExternalLink, Edit2, 
  ChevronRight, Sparkles, Filter, Clock, CheckCircle2, XCircle, MessageSquare
} from 'lucide-react';
import { PostType } from './types';

export default function DashboardOrganization({ onSwitchRole }: { onSwitchRole: () => void }) {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="min-h-screen bg-slate-50">
      <Header user={{ ...MOCK_ORG, type: 'ORGANIZATION', avatar: MOCK_ORG.logo }} onSwitchRole={onSwitchRole} />

      {/* Quick Action Strip */}
      <div className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between">
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-sm">
              <Plus className="w-4 h-4" />
              <span>Create Post</span>
            </button>
            <button className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-2 rounded-lg font-semibold hover:bg-slate-800 transition-all shadow-sm">
              <Calendar className="w-4 h-4" />
              <span>Post Opportunity</span>
            </button>
          </div>
          <button className="flex items-center space-x-2 text-slate-600 font-semibold hover:bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 transition-all">
            <Users className="w-4 h-4" />
            <span>View Talent Pool</span>
          </button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Profile & Stats */}
        <div className="lg:col-span-3 space-y-6">
          {/* Org Profile Card */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
            <div className="px-5 pb-5 -mt-10">
              <img src={MOCK_ORG.logo} alt="" className="w-20 h-20 rounded-xl border-4 border-white shadow-md mb-4 object-cover" />
              <div className="flex items-center space-x-2 mb-1">
                <h2 className="text-xl font-bold text-slate-900">{MOCK_ORG.name}</h2>
                <CheckCircle2 className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-sm text-slate-600 mb-4">{MOCK_ORG.mission}</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Remote / Onsite / Hybrid</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Globe className="w-4 h-4 mr-2" />
                  <a href="#" className="text-blue-600 hover:underline">{MOCK_ORG.website}</a>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>{MOCK_ORG.contact.email}</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Industries</h3>
                <div className="flex flex-wrap gap-2">
                  {MOCK_ORG.tags.map(t => <span key={t} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">{t}</span>)}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50">
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button className="flex items-center justify-center px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50">
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* Network Card */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Your Network</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <div className="text-lg font-bold text-slate-900">1,250</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wide">Followers</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <div className="text-lg font-bold text-slate-900">84</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wide">Following</div>
              </div>
            </div>
            <div className="space-y-2">
              <button className="w-full py-2 bg-blue-50 text-blue-600 text-sm font-semibold rounded-lg hover:bg-blue-100 transition-colors">Find Students</button>
              <button className="w-full py-2 border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors">Find Organizations</button>
            </div>
          </section>
        </div>

        {/* CENTER COLUMN: Community Feed */}
        <div className="lg:col-span-6 space-y-6">
          {/* Create Post Composer */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <div className="flex space-x-3 mb-4">
              <img src={MOCK_ORG.logo} alt="" className="w-10 h-10 rounded-lg" />
              <button className="flex-1 bg-slate-100 hover:bg-slate-200 rounded-full text-left px-5 py-2 text-slate-500 text-sm transition-colors">
                Share what's happening at {MOCK_ORG.name}...
              </button>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="flex space-x-2">
                {['Update', 'Talent Call', 'Event'].map(type => (
                  <button key={type} className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 border border-slate-100 transition-colors">
                    {type}
                  </button>
                ))}
              </div>
              <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-sm">Post</button>
            </div>
          </section>

          {/* Feed Content */}
          <div className="space-y-4">
            {MOCK_POSTS.map(post => (
              <PostCard key={post.id} post={post} currentUserId={MOCK_ORG.id} />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Pipeline & Matching */}
        <div className="lg:col-span-3 space-y-6">
          {/* Advanced Matching Panel */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900">Advanced Match Results</h3>
              <div className="p-1.5 bg-blue-50 rounded-lg">
                <Sparkles className="w-4 h-4 text-blue-600" />
              </div>
            </div>
            
            <div className="space-y-6">
              {CANDIDATE_MATCHES.map((match) => (
                <div key={match.studentId} className="group border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-start space-x-3 mb-4">
                    <img src={match.studentAvatar} alt="" className="w-12 h-12 rounded-full ring-2 ring-white shadow-sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 truncate">{match.studentName}</span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded ${match.timelineFit === 'Fits' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {match.timelineFit}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">{match.institution} • 4th Year</p>
                    </div>
                  </div>

                  {/* Skill Alignment Mini View */}
                  <SkillAlignmentMeter alignment={match.alignment} score={match.matchScore} compact />
                  
                  <div className="mt-4 flex space-x-2">
                    <button className="flex-1 text-xs font-bold py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all">Invite</button>
                    <button className="px-3 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-2.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-100 transition-all">
              View Extended Talent Pipeline
            </button>
          </section>

          {/* Hiring Calendar Mini */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
             <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Hiring Calendar</h3>
              <Plus className="w-4 h-4 text-slate-400 cursor-pointer" />
            </div>
            <div className="space-y-4">
              <div className="relative pl-4 border-l-2 border-blue-500">
                <div className="text-[10px] font-bold text-blue-600 uppercase">Jun - Aug</div>
                <div className="text-sm font-bold text-slate-800">Summer Engineering Cycle</div>
              </div>
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}
