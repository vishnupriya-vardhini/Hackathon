function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800" data-name="footer" data-file="components/Footer.js">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
                    <div className="icon-brain-circuit text-violet-500"></div>
                    StudyBuddy
                </div>
                <p className="text-sm leading-relaxed">
                    Empowering students to learn faster and achieve their goals with the power of artificial intelligence.
                </p>
            </div>
            
            <div>
                <h4 className="text-white font-bold mb-4">Product</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-violet-400 transition-colors">Features</a></li>
                    <li><a href="#" className="hover:text-violet-400 transition-colors">Pricing</a></li>
                    <li><a href="#" className="hover:text-violet-400 transition-colors">For Schools</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-violet-400 transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-violet-400 transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-violet-400 transition-colors">Careers</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-violet-400 transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-violet-400 transition-colors">Terms of Service</a></li>
                </ul>
            </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p>&copy; {currentYear} StudyBuddy AI. All rights reserved.</p>
            <div className="flex items-center gap-4">
                <a href="#" className="hover:text-white transition-colors"><div className="icon-twitter"></div></a>
                <a href="#" className="hover:text-white transition-colors"><div className="icon-github"></div></a>
                <a href="#" className="hover:text-white transition-colors"><div className="icon-linkedin"></div></a>
            </div>
        </div>
      </div>
    </footer>
  );
}