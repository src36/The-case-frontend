
import './App.css'
import { useState, useEffect } from 'react'

// Single dynamic array for all portfolio data with categories and industries
const PORTFOLIO_DATA = [
  // Primary Grid Projects
  { id: 1, section: "primaryGrid", type: "project", client: "PHILIPS", title: "Beautiful design meets innovative technology",  img: "/src/assets/4.png", industry: "Technology", category: "Web Design" },
  { id: 2, section: "primaryGrid", type: "project", client: "GEMEENTEMUSEUM", title: "A 100 years of Mondriaan & De Stijl",  img: "/src/assets/5.png", industry: "Arts & Culture", category: "Digital Experience" },
  { id: 3, section: "primaryGrid", type: "project", client: "BOL.COM", title: "A Summer island in the Netherlands", img: "/src/assets/2.png", industry: "E-commerce", category: "Branding" },
  { id: 4, section: "primaryGrid", type: "project", client: "KEMPEN", title: "Not some average banking website",  img: "/src/assets/3.png", industry: "Finance", category: "Web Design" },
  
  // Featured Project
  { id: 5, section: "featured", type: "project", client: "FLORENSIS", title: "Rethinking the entire online ecosystem",  img: "/src/assets/6.png", isLarge: true, industry: "E-commerce", category: "Digital Experience" },
  
  // Sidebar Items
  { id: 6, section: "sidebar", type: "sidebar", client: "MICROSOFT", title: "Tapping into Ireland's unique gaming culture...", industry: "Technology", category: "Campaign" },
  { id: 7, section: "sidebar", type: "sidebar", client: "O'NEILL", title: "Integrating existing content into O'Neills's new e-commerce platform", industry: "Fashion", category: "E-commerce" },
  { id: 8, section: "sidebar", type: "sidebar", client: "MICROSOFT", title: "Tapping into Ireland's unique gaming culture...", industry: "Technology", category: "Campaign" },
  
  // Intermediate Grid Projects
  { id: 9, section: "intermediateGrid", type: "project", client: "BE LIGHTNING", title: "Delivering clarity on a global scale",  img: "/src/assets/7.png", industry: "Consulting", category: "Branding" },
  { id: 10, section: "intermediateGrid", type: "project", client: "TUI", title: "Swipe to find your next holiday destination",  img: "/src/assets/8.png", industry: "Travel", category: "Digital Experience" },
  
  // Featured Right Section (Image on Right, Sidebar on Left)
  { id: 17, section: "featuredRight", type: "project", client: "FLORENSIS", title: "Rethinking the entire online ecosystem", img: "/src/assets/9.png", isLarge: true, industry: "E-commerce", category: "Digital Experience" },
  
  // Sidebar Left Items
  { id: 18, section: "sidebarLeft", type: "sidebar", client: "ADIDAS", title: "Creating immersive digital brand experiences...", industry: "Fashion", category: "Digital Experience" },
  { id: 19, section: "sidebarLeft", type: "sidebar", client: "NIKE", title: "Revolutionary product launch campaigns", industry: "Fashion", category: "Campaign" },
  { id: 20, section: "sidebarLeft", type: "sidebar", client: "PUMA", title: "Next-generation athlete engagement platforms...", industry: "Fashion", category: "Digital Experience" },
  
  // Lower Grid Projects
  { id: 11, section: "lowerGrid", type: "project", client: "ZALANDO", title: "Innovative SEO and content strategy for Zalando", img: "/src/assets/12.png", industry: "E-commerce", category: "SEO" },
  { id: 12, section: "lowerGrid", type: "project", client: "KONINKLIJKE BIBLIOTHEEK", title: "The search of the most influential book ever", img: "/src/assets/13.png", industry: "Arts & Culture", category: "Web Design" },
  { id: 13, section: "lowerGrid", type: "project", client: "CHOCOMEL", title: "A campaign for the limited edition letter packs", img: "/src/assets/10.png", industry: "Food & Beverage", category: "Campaign" },
  { id: 14, section: "lowerGrid", type: "project", client: "JBL", title: "Live like a champion with Jerome Boateng", img: "/src/assets/11.png", industry: "Technology", category: "Campaign" },
  
  // Footer Grid Projects
  { id: 15, section: "footerGrid", type: "project", client: "LIBERTY GLOBAL", title: "Delivering complex commerce solutions", img: "/src/assets/14.png", industry: "Telecom", category: "E-commerce" },
  { id: 16, section: "footerGrid", type: "project", client: "ARLA", title: "Swipe to find your next holiday destination", img: "/src/assets/15.png", industry: "Food & Beverage", category: "Branding" },
];

