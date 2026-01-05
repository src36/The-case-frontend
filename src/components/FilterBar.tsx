import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setSelectedIndustry, setSelectedCategory, setViewMode, clearFilters } from '../redux/portfolioSlice';
import { INDUSTRIES, CATEGORIES } from '../data/portfolioData';

const FilterBar = () => {
  const dispatch = useAppDispatch();
  const { selectedIndustry, selectedCategory, viewMode } = useAppSelector((state) => state.portfolio);

  return (
    <div className="mb-8 space-y-4">
      {/* View Mode Toggle */}
      <div className="flex justify-end space-x-2">
        <button
          onClick={() => dispatch(setViewMode('grid'))}
          className={`px-4 py-2 rounded transition-colors ${
            viewMode === 'grid' ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          Grid View
        </button>
        <button
          onClick={() => dispatch(setViewMode('list'))}
          className={`px-4 py-2 rounded transition-colors ${
            viewMode === 'list' ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          List View
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
          <select
            value={selectedIndustry}
            onChange={(e) => dispatch(setSelectedIndustry(e.target.value))}
            className="w-full md:w-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          >
            <option value="All">All Industries</option>
            {INDUSTRIES.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
            className="w-full md:w-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={() => dispatch(clearFilters())}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
