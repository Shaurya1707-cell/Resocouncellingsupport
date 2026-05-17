import { useState } from 'react';
import { 
  Users, Calendar, MessageSquare, CheckCircle, Clock, BookOpen, 
  ExternalLink, Send, Plus, Trash2, CheckCircle2, ChevronRight 
} from 'lucide-react';

export default function MentorView() {
  const [activeTab, setActiveTab] = useState('students'); // 'students' | 'scheduler' | 'doubts'

  // ================= STATE 1: ASSIGNED STUDENTS & CHOICE LISTS =================
  const [assignedStudents, setAssignedStudents] = useState([
    { 
      id: 1, 
      name: 'Aditya Patel', 
      JEE: '74,520 CRL', 
      boards: '88.5%', 
      status: 'Reviewing Choices', 
      prefBranch: 'CSE',
      choices: ['CSE (Computer Science)', 'IT (Information Tech)', 'ECE (Electronics)'] 
    },
    { 
      id: 2, 
      name: 'Ananya Verma', 
      JEE: '95,120 CRL', 
      boards: '91.2%', 
      status: 'Document Pending', 
      prefBranch: 'IT',
      choices: ['IT (Information Tech)', 'ECE (Electronics)', 'EE (Electrical)'] 
    },
    { 
      id: 3, 
      name: 'Shivam Mishra', 
      JEE: '1,12,040 CRL', 
      boards: '84.6%', 
      status: 'Approved & Locked', 
      prefBranch: 'ECE',
      choices: ['ECE (Electronics)', 'EE (Electrical)', 'ME (Mechanical)'] 
    },
  ]);

  const [selectedStudentForReview, setSelectedStudentForReview] = useState(null);
  const [mentorFeedback, setMentorFeedback] = useState('');

  // ================= STATE 2: CALL SCHEDULER =================
  const [scheduledCalls, setScheduledCalls] = useState([
    { id: 1, studentName: 'Aditya Patel', topic: 'Choice Lock Finalization', time: '6:00 PM (Today)', platform: 'Zoom Meet' },
    { id: 2, studentName: 'Shaurya Singh', topic: 'CSE vs IT Syllabus Query', time: '7:30 PM (Today)', platform: 'Google Meet' },
    { id: 3, studentName: 'Ananya Verma', topic: 'Hostel Accommodation Fee Check', time: '4:00 PM (Tomorrow)', platform: 'WhatsApp Call' },
  ]);

  const [newCallStudent, setNewCallStudent] = useState('');
  const [newCallTopic, setNewCallTopic] = useState('General Counselling Support');
  const [newCallTime, setNewCallTime] = useState('');
  const [newCallPlatform, setNewCallPlatform] = useState('Zoom Meet');

  // ================= STATE 3: STUDENT DOUBTS FORUM =================
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      studentName: 'Aspirant Rahul',
      query: 'What is the closing CRL rank for CSE in MMMUT under home state OBC quota?',
      category: 'Cutoff Enquiry',
      answers: ['Last year, Round 3 closed around 81,000 CRL for home state OBC. You have a very high chance!']
    },
    {
      id: 2,
      studentName: 'Aspirant Priyanshu',
      query: 'How is the hostel mess food and internet facility in Subhash Bhawan?',
      category: 'Campus Life',
      answers: []
    }
  ]);

  const [activeDoubtId, setActiveDoubtId] = useState(null);
  const [newAnswerText, setNewAnswerText] = useState('');

  // ================= MENTOR WORKSPACE STATS =================
  const mentorActions = [
    {
      id: 'students',
      title: 'Assigned Roster',
      desc: 'Verify JEE metrics, evaluate preference drafts, and lock choices.',
      badge: `${assignedStudents.length} Students`,
      icon: Users,
      colorClass: 'text-indigo-400 border-indigo-500/10 hover:border-indigo-500/25',
      activeClass: 'border-indigo-500 bg-indigo-950/20 text-white'
    },
    {
      id: 'scheduler',
      title: 'Guidance Calls',
      desc: 'Manage scheduled B.Tech counseling video calls and meetings.',
      badge: 'Next: 6:00 PM',
      icon: Calendar,
      colorClass: 'text-blue-400 border-blue-500/10 hover:border-blue-500/25',
      activeClass: 'border-blue-500 bg-blue-950/20 text-white'
    },
    {
      id: 'doubts',
      title: 'Doubt Center',
      desc: 'Resolve student queries regarding branches, quotas, and hostels.',
      badge: `${doubts.filter(d => d.answers.length === 0).length} Unsolved`,
      icon: MessageSquare,
      colorClass: 'text-amber-400 border-amber-500/10 hover:border-amber-500/25',
      activeClass: 'border-amber-500 bg-amber-950/20 text-white'
    }
  ];

  // Handler: Lock Student Choice-Filling List
  const handleLockChoices = (studentId) => {
    setAssignedStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        return { 
          ...student, 
          status: 'Approved & Locked',
          feedback: mentorFeedback || 'Draft approved. Everything is fully optimized!'
        };
      }
      return student;
    }));
    setSelectedStudentForReview(null);
    setMentorFeedback('');
  };

  // Handler: Add Call to Scheduler
  const handleScheduleCall = (e) => {
    e.preventDefault();
    if (!newCallStudent || !newCallTime) return;

    const newCall = {
      id: Date.now(),
      studentName: newCallStudent,
      topic: newCallTopic,
      time: newCallTime,
      platform: newCallPlatform
    };

    setScheduledCalls(prev => [...prev, newCall]);
    setNewCallStudent('');
    setNewCallTime('');
  };

  // Handler: Delete Call
  const handleDeleteCall = (callId) => {
    setScheduledCalls(prev => prev.filter(c => c.id !== callId));
  };

  // Handler: Submit Doubt Answer
  const handleSubmitAnswer = (e) => {
    e.preventDefault();
    if (!newAnswerText) return;

    setDoubts(prev => prev.map(doubt => {
      if (doubt.id === activeDoubtId) {
        return {
          ...doubt,
          answers: [...doubt.answers, newAnswerText]
        };
      }
      return doubt;
    }));

    setNewAnswerText('');
    setActiveDoubtId(null);
  };

  return (
    <div className="bg-neutral-900/60 border border-white/10 rounded-3xl p-8 md:p-12 text-left space-y-10 min-h-[600px] relative overflow-hidden transition-all duration-500">
      
      {/* Glow highlight */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-8 relative z-10">
        <div>
          <h4 className="text-3xl font-extrabold text-white tracking-tight">Senior Mentor Console</h4>
          <p className="text-gray-400 text-sm mt-1">
            Access secure counseling controls to verify rank details, lock branch priorities, and schedule 1:1 guidance calls.
          </p>
        </div>
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl px-4 py-2.5 self-start md:self-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest">MMMUT Senior active</span>
        </div>
      </div>

      {/* ================= STAGE 1: STATS TAB CONTROLLERS ================= */}
      <div className="grid md:grid-cols-3 gap-6 relative z-10">
        {mentorActions.map((action) => {
          const Icon = action.icon;
          const isSelected = activeTab === action.id;
          return (
            <button
              key={action.id}
              onClick={() => {
                setActiveTab(action.id);
                setSelectedStudentForReview(null);
                setActiveDoubtId(null);
              }}
              className={`flex flex-col text-left justify-between bg-black/40 border rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#111111]/80 hover:shadow-md cursor-pointer ${
                isSelected ? action.activeClass : action.colorClass
              }`}
            >
              <div className="w-full">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl bg-white/5 ${isSelected ? 'text-white' : ''}`}>
                    <Icon size={20} />
                  </div>
                  <span className={`text-[10px] font-extrabold tracking-wider px-2.5 py-1 rounded-md ${
                    isSelected ? 'bg-white text-black' : 'bg-white/5 text-gray-400'
                  }`}>
                    {action.badge}
                  </span>
                </div>
                <h5 className="text-lg font-bold text-white mb-1.5">{action.title}</h5>
                <p className="text-gray-400 text-xs leading-relaxed">{action.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ================= STAGE 2: ACTIVE TAB SUB-CONSOLES ================= */}
      <div className="bg-black/40 border border-white/5 rounded-3xl p-6 md:p-8 relative z-10 min-h-[300px]">
        
        {/* ================= TAB 1: STUDENTS ROSTER CONSOLE ================= */}
        {activeTab === 'students' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h5 className="text-xl font-bold text-white flex items-center gap-2">
                <Users size={20} className="text-indigo-400" />
                Assigned Student Roster
              </h5>
              <span className="text-xs text-gray-400">Total matched: {assignedStudents.length}</span>
            </div>

            {/* Student Table */}
            <div className="overflow-x-auto border border-white/5 rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-xs font-bold uppercase tracking-wider text-gray-400">
                    <th className="p-4 pl-6">Student Name</th>
                    <th className="p-4">JEE Main Rank</th>
                    <th className="p-4">Board %</th>
                    <th className="p-4">Counselling Status</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                  {assignedStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 pl-6 font-bold text-white">{student.name}</td>
                      <td className="p-4">{student.JEE}</td>
                      <td className="p-4">{student.boards}</td>
                      <td className="p-4">
                        <span className={`text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full ${
                          student.status === 'Approved & Locked' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                        }`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <button
                          onClick={() => {
                            setSelectedStudentForReview(student);
                            setMentorFeedback(student.feedback || '');
                          }}
                          className="px-4 py-2 bg-white/5 hover:bg-white hover:text-black border border-white/10 text-xs font-bold rounded-lg transition-all"
                        >
                          Evaluate Choices
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Inline Choice-Filling Review Panel */}
            {selectedStudentForReview && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mt-6 space-y-6 animate-scaleIn">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-md">Draft review</span>
                    <h6 className="text-lg font-bold text-white mt-1">Reviewing: {selectedStudentForReview.name}</h6>
                    <p className="text-xs text-gray-400">First preference option: {selectedStudentForReview.prefBranch}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedStudentForReview(null)}
                    className="p-1 rounded-lg hover:bg-white/5 text-gray-500 hover:text-white transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Preferences Checklist */}
                  <div className="space-y-3">
                    <h7 className="block text-xs font-bold uppercase tracking-wider text-gray-400">Submitted Branch Preferences</h7>
                    <div className="space-y-2">
                      {selectedStudentForReview.choices.map((choice, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-black/40 border border-white/5 rounded-xl p-3 text-xs text-white">
                          <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center font-bold text-[10px] text-gray-400">
                            {idx + 1}
                          </span>
                          {choice}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lock Choices Form */}
                  <div className="space-y-3">
                    <h7 className="block text-xs font-bold uppercase tracking-wider text-gray-400">Add Mentor Feedback</h7>
                    <textarea
                      value={mentorFeedback}
                      onChange={(e) => setMentorFeedback(e.target.value)}
                      placeholder="e.g. Choice lists are optimized! You stand an extremely strong chance in IT during round 1."
                      className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-indigo-500 focus:bg-black text-xs min-h-[100px] resize-none leading-relaxed"
                    />
                    <button
                      onClick={() => handleLockChoices(selectedStudentForReview.id)}
                      className="w-full py-3 bg-white hover:bg-indigo-500 hover:text-white text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center gap-1 shadow-md"
                    >
                      <CheckCircle size={14} />
                      Approve & Lock Choice Draft
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: CALL SCHEDULER CONSOLE ================= */}
        {activeTab === 'scheduler' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h5 className="text-xl font-bold text-white flex items-center gap-2">
                <Calendar size={20} className="text-blue-400" />
                Scheduled Guidance Calls
              </h5>
              <span className="text-xs text-gray-400">Today's load: {scheduledCalls.filter(c => c.time.includes('Today')).length} calls</span>
            </div>

            <div className="grid md:grid-cols-3 gap-6 items-start">
              
              {/* Call Lists */}
              <div className="md:col-span-2 space-y-4">
                <h6 className="text-xs font-bold uppercase tracking-wider text-gray-400">Timeline Meetings</h6>
                {scheduledCalls.length === 0 ? (
                  <div className="text-center py-10 bg-white/5 border border-white/5 rounded-2xl text-gray-500 text-sm">
                    No counseling video calls scheduled.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {scheduledCalls.map((call) => (
                      <div key={call.id} className="bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5">
                            <h6 className="font-bold text-white">{call.studentName}</h6>
                            <span className="text-[9px] font-extrabold uppercase bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-md">
                              {call.platform}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">{call.topic}</p>
                          <div className="flex items-center gap-1.5 text-[10px] text-gray-400 pt-1">
                            <Clock size={11} className="text-blue-400" />
                            {call.time}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => alert(`Launching Zoom/Meet meeting room for call with ${call.studentName}...`)}
                            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-1 shadow-md shadow-blue-500/10"
                          >
                            Join Meet
                            <ExternalLink size={11} />
                          </button>
                          <button
                            onClick={() => handleDeleteCall(call.id)}
                            className="p-2 border border-white/10 text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Call Scheduler Form */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <h6 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Plus size={14} className="text-blue-400" />
                  Quick Schedule Call
                </h6>
                
                <form onSubmit={handleScheduleCall} className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold uppercase text-gray-400">Student Name</label>
                    <input
                      type="text"
                      required
                      value={newCallStudent}
                      onChange={(e) => setNewCallStudent(e.target.value)}
                      placeholder="e.g. Shaurya Singh"
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500 text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold uppercase text-gray-400">Topic</label>
                    <input
                      type="text"
                      required
                      value={newCallTopic}
                      onChange={(e) => setNewCallTopic(e.target.value)}
                      placeholder="e.g. Branch Locked confirmation"
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase text-gray-400">Meeting time</label>
                      <input
                        type="text"
                        required
                        value={newCallTime}
                        onChange={(e) => setNewCallTime(e.target.value)}
                        placeholder="e.g. 8:00 PM"
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase text-gray-400">Platform</label>
                      <select
                        value={newCallPlatform}
                        onChange={(e) => setNewCallPlatform(e.target.value)}
                        className="w-full bg-neutral-900 border border-white/10 rounded-lg px-2 py-2 text-white outline-none focus:border-blue-500 text-xs appearance-none"
                      >
                        <option value="Zoom Meet" className="bg-neutral-900 text-white">Zoom Meet</option>
                        <option value="Google Meet" className="bg-neutral-900 text-white">Google Meet</option>
                        <option value="WhatsApp Call" className="bg-neutral-900 text-white">WhatsApp Call</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-white hover:bg-blue-500 hover:text-white text-black font-extrabold rounded-xl text-xs transition-all mt-2 active:scale-95"
                  >
                    Schedule video call
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

        {/* ================= TAB 3: DOUBT RESOLUTION CONSOLE ================= */}
        {activeTab === 'doubts' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h5 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare size={20} className="text-amber-400" />
                Student Doubt Resolution Center
              </h5>
              <span className="text-xs text-gray-400">Unresolved: {doubts.filter(d => d.answers.length === 0).length} queries</span>
            </div>

            <div className="space-y-4">
              {doubts.map((doubt) => (
                <div 
                  key={doubt.id}
                  className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-4 transition-all hover:border-white/10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">{doubt.studentName}</span>
                        <span className="text-[9px] font-extrabold uppercase bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-md">
                          {doubt.category}
                        </span>
                      </div>
                      <h6 className="font-bold text-white text-sm">{doubt.query}</h6>
                    </div>
                    
                    {doubt.answers.length === 0 ? (
                      <button
                        onClick={() => {
                          setActiveDoubtId(doubt.id);
                          setNewAnswerText('');
                        }}
                        className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1 shadow-md shadow-amber-500/10"
                      >
                        Respond
                        <ChevronRight size={13} />
                      </button>
                    ) : (
                      <span className="text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-md shrink-0 flex items-center gap-1">
                        <CheckCircle2 size={12} className="stroke-[3]" />
                        Resolved
                      </span>
                    )}
                  </div>

                  {/* Answers timeline */}
                  {doubt.answers.length > 0 && (
                    <div className="bg-black/30 border border-white/5 rounded-xl p-4 mt-2 text-xs space-y-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        Verified Senior Answer
                      </span>
                      {doubt.answers.map((ans, idx) => (
                        <p key={idx} className="text-gray-300 leading-relaxed font-medium">
                          💡 {ans}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* In-place response form */}
                  {activeDoubtId === doubt.id && (
                    <form onSubmit={handleSubmitAnswer} className="space-y-3 pt-2 border-t border-white/5 animate-scaleIn">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={newAnswerText}
                          onChange={(e) => setNewAnswerText(e.target.value)}
                          placeholder="Type your counseling answer or advice here..."
                          className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-amber-500 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-5 bg-white hover:bg-amber-500 hover:text-white text-black font-extrabold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                        >
                          <Send size={12} />
                          Send
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveDoubtId(null)}
                        className="text-[10px] text-gray-500 underline hover:text-white transition-colors"
                      >
                        Cancel
                      </button>
                    </form>
                  )}
                </div>
              ))}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
