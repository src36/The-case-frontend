import FilterBar from './FilterBar';
import PortfolioGrid from './PortfolioGrid';

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-12">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12 animate-on-scroll">
          Our Portfolio
        </h2>
        <FilterBar />
        <PortfolioGrid />
      </div>
    </section>
  );
};

export default PortfolioSection;
