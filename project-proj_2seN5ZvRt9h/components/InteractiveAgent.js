function InteractiveAgent() {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate normalized position (-1 to 1)
      const x = (e.clientX - centerX) / (window.innerWidth / 2);
      const y = (e.clientY - centerY) / (window.innerHeight / 2);
      
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Limit movement range for subtle effect
  const eyeX = Math.max(-10, Math.min(10, mousePos.x * 15));
  const eyeY = Math.max(-10, Math.min(10, mousePos.y * 15));
  
  const headRotateX = Math.max(-10, Math.min(10, mousePos.y * -10));
  const headRotateY = Math.max(-15, Math.min(15, mousePos.x * 15));

  return (
    <div 
        ref={containerRef}
        className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative flex items-center justify-center perspective-1000"
        data-name="interactive-agent"
        data-file="components/InteractiveAgent.js"
    >
      {/* Robot Container with 3D transform */}
      <div 
        className="relative w-64 h-64 md:w-80 md:h-80 transition-transform duration-100 ease-out preserve-3d"
        style={{
            transform: `rotateX(${headRotateX}deg) rotateY(${headRotateY}deg)`
        }}
      >
        {/* Head Shape */}
        <div className="absolute inset-0 bg-white rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(124,58,237,0.25)] border-4 border-slate-100 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white to-slate-50">
            
            {/* Antenna */}
            <div className="absolute -top-6 w-2 h-8 bg-slate-300 rounded-full"></div>
            <div className="absolute -top-8 w-4 h-4 bg-violet-500 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.8)] animate-pulse"></div>

            {/* Face Screen */}
            <div className="w-48 h-32 md:w-60 md:h-40 bg-slate-900 rounded-[1.5rem] relative flex items-center justify-center gap-8 shadow-inner overflow-hidden border-2 border-slate-800">
                
                {/* Screen Reflection/Gloss */}
                <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>

                {/* Left Eye */}
                <div className="w-12 h-12 md:w-16 md:h-16 bg-violet-500 rounded-full relative shadow-[0_0_20px_rgba(139,92,246,0.6)]">
                    <div 
                        className="absolute w-4 h-4 md:w-6 md:h-6 bg-white rounded-full transition-transform duration-75"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: `translate(calc(-50% + ${eyeX}px), calc(-50% + ${eyeY}px))`
                        }}
                    ></div>
                </div>

                {/* Right Eye */}
                <div className="w-12 h-12 md:w-16 md:h-16 bg-violet-500 rounded-full relative shadow-[0_0_20px_rgba(139,92,246,0.6)]">
                    <div 
                        className="absolute w-4 h-4 md:w-6 md:h-6 bg-white rounded-full transition-transform duration-75"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: `translate(calc(-50% + ${eyeX}px), calc(-50% + ${eyeY}px))`
                        }}
                    ></div>
                </div>

                {/* Mouth (optional, simple curve) */}
                <div className="absolute bottom-6 w-8 h-1 bg-slate-700 rounded-full opacity-50"></div>
            </div>

            {/* Cheeks */}
            <div className="absolute bottom-12 left-8 w-6 h-3 bg-pink-200/50 blur-sm rounded-full"></div>
            <div className="absolute bottom-12 right-8 w-6 h-3 bg-pink-200/50 blur-sm rounded-full"></div>

        </div>

        {/* Floating Elements / Holograms */}
        <div className="absolute -right-12 top-10 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center animate-[bounce_3s_infinite]">
            <div className="icon-file-text text-violet-500 text-2xl"></div>
        </div>
        <div className="absolute -left-8 bottom-20 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center animate-[bounce_4s_infinite_0.5s]">
            <div className="icon-brain text-fuchsia-500 text-2xl"></div>
        </div>
      </div>
      
      {/* Shadow */}
      <div className="absolute bottom-[-40px] w-40 h-8 bg-black/10 blur-xl rounded-[100%]"></div>
    </div>
  );
}