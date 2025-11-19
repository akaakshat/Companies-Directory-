import { Company } from '../types/company';

// Mock company data
const mockCompanies: Company[] = [
  {
    id: 1,
    name: 'TechCorp Solutions',
    location: 'San Francisco, CA',
    industry: 'Technology',
    employees: 250,
    revenue: '$50M',
    founded: 2015,
    status: 'Active'
  },
  {
    id: 2,
    name: 'Global Finance Group',
    location: 'New York, NY',
    industry: 'Finance',
    employees: 500,
    revenue: '$120M',
    founded: 2010,
    status: 'Active'
  },
  {
    id: 3,
    name: 'HealthTech Innovations',
    location: 'Boston, MA',
    industry: 'Healthcare',
    employees: 180,
    revenue: '$35M',
    founded: 2018,
    status: 'Active'
  },
  {
    id: 4,
    name: 'EduLearn Platform',
    location: 'Austin, TX',
    industry: 'Education',
    employees: 120,
    revenue: '$15M',
    founded: 2019,
    status: 'Active'
  },
  {
    id: 5,
    name: 'RetailPro Systems',
    location: 'Seattle, WA',
    industry: 'Retail',
    employees: 350,
    revenue: '$80M',
    founded: 2012,
    status: 'Inactive'
  },
  {
    id: 6,
    name: 'CloudNet Services',
    location: 'San Francisco, CA',
    industry: 'Technology',
    employees: 420,
    revenue: '$95M',
    founded: 2014,
    status: 'Active'
  },
  {
    id: 7,
    name: 'Manufacturing Plus',
    location: 'Detroit, MI',
    industry: 'Manufacturing',
    employees: 600,
    revenue: '$150M',
    founded: 2008,
    status: 'Active'
  },
  {
    id: 8,
    name: 'GreenEnergy Corp',
    location: 'Denver, CO',
    industry: 'Energy',
    employees: 280,
    revenue: '$60M',
    founded: 2016,
    status: 'Active'
  },
  {
    id: 9,
    name: 'MediaWorks Studios',
    location: 'Los Angeles, CA',
    industry: 'Media',
    employees: 150,
    revenue: '$25M',
    founded: 2017,
    status: 'Active'
  },
  {
    id: 10,
    name: 'FoodChain Logistics',
    location: 'Chicago, IL',
    industry: 'Logistics',
    employees: 380,
    revenue: '$70M',
    founded: 2013,
    status: 'Inactive'
  },
  {
    id: 11,
    name: 'FinTech Ventures',
    location: 'New York, NY',
    industry: 'Finance',
    employees: 220,
    revenue: '$45M',
    founded: 2020,
    status: 'Active'
  },
  {
    id: 12,
    name: 'BioMed Research Inc',
    location: 'Boston, MA',
    industry: 'Healthcare',
    employees: 310,
    revenue: '$85M',
    founded: 2011,
    status: 'Active'
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API function to fetch companies
export const fetchCompanies = async (): Promise<Company[]> => {
  await delay(1000); // Simulate network delay
  
  // Simulate occasional error (10% chance)
  if (Math.random() < 0.1) {
    throw new Error('Failed to fetch companies. Please try again.');
  }
  
  return mockCompanies;
};

// Get unique values for filter options
export const getFilterOptions = (companies: Company[]) => {
  const locations = Array.from(new Set(companies.map(c => c.location))).sort();
  const industries = Array.from(new Set(companies.map(c => c.industry))).sort();
  const statuses = Array.from(new Set(companies.map(c => c.status))).sort();
  
  return { locations, industries, statuses };
};
