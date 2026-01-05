import type { PortfolioItem } from '../data/portfolioData';

interface SidebarItemProps {
  item: PortfolioItem;
}

const SidebarItem = ({ item }: SidebarItemProps) => {
  return (
    <div className="p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors animate-on-scroll">
      <p className="text-sm font-semibold text-purple-600 mb-1">{item.client}</p>
      <p className="text-gray-900 font-medium mb-2">{item.title}</p>
      <div className="flex items-center justify-between text-xs text-gray-500">
        {item.industry && <span>{item.industry}</span>}
        {item.category && <span>{item.category}</span>}
      </div>
    </div>
  );
};

export default SidebarItem;
