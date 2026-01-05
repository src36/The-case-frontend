import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleMenu } from '../redux/portfolioSlice';

const Navigation = () => {
  const dispatch = useAppDispatch();
  const { scrolled } = useAppSelector((state) => state.portfolio);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className={`text-2xl lg:text-3xl font-bold ${scrolled ? 'text-purple-600' : 'text-white'}`}>
              Hexaware
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              What We Do
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('insights')}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Insights
            </button>
            <button
              onClick={() => scrollToSection('careers')}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Careers
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Contact Us
            </button>

            {/* Three Dots Menu */}
            <span
              role="button"
              tabIndex={0}
              onClick={() => dispatch(toggleMenu())}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  dispatch(toggleMenu());
                }
              }}
              className={`text-2xl cursor-pointer transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
              aria-label="Open menu"
            >
              ⋮
            </span>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <span
              role="button"
              tabIndex={0}
              onClick={() => dispatch(toggleMenu())}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  dispatch(toggleMenu());
                }
              }}
              className={`text-base font-bold cursor-pointer transition-colors ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
              aria-label="Open menu"
            >
              MENU
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
