function Features() {
  const features = [
    {
        icon: "file-text",
        color: "bg-blue-100 text-blue-600",
        title: "Instant Summaries",
        desc: "Upload PDFs or paste text. Get concise, bulleted summaries that highlight key concepts in seconds."
    },
    {
        icon: "brain-circuit",
        color: "bg-violet-100 text-violet-600",
        title: "Smart Explanations",
        desc: "Confused by a topic? Ask the AI to explain it like you're 5, or dive deep into technical details."
    },
    {
        icon: "scroll-text", // Changed from scroll-check to scroll-text as check might not be valid combo for all
        color: "bg-fuchsia-100 text-fuchsia-600",
        title: "Auto-Generated Quizzes",
        desc: "Test your knowledge immediately. The AI generates multiple-choice and short-answer questions from your notes."
    }
  ];

  return (
    <section id="features" className="py-20 bg-white" data-name="features" data-file="components/Features.js">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Supercharge Your Study Sessions</h2>
            <p className="text-slate-600">Everything you need to ace your exams in one platform. Stop wasting time organizing—start learning.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
                <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
                    <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <div className={`icon-${feature.icon} text-2xl`}></div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
            ))}
        </div>

        {/* Big visual feature block */}
        <div className="mt-24 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-violet-600/20 to-transparent"></div>
            <div className="grid md:grid-cols-2 gap-12 items-center p-8 md:p-16 relative z-10">
                <div className="text-white">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-sm font-medium mb-6">
                        Exam Preparation Mode
                    </div>
                    <h3 className="text-3xl font-bold mb-6">Turn Any Material into a Study Guide</h3>
                    <ul className="space-y-4">
                        {[
                            "Upload lecture slides, textbooks, or handwritten notes",
                            "Identify weak spots with personalized quizzes",
                            "Track your progress and mastery over time"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className="mt-1 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <div className="icon-check text-green-400 text-xs"></div>
                                </div>
                                <span className="text-slate-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="relative">
                    <img 
                        src="https://plus.unsplash.com/premium_photo-1731332941510-1a287584b922?q=80&w=1000&auto=format&fit=crop" 
                        alt="Student studying" 
                        className="rounded-xl shadow-2xl border border-slate-700/50 transform md:rotate-2 hover:rotate-0 transition-transform duration-500"
                    />
                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-[bounce_4s_infinite]">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                            <div className="icon-trophy text-green-600"></div>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Exam Score</p>
                            <p className="text-lg font-bold text-slate-900">A+ Achieved</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}