// Get unique values for filters
const INDUSTRIES = Array.from(new Set(PORTFOLIO_DATA.map(item => item.industry).filter(Boolean))).sort();
const CATEGORIES = Array.from(new Set(PORTFOLIO_DATA.map(item => item.category).filter(Boolean))).sort();

// Reusable Components
const ProjectCard = ({ client, title, img, isLarge } :any) => (
  <div className={`scroll-animate opacity-0 group relative w-full overflow-hidden cursor-pointer ${isLarge ? 'h-[500px] lg:h-[600px]' : 'aspect-[4/3]'}`}>
    <img src={img} alt={title} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 transition-opacity duration-300 group-hover:opacity-100">{client}</p>
      <h3 className={`mb-8 font-light leading-tight transition-transform duration-500 group-hover:translate-x-2 break-words ${isLarge ? 'text-4xl md:text-6xl max-w-2xl' : 'text-2xl md:text-4xl'}`}>{title}</h3>
      <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 group-hover:gap-4">
        <div className="flex h-4 w-4 items-center justify-center rounded-full border border-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-90">
          <div className="h-1 w-1 rounded-full bg-white" />
        </div>
        <span>Read more</span>
      </div>
    </div>
  </div>
);

const SidebarItem = ({ client, title } :any) => (
  <div className="scroll-animate opacity-0 p-8 md:p-10 flex flex-col justify-center flex-1 hover:bg-zinc-900 transition-all duration-500 cursor-pointer group">
    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 group-hover:opacity-100 transition-opacity duration-300">{client}</p>
    <p className="mb-6 text-sm font-light leading-relaxed transition-transform duration-300 group-hover:translate-x-1 break-words">{title}</p>
    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 group-hover:gap-3">
      <div className="flex h-4 w-4 items-center justify-center rounded-full border border-white/50 group-hover:border-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-90">
        <div className="h-1 w-1 rounded-full bg-white" />
      </div>
      <span>Read more</span>
    </div>
  </div>
);

