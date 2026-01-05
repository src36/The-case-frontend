import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleMenu } from '../redux/portfolioSlice';

const MobileMenu = () => {
  const dispatch = useAppDispatch();
  const { isMenuOpen } = useAppSelector((state) => state.portfolio);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      dispatch(toggleMenu());
    }
  };

  if (!isMenuOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-end pr-8"
      onClick={() => dispatch(toggleMenu())}
    >
      <div className="text-right">
        <button
          style={{ color: 'white' }}
          onClick={(e) => {
            e.stopPropagation();
            scrollToSection('services');
          }}
          className="block text-white !text-white text-3xl lg:text-5xl font-bold mb-6 hover:text-purple-400 transition-colors"
        >
          What We Do
        </button>
        <button
          style={{ color: 'white' }}
          onClick={(e) => {
            e.stopPropagation();
            scrollToSection('portfolio');
          }}
          className="block text-white !text-white text-3xl lg:text-5xl font-bold mb-6 hover:text-purple-400 transition-colors"
        >
          Portfolio
        </button>
        <button
          style={{ color: 'white' }}
          onClick={(e) => {
            e.stopPropagation();
            scrollToSection('insights');
          }}
          className="block text-white !text-white text-3xl lg:text-5xl font-bold mb-6 hover:text-purple-400 transition-colors"
        >
          Insights
        </button>
        <button
          style={{ color: 'white' }}
          onClick={(e) => {
            e.stopPropagation();
            scrollToSection('careers');
          }}
          className="block text-white !text-white text-3xl lg:text-5xl font-bold mb-6 hover:text-purple-400 transition-colors"
        >
          Careers
        </button>
        <button
          style={{ color: 'white' }}
          onClick={(e) => {
            e.stopPropagation();
            scrollToSection('contact');
          }}
          className="block text-white !text-white text-3xl lg:text-5xl font-bold hover:text-purple-400 transition-colors"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default MobileMenu;
