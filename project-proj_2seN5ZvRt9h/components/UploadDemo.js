function UploadDemo() {
  const [step, setStep] = React.useState('upload'); // upload, processing, result
  const [file, setFile] = React.useState(null);
  const [progress, setProgress] = React.useState(0);

  const handleFileDrop = (e) => {
    e.preventDefault();
    // Simulate file drop
    startProcessing("Biology_Notes_Ch1.pdf");
  };

  const startProcessing = (filename) => {
    setFile(filename);
    setStep('processing');
    setProgress(0);
    
    // Simulate progress
    let p = 0;
    const interval = setInterval(() => {
        p += 5;
        setProgress(p);
        if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('result'), 500);
        }
    }, 100);
  };

  return (
    <section id="demo" className="py-20 bg-slate-50" data-name="upload-demo" data-file="components/UploadDemo.js">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Try It Yourself</h2>
            <p className="text-slate-600">See how fast StudyBuddy transforms your notes.</p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden min-h-[500px] flex flex-col">
            {/* Fake Browser Header */}
            <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center gap-4">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 bg-white rounded-md border border-slate-200 px-3 py-1 text-xs text-slate-400 text-center">
                    studybuddy.ai/dashboard
                </div>
            </div>

            <div className="flex-1 p-8 flex flex-col items-center justify-center relative">
                {step === 'upload' && (
                    <div 
                        className="w-full max-w-lg border-3 border-dashed border-slate-200 rounded-3xl p-12 text-center hover:border-violet-400 hover:bg-violet-50/50 transition-all cursor-pointer group"
                        onClick={() => startProcessing("History_Essay_Draft.docx")}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleFileDrop}
                    >
                        <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                            <div className="icon-cloud-upload text-violet-600 text-3xl"></div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Upload your notes</h3>
                        <p className="text-slate-500 mb-6">Drag & drop PDF, DOCX, or PPTX here</p>
                        <button className="px-6 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium shadow-sm group-hover:border-violet-300">
                            Select File
                        </button>
                    </div>
                )}

                {step === 'processing' && (
                    <div className="text-center w-full max-w-md">
                        <div className="w-20 h-20 mx-auto mb-8 relative">
                            {/* Spinner */}
                            <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                            <div 
                                className="absolute inset-0 border-4 border-violet-600 rounded-full border-t-transparent animate-spin"
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="icon-sparkles text-violet-600 text-xl"></div>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Analyzing {file}...</h3>
                        <p className="text-slate-500 mb-6">Generating summary and quiz questions</p>
                        
                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-violet-600 transition-all duration-300 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                {step === 'result' && (
                    <div className="w-full h-full flex flex-col animate-[fadeIn_0.5s_ease-out]">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                                    <div className="icon-file-text text-red-500"></div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{file || "Document.pdf"}</h3>
                                    <p className="text-xs text-slate-500">Processed successfully</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setStep('upload')}
                                className="text-sm text-slate-500 hover:text-violet-600 flex items-center gap-1"
                            >
                                <div className="icon-rotate-ccw w-4 h-4"></div> Reset
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 h-full">
                            {/* Summary Card */}
                            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="icon-list-start text-violet-500"></div>
                                    <h4 className="font-bold text-slate-800">Key Takeaways</h4>
                                </div>
                                <ul className="space-y-3">
                                    <li className="text-sm text-slate-600 flex gap-2">
                                        <span className="text-violet-500 font-bold">•</span>
                                        Photosynthesis occurs in the chloroplasts of plant cells.
                                    </li>
                                    <li className="text-sm text-slate-600 flex gap-2">
                                        <span className="text-violet-500 font-bold">•</span>
                                        Light energy is converted into chemical energy (glucose).
                                    </li>
                                    <li className="text-sm text-slate-600 flex gap-2">
                                        <span className="text-violet-500 font-bold">•</span>
                                        The process requires sunlight, water, and carbon dioxide.
                                    </li>
                                </ul>
                            </div>

                            {/* Quiz Card */}
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <div className="icon-brain text-6xl"></div>
                                </div>
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="icon-circle-help text-fuchsia-500"></div>
                                    <h4 className="font-bold text-slate-800">Quiz Question 1</h4>
                                </div>
                                <p className="text-sm text-slate-700 font-medium mb-4">What is the primary pigment involved in photosynthesis?</p>
                                <div className="space-y-2">
                                    <button className="w-full text-left p-2 rounded-lg border border-slate-200 text-sm hover:border-violet-400 hover:bg-white transition-colors">A) Mitochondria</button>
                                    <button className="w-full text-left p-2 rounded-lg border border-green-500 bg-green-50 text-sm font-medium text-green-700 flex justify-between items-center">
                                        B) Chlorophyll
                                        <div className="icon-check text-green-600"></div>
                                    </button>
                                    <button className="w-full text-left p-2 rounded-lg border border-slate-200 text-sm hover:border-violet-400 hover:bg-white transition-colors">C) Ribosome</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
}