function App() {
  // State management for filters and view
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false); // Close menu after clicking
    }
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, observerOptions);

    // Observe all elements with the 'scroll-animate' class
    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Sync filters with URL parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const industry = params.get('industry') || '';
    const category = params.get('category') || '';
    const view = params.get('view') as 'grid' | 'list' || 'grid';
    
    setSelectedIndustry(industry);
    setSelectedCategory(category);
    setViewMode(view);
  }, []);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedIndustry) params.set('industry', selectedIndustry);
    if (selectedCategory) params.set('category', selectedCategory);
    params.set('view', viewMode);
    
    const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  }, [selectedIndustry, selectedCategory, viewMode]);

  // Filter portfolio data based on selections
  const filteredData = PORTFOLIO_DATA.filter(item => {
    const matchesIndustry = !selectedIndustry || item.industry === selectedIndustry;
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesIndustry && matchesCategory;
  });

  // Group data by category for grouped view
  const groupedData = CATEGORIES.reduce((acc, category) => {
    const items = filteredData.filter(item => item.category === category);
    if (items.length > 0) {
      acc[category] = items;
    }
    return acc;
  }, {} as Record<string, typeof PORTFOLIO_DATA>);


  return (
    <>
     {/* Skip to main content for accessibility */}
     <a href="#main-content" className="skip-to-main">
       Skip to main content
     </a>

     {/* w-screen ensures it takes the full viewport width */}
    <div className="w-screen min-h-screen bg-black overflow-x-hidden">
      
      {/* 1. Header/Navigation - Using fixed and left-0 to force full width */}
      <nav className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-6 md:px-12 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-black'
      }`}>
        <div className="flex items-center animate-fade-in">
          <span className="text-3xl font-black tracking-tighter text-white">
            DEPT<span className="text-[10px] align-top">®</span>
          </span>
        </div>

        {/* Mobile Menu Text */}
        <span
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white text-sm font-bold uppercase tracking-[0.15em] cursor-pointer hover:text-gray-400 transition-colors"
          role="button"
          tabIndex={0}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsMenuOpen(!isMenuOpen);
            }
          }}
        >
          MENU
        </span>

        <div className="hidden items-center space-x-10 text-[13px] font-bold uppercase tracking-[0.15em] text-white md:flex">
          <a href="#work" className="border-b-2 border-white pb-1 transition-all duration-300 hover:border-gray-400 animate-fade-in animate-delay-100">Work</a>
          <a href="#culture" className="hover:text-gray-400 transition-colors duration-300 animate-fade-in animate-delay-200">Culture</a>
          <a href="#services" className="hover:text-gray-400 transition-colors duration-300 animate-fade-in animate-delay-300">Services</a>
          <a href="#insights" className="hover:text-gray-400 transition-colors duration-300 animate-fade-in animate-delay-400">Insights</a>
          <a href="#careers" className="hover:text-gray-400 transition-colors duration-300 animate-fade-in animate-delay-500">Careers</a>
          <a href="#contact" className="hover:text-gray-400 transition-colors duration-300 animate-fade-in animate-delay-500">Contact</a>
          
          {/* Dropdown Menu */}
          <div className="relative animate-fade-in animate-delay-500">
            <span
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsMenuOpen(!isMenuOpen);
                }
                if (e.key === 'Escape') {
                  setIsMenuOpen(false);
                }
              }}
              role="button"
              tabIndex={0}
              className="text-xl cursor-pointer hover:text-gray-400 transition-colors duration-300"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              aria-controls="dropdown-menu"
            >
              •••
            </span>
            
            {/* Dropdown Content */}
            {isMenuOpen && (
              <>
                {/* Backdrop to close menu */}
                <div 
                  className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300" 
                  onClick={() => setIsMenuOpen(false)}
                  aria-hidden="true"
                />
                
                {/* Menu */}
                <div 
                  id="dropdown-menu"
                  role="menu"
                  className="absolute right-0 top-full mt-6 w-64 bg-black rounded-sm shadow-2xl overflow-hidden z-50 border border-zinc-700 menu-enter"
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setIsMenuOpen(false);
                    }
                  }}
                >
                  <div className="py-3">
                    <a 
                      href="#work" 
                      role="menuitem" 
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('work');
                      }}
                      className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-zinc-900 hover:pl-10 focus-visible:bg-zinc-900 focus-visible:pl-10 focus-visible:outline-none transition-all duration-300 border-b border-zinc-800 last:border-b-0"
                    >
                      Work
                    </a>
                    <a 
                      href="#culture" 
                      role="menuitem" 
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('culture');
                      }}
                      className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-zinc-900 hover:pl-10 focus-visible:bg-zinc-900 focus-visible:pl-10 focus-visible:outline-none transition-all duration-300 border-b border-zinc-800 last:border-b-0"
                    >
                      Culture
                    </a>
                    <a 
                      href="#services" 
                      role="menuitem" 
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('services');
                      }}
                      className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-zinc-900 hover:pl-10 focus-visible:bg-zinc-900 focus-visible:pl-10 focus-visible:outline-none transition-all duration-300 border-b border-zinc-800 last:border-b-0"
                    >
                      Services
                    </a>
                    <a 
                      href="#insights" 
                      role="menuitem" 
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('insights');
                      }}
                      className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-zinc-900 hover:pl-10 focus-visible:bg-zinc-900 focus-visible:pl-10 focus-visible:outline-none transition-all duration-300 border-b border-zinc-800 last:border-b-0"
                    >
                      Insights
                    </a>
                    <a 
                      href="#careers" 
                      role="menuitem" 
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('careers');
                      }}
                      className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-zinc-900 hover:pl-10 focus-visible:bg-zinc-900 focus-visible:pl-10 focus-visible:outline-none transition-all duration-300 border-b border-zinc-800 last:border-b-0"
                    >
                      Careers
                    </a>
                    <a 
                      href="#contact" 
                      role="menuitem" 
                      tabIndex={0}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('contact');
                      }}
                      className="block px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-zinc-900 hover:pl-10 focus-visible:bg-zinc-900 focus-visible:pl-10 focus-visible:outline-none transition-all duration-300"
                    >
                      Contact
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black pt-20">
          <nav className="flex flex-col h-full overflow-y-auto items-end">
            <a 
              href="#work" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
              className="w-full px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white !text-white text-right border-b border-zinc-800 hover:bg-zinc-900 transition-colors"
              style={{ color: 'white' }}
            >
              Work
            </a>
            <a 
              href="#culture" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('culture');
              }}
              className="w-full px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white !text-white text-right border-b border-zinc-800 hover:bg-zinc-900 transition-colors"
              style={{ color: 'white' }}
            >
              Culture
            </a>
            <a 
              href="#services" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="w-full px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white !text-white text-right border-b border-zinc-800 hover:bg-zinc-900 transition-colors"
              style={{ color: 'white' }}
            >
              Services
            </a>
            <a 
              href="#insights" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('insights');
              }}
              className="w-full px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white !text-white text-right border-b border-zinc-800 hover:bg-zinc-900 transition-colors"
              style={{ color: 'white' }}
            >
              Insights
            </a>
            <a 
              href="#careers" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('careers');
              }}
              className="w-full px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white !text-white text-right border-b border-zinc-800 hover:bg-zinc-900 transition-colors"
              style={{ color: 'white' }}
            >
              Careers
            </a>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="w-full px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white !text-white text-right hover:bg-zinc-900 transition-colors"
              style={{ color: 'white' }}
            >
              Contact
            </a>
          </nav>
        </div>
      )}

      {/* 2. Hero Section */}
      <section id="work" className="relative w-full h-screen pt-[80px]"> {/* pt matches nav height */}
        {/* Background Image - w-full and object-cover are key */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="/src/assets/1.png" 
            alt="Dept Office" 
            className="h-full w-full object-cover animate-scale-in"
          />
          {/* Subtle overlay to match the screenshot's lighting */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-12">
          <div className="max-w-4xl">
            <p className="mb-6 fluid-text-base font-bold uppercase tracking-[0.3em] text-white animate-fade-in-up opacity-0">
              Work
            </p>
            <h1 className="fluid-text-5xl md:fluid-text-6xl font-light leading-[1.1] text-white break-words animate-fade-in-up animate-delay-200 opacity-0">
              A selection of projects that <span className="font-bold">pioneer tech</span> and <span className="font-bold">marketing</span> to help brands stay ahead.
            </h1>
          </div>
        </div>
      </section>
    </div>

    {/*  */}
    <div className="w-full bg-white text-black font-sans">
      {/* 1. Interactive Filter Bar with Dropdowns and View Toggle */}
      <div className="px-6 py-6 md:px-12 md:py-8 border-b border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-4">
          <div className="text-lg md:text-xl font-light flex items-baseline gap-2 flex-wrap">
            <span className="text-gray-400">Show me</span>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="underline underline-offset-[6px] decoration-1 cursor-pointer hover:opacity-50 transition-opacity bg-transparent border-none outline-none appearance-none pr-2"
            >
              <option value="">all work</option>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="text-lg md:text-xl font-light flex items-baseline gap-2 flex-wrap">
            <span className="text-gray-400">in</span>
            <select 
              value={selectedIndustry} 
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="underline underline-offset-[6px] decoration-1 cursor-pointer hover:opacity-50 transition-opacity bg-transparent border-none outline-none appearance-none pr-2"
            >
              <option value="">all industries</option>
              {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
            </select>
          </div>
        </div>
        
        {/* View Toggle and Active Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex gap-2 flex-wrap">
            {selectedIndustry && (
              <span className="px-3 py-1 bg-black text-white text-xs rounded-full flex items-center gap-2">
                {selectedIndustry}
                <button onClick={() => setSelectedIndustry('')} className="hover:opacity-70">✕</button>
              </span>
            )}
            {selectedCategory && (
              <span className="px-3 py-1 bg-black text-white text-xs rounded-full flex items-center gap-2">
                {selectedCategory}
                <button onClick={() => setSelectedCategory('')} className="hover:opacity-70">✕</button>
              </span>
            )}
            {(selectedIndustry || selectedCategory) && (
              <button 
                onClick={() => { setSelectedIndustry(''); setSelectedCategory(''); }}
                className="px-3 py-1 text-xs text-gray-600 hover:text-black underline"
              >
                Clear all
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-1 border border-gray-300 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 text-xs rounded ${viewMode === 'grid' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-xs rounded ${viewMode === 'list' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'}`}
            >
              List
            </button>
          </div>
        </div>
        
        {/* Results Count */}
        <div className="mt-4 text-xs text-gray-500">
          Showing {filteredData.length} {filteredData.length === 1 ? 'project' : 'projects'}
        </div>
      </div>

      {/* 2. Filtered Portfolio Display - Grid or List View */}
      {viewMode === 'grid' ? (
        <>
          {/* Grid View - Organized by sections */}
          {filteredData.filter(item => item.section === "primaryGrid" && item.type === "project").length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              {filteredData.filter(item => item.section === "primaryGrid" && item.type === "project").map((project) => (
                <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} />
              ))}
            </div>
          )}

          {/* Mixed Layout A (Featured Image Left, List Right) */}
          {filteredData.filter(item => item.section === "featured").length > 0 && (
            <div className="flex flex-col lg:flex-row border-t border-white">
              <div className="w-full lg:w-2/3">
                {filteredData.filter(item => item.section === "featured").map((project) => (
                  <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} isLarge={project.isLarge} />
                ))}
              </div>
              {filteredData.filter(item => item.section === "sidebar").length > 0 && (
                <div className="w-full lg:w-1/3 bg-black text-white flex flex-col divide-y divide-zinc-800">
                  {filteredData.filter(item => item.section === "sidebar").map((item) => (
                    <SidebarItem key={item.id} client={item.client} title={item.title} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Intermediate Grid */}
          {filteredData.filter(item => item.section === "intermediateGrid" && item.type === "project").length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              {filteredData.filter(item => item.section === "intermediateGrid" && item.type === "project").map((project) => (
                <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} />
              ))}
            </div>
          )}

          {/* Mixed Layout B (Sidebar Left, Featured Image Right) */}
          {filteredData.filter(item => item.section === "featuredRight").length > 0 && (
            <div className="flex flex-col lg:flex-row border-t border-white">
              {filteredData.filter(item => item.section === "sidebarLeft").length > 0 && (
                <div className="w-full lg:w-1/3 bg-black text-white flex flex-col divide-y divide-zinc-800">
                  {filteredData.filter(item => item.section === "sidebarLeft").map((item) => (
                    <SidebarItem key={item.id} client={item.client} title={item.title} />
                  ))}
                </div>
              )}
              <div className="w-full lg:w-2/3">
                {filteredData.filter(item => item.section === "featuredRight").map((project) => (
                  <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} isLarge={project.isLarge} />
                ))}
              </div>
            </div>
          )}

          {/* Lower Grid */}
          {filteredData.filter(item => item.section === "lowerGrid" && item.type === "project").length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              {filteredData.filter(item => item.section === "lowerGrid" && item.type === "project").map((project) => (
                <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} />
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          {/* List View - Grouped by Category */}
          <div className="divide-y divide-gray-200">
            {Object.entries(groupedData).map(([category, items]) => (
              <div key={category} className="px-6 py-8 md:px-12">
                <h3 className="text-2xl font-bold mb-6 uppercase tracking-wider text-gray-800">{category}</h3>
                <div className="space-y-4">
                  {items.filter(item => item.type === "project").map((project) => (
                    <div key={project.id} className="flex flex-col md:flex-row gap-6 p-4 hover:bg-gray-50 transition-colors rounded-lg group cursor-pointer">
                      {project.img && (
                        <div className="w-full md:w-48 h-32 flex-shrink-0 overflow-hidden rounded">
                          <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">{project.client}</p>
                        <h4 className="text-xl font-light mb-2">{project.title}</h4>
                        <div className="flex gap-3 text-xs">
                          {project.industry && (
                            <span className="px-3 py-1 bg-gray-100 rounded-full text-gray-700">{project.industry}</span>
                          )}
                          {project.category && (
                            <span className="px-3 py-1 bg-gray-100 rounded-full text-gray-700">{project.category}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

       {/* Footer Grid - Always show unfiltered */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {PORTFOLIO_DATA.filter(item => item.section === "footerGrid").map((project) => (
          <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} />
        ))}
      </div>

      {/* 5. Testimonial Section (image_669bad.png) */}
      <div className="bg-black text-white py-24 px-6 md:px-24 text-center">
        <blockquote className="max-w-4xl mx-auto">
          <p className="text-2xl md:text-4xl font-light leading-snug mb-10">
            “Dept helped us tell our story through a bold new identity and a robust online experience. To the tone of 60% growth in online bookings in just one month”
          </p>
          <cite className="not-italic text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
            MATTIJS TEN DRINK – CEO, TRANSAVIA
          </cite>
        </blockquote>
      </div>

     

      {/* 7. Final Footer Grid (Liberty Global & Arla) */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {PORTFOLIO_DATA.filter(item => item.section === "footerGrid").map((project) => (
          <ProjectCard key={project.id} client={project.client} title={project.title} img={project.img} />
        ))}
      </div>
    </div>
    {/*  */}

{/*  */}
    <ClientsSection />
    
    {/* Services Section */}
    <section id="services" className="bg-white text-black py-24 px-6 md:px-12 lg:px-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto scroll-animate opacity-0">
        <h2 className="fluid-text-4xl font-light mb-6">Our Services</h2>
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
          We offer comprehensive digital solutions including web development, mobile apps, branding, and digital marketing.
        </p>
      </div>
    </section>

    {/* Insights Section */}
    <section id="insights" className="bg-[#0e0e0e] text-white py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto scroll-animate opacity-0">
        <h2 className="fluid-text-4xl font-light mb-6">Insights</h2>
        <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">
          Stay updated with the latest trends, insights, and best practices in digital innovation.
        </p>
      </div>
    </section>

    {/* Careers Section */}
    <section id="careers" className="bg-white text-black py-24 px-6 md:px-12 lg:px-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto scroll-animate opacity-0">
        <h2 className="fluid-text-4xl font-light mb-6">Careers</h2>
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
          Join our team of talented professionals and help shape the future of digital experiences.
        </p>
      </div>
    </section>

    <ContactSection />
    <Footer />
    </>
  )
}

const ClientsSection = () => {
  const clientLogos = [
    { name: 'Google', src: 'https://www.google.com/images/branding/googlelogo/1x/googlelogo_light_color_272x92dp.png' },
    { name: 'Microsoft', src: 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31' },
    { name: 'Netflix', src: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
    { name: 'Spotify', src: 'https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_White.png' },
    { name: 'IBM', src: 'https://www.ibm.com/brand/experience-guides/developer/b1db1ae501d522a1a4b49613fe07c9f1/01_8-bar-positive.svg' },
    { name: 'Intel', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282006-2020%29.svg' },
    { name: 'Nike', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
    { name: 'Audi', src: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg' },
    { name: 'Samsung', src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
    { name: 'Tesla', src: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png' },
    { name: 'Adidas', src: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg' },
    { name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  ];

  return (
    <section id="culture" className="bg-[#0e0e0e] text-white py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header Text - Centered */}
        <div className="scroll-animate opacity-0 max-w-2xl mb-16 mx-auto text-center">
          <h2 className="fluid-text-4xl font-light mb-6">Clients</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            We value a great working relationship with our clients above all else. It's why they often come to our parties. It's also why we're able to challenge and inspire them to reach for the stars.
          </p>
        </div>

        {/* Logo Grid - All Centered */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-16 gap-x-12 items-center">
          {clientLogos.map((client, index) => (
            <div key={index} className="scroll-animate opacity-0 flex justify-center">
              <img
                src={client.src}
                alt={`${client.name} logo`}
                className="h-8 md:h-10 w-auto object-contain brightness-0 invert opacity-100 hover:opacity-70 hover:scale-110 transition-all duration-500 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Validate individual field
  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'name':
        return value.trim() === '' ? 'This field is required' : '';
      case 'email':
        if (value.trim() === '') return 'This field is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? 'Please enter a valid email address' : '';
      case 'message':
        return value.trim() === '' ? 'This field is required' : '';
      default:
        return '';
    }
  };

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validate on change if field has been touched
    if (touched[name as keyof typeof touched]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  // Handle input blur
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({ name: true, email: true, message: true });
    
    // Validate all fields
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message)
    };
    
    setErrors(newErrors);
    
    // Check if there are any errors
    const hasErrors = Object.values(newErrors).some(error => error !== '');
    
    if (!hasErrors) {
      setFormStatus('submitting');
      
      // Simulate API call
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        setFormStatus('success');
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({ name: '', email: '', message: '' });
          setTouched({ name: false, email: false, message: false });
          setFormStatus('idle');
        }, 3000);
      } catch (error) {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 3000);
      }
    }
  };

  return (
    <section id="contact" className="bg-white text-black py-12 md:py-24 px-6 md:px-12 lg:px-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Column: Heading (Span 4) */}
        <div className="lg:col-span-4 scroll-animate opacity-0">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-tighter">
            <span className="text-gray-300 block mb-2 md:mb-4">QUESTION?</span>
            WE ARE HERE<br />
            TO HELP!
          </h2>
        </div>

        {/* Right Column: Form (Span 8) */}
        <div className="lg:col-span-8 scroll-animate opacity-0">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-8 md:gap-y-12">
            
            {/* Left Inputs Group */}
            <div className="space-y-8 md:space-y-12">
              <div className="relative group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 font-bold transition-colors duration-300 group-focus-within:text-black">Name</label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={formStatus === 'submitting' || formStatus === 'success'}
                  className={`w-full bg-transparent border-b py-2 outline-none transition-all duration-300 disabled:opacity-50 focus:scale-105 focus:origin-left break-words ${
                    errors.name && touched.name ? 'border-red-500' : 'border-gray-200 focus:border-black'
                  }`}
                />
                {errors.name && touched.name && (
                  <p className="text-red-500 text-[10px] mt-2 font-bold uppercase tracking-wider animate-fade-in">{errors.name}</p>
                )}
              </div>

              <div className="relative group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 font-bold transition-colors duration-300 group-focus-within:text-black">Message</label>
                <textarea 
                  rows={1}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={formStatus === 'submitting' || formStatus === 'success'}
                  className={`w-full bg-transparent border-b py-2 outline-none transition-all duration-300 resize-none disabled:opacity-50 focus:scale-105 focus:origin-left break-words ${
                    errors.message && touched.message ? 'border-red-500' : 'border-gray-200 focus:border-black'
                  }`}
                />
                {errors.message && touched.message && (
                  <p className="text-red-500 text-[10px] mt-2 font-bold uppercase tracking-wider animate-fade-in">{errors.message}</p>
                )}
              </div>
            </div>

            {/* Right Inputs Group */}
            <div className="space-y-8 md:space-y-12">
              <div className="relative group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-2 font-bold transition-colors duration-300 group-focus-within:text-black">Email</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={formStatus === 'submitting' || formStatus === 'success'}
                  className={`w-full bg-transparent border-b py-2 outline-none transition-all duration-300 disabled:opacity-50 focus:scale-105 focus:origin-left break-words ${
                    errors.email && touched.email ? 'border-red-500' : 'border-gray-200 focus:border-black'
                  }`}
                />
                {errors.email && touched.email && (
                  <p className="text-red-500 text-[10px] mt-2 font-bold uppercase tracking-wider animate-fade-in">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Submit Button and Status Messages */}
            <div className="md:col-span-2 pt-4">
              <button 
                type="submit"
                disabled={formStatus === 'submitting' || formStatus === 'success'}
                className="px-14 py-4 border border-black rounded-full text-[11px] font-bold uppercase tracking-[0.2em] bg-transparent text-black hover:border-gray-400 hover:text-gray-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                {formStatus === 'submitting' ? 'Sending...' : formStatus === 'success' ? 'Sent!' : 'Send'}
              </button>
              
              {/* Success Message */}
              {formStatus === 'success' && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
                  <p className="text-green-700 text-sm font-medium">
                    ✓ Thank you! Your message has been sent successfully.
                  </p>
                </div>
              )}
              
              {/* Error Message */}
              {formStatus === 'error' && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                  <p className="text-red-700 text-sm font-medium">
                    ✗ Something went wrong. Please try again later.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-black text-white px-6 md:px-12 lg:px-24 pt-20 pb-10 relative">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Logo and Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-20 scroll-animate opacity-0">
          <div className="mb-10 md:mb-0">
            <span className="text-4xl font-black tracking-tighter hover:text-gray-300 transition-colors duration-300 cursor-pointer">
              DEPT<span className="text-sm align-top">®</span>
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-4 text-xs font-bold uppercase tracking-[0.2em]">
            <a 
              href="#work" 
              onClick={(e) => { e.preventDefault(); scrollToSection('work'); }}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              Work
            </a>
            <a 
              href="#services" 
              onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              Services
            </a>
            <a 
              href="#insights" 
              onClick={(e) => { e.preventDefault(); scrollToSection('insights'); }}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              Stories
            </a>
            <a 
              href="#culture" 
              onClick={(e) => { e.preventDefault(); scrollToSection('culture'); }}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              About
            </a>
            <a 
              href="#careers" 
              onClick={(e) => { e.preventDefault(); scrollToSection('careers'); }}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              Careers
            </a>
            <a 
              href="#contact" 
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              Contact
            </a>
          </nav>
        </div>

        {/* Divider Line */}
        <div className="w-full h-px bg-zinc-800 mb-8"></div>

        {/* Bottom Row: Legal and Copyright */}
        <div className="flex flex-col md:flex-row justify-between text-[10px] text-zinc-500 font-medium uppercase tracking-widest leading-loose">
          <div className="flex flex-col md:flex-row gap-x-12 mb-4 md:mb-0">
            <span>Chamber of Commerce: 63464101</span>
            <span>VAT: NL 8552.47.502.B01</span>
            <a href="/terms" className="hover:text-white transition-colors underline underline-offset-4">
              Terms and conditions
            </a>
          </div>
          <div>
            <span>© 2022 Dept Agency</span>
          </div>
        </div>
      </div>

      {/* Scroll to Top Trigger */}
      <div 
        onClick={scrollToTop}
        className="absolute right-0 top-0 bottom-0 w-16 bg-white hidden lg:flex flex-col items-center justify-center cursor-pointer group"
      >
        <div className="flex flex-col items-center gap-2 group-hover:-translate-y-2 transition-transform duration-300">
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            className="text-blue-600"
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="square"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
          <span className="text-blue-600 text-[10px] font-bold uppercase tracking-widest">Top</span>
        </div>
      </div>
    </footer>
  );
};


export default App
