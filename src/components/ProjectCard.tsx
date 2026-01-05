import type { PortfolioItem } from '../data/portfolioData';

interface ProjectCardProps {
  item: PortfolioItem;
}

const ProjectCard = ({ item }: ProjectCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-on-scroll">
      {item.img && (
        <div className="h-48 overflow-hidden">
          <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
          {item.isLarge && (
            <span className="bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-semibold">
              Featured
            </span>
          )}
        </div>
        <p className="text-sm font-semibold text-purple-600 mb-2">{item.client}</p>
        <div className="flex items-center justify-between text-sm text-gray-500">
          {item.industry && <span className="font-medium">{item.industry}</span>}
          {item.category && <span>{item.category}</span>}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
