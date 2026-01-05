import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export interface PortfolioState {
  selectedIndustry: string;
  selectedCategory: string;
  viewMode: 'grid' | 'list';
  isMenuOpen: boolean;
  scrolled: boolean;
}

const initialState: PortfolioState = {
  selectedIndustry: '',
  selectedCategory: '',
  viewMode: 'grid',
  isMenuOpen: false,
  scrolled: false,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setSelectedIndustry: (state, action: PayloadAction<string>) => {
      state.selectedIndustry = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setViewMode: (state, action: PayloadAction<'grid' | 'list'>) => {
      state.viewMode = action.payload;
    },
    setIsMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMenuOpen = action.payload;
    },
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    setScrolled: (state, action: PayloadAction<boolean>) => {
      state.scrolled = action.payload;
    },
    clearFilters: (state) => {
      state.selectedIndustry = '';
      state.selectedCategory = '';
    },
  },
});

export const {
  setSelectedIndustry,
  setSelectedCategory,
  setViewMode,
  setIsMenuOpen,
  toggleMenu,
  setScrolled,
  clearFilters,
} = portfolioSlice.actions;

export default portfolioSlice.reducer;

// Selectors
export const selectFilteredData = (state: { portfolio: PortfolioState }) => {
  const { selectedIndustry, selectedCategory } = state.portfolio;
  return PORTFOLIO_DATA.filter(item => {
    const matchesIndustry = !selectedIndustry || item.industry === selectedIndustry;
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesIndustry && matchesCategory;
  });
};

export const selectGroupedData = (state: { portfolio: PortfolioState }) => {
  const filteredData = selectFilteredData(state);
  const CATEGORIES = Array.from(new Set(PORTFOLIO_DATA.map(item => item.category).filter(Boolean))).sort();
  
  return CATEGORIES.reduce((acc, category) => {
    const items = filteredData.filter(item => item.category === category);
    if (items.length > 0 && category) {
      acc[category] = items;
    }
    return acc;
  }, {} as Record<string, typeof PORTFOLIO_DATA>);
};
