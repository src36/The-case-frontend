export interface PortfolioItem {
  id: number;
  section: string;
  type: string;
  client: string;
  title: string;
  img?: string;
  isLarge?: boolean;
  industry?: string;
  category?: string;
}

export const PORTFOLIO_DATA: PortfolioItem[] = [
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

export const INDUSTRIES = Array.from(new Set(PORTFOLIO_DATA.map(item => item.industry).filter(Boolean))).sort();
export const CATEGORIES = Array.from(new Set(PORTFOLIO_DATA.map(item => item.category).filter(Boolean))).sort();

export const CLIENT_LOGOS = [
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
