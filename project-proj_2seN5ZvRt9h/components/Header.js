function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
        className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        )}
        data-name="header"
        data-file="components/Header.js"
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center text-white">
                <div className="icon-brain-circuit text-lg"></div>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600">
                StudyBuddy
            </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Features</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">How it Works</a>
            <a href="#demo" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Try Demo</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
            <button className="text-slate-600 hover:text-slate-900 font-medium">Log in</button>
            <button className="px-5 py-2.5 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/20">
                Get Started
            </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
            <div className={mobileMenuOpen ? "icon-x text-2xl" : "icon-menu text-2xl"}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
            <a href="#features" className="p-2 text-slate-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="p-2 text-slate-600 font-medium" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
            <a href="#demo" className="p-2 text-slate-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Try Demo</a>
            <div className="h-px bg-gray-100 my-2"></div>
            <button className="w-full py-2.5 text-center text-slate-600 font-medium">Log in</button>
            <button className="w-full py-2.5 bg-violet-600 text-white rounded-lg font-medium">Get Started</button>
        </div>
      )}
    </header>
  );
}