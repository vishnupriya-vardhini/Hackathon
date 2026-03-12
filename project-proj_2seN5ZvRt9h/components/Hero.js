function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" data-name="hero" data-file="components/Hero.js">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-violet-200/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-fuchsia-200/30 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] left-[20%] w-4 h-4 bg-violet-400 rounded-full animate-ping opacity-20"></div>
        <div className="absolute top-[60%] right-[30%] w-3 h-3 bg-fuchsia-400 rounded-full animate-ping opacity-20 delay-700"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-8">
            {/* Text Content */}
            <div className="flex-1 text-center md:text-left z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 border border-violet-200 text-violet-700 text-sm font-medium mb-6 animate-[fadeIn_0.5s_ease-out]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                    </span>
                    AI-Powered Study Assistant
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                    Study Faster, <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">Retain More.</span>
                </h1>
                
                <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                    Turn your messy notes into clear summaries, explanations, and interactive quizzes instantly. Your personal AI tutor is ready 24/7.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                    <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all hover:translate-y-[-2px] shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 group">
                        Start Studying Now
                        <div className="icon-arrow-right group-hover:translate-x-1 transition-transform"></div>
                    </button>
                    <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all hover:border-slate-300 flex items-center justify-center gap-2">
                        <div className="icon-circle-play text-violet-600 text-xl"></div>
                        Watch Demo
                    </button>
                </div>

                <div className="mt-8 flex items-center justify-center md:justify-start gap-4 text-sm text-slate-500">
                    <div className="flex -space-x-2">
                        {[1,2,3,4].map(i => (
                            <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-slate-200 bg-[url('https://api.dicebear.com/9.x/avataaars/svg?seed=${i * 123}')] bg-cover`}></div>
                        ))}
                    </div>
                    <p>Trusted by 10,000+ students</p>
                </div>
            </div>

            {/* Interactive Image */}
            <div className="flex-1 flex justify-center items-center relative">
                <InteractiveAgent />
            </div>
        </div>
      </div>
    </section>
  );
}