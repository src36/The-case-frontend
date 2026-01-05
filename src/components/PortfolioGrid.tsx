import { useAppSelector } from '../redux/hooks';
import { selectFilteredData, selectGroupedData } from '../redux/portfolioSlice';
import ProjectCard from './ProjectCard';
import SidebarItem from './SidebarItem';

const PortfolioGrid = () => {
  const { viewMode } = useAppSelector((state) => state.portfolio);
  const filteredData = useAppSelector(selectFilteredData);
  const groupedData = useAppSelector(selectGroupedData);

  if (viewMode === 'grid') {
    // Grid View - Group by category
    return (
      <div className="space-y-12">
        {Object.entries(groupedData).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((item) => (
                <ProjectCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // List View - Simple list
  return (
    <div className="space-y-4">
      {filteredData.map((item) => (
        <SidebarItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default PortfolioGrid;
