export interface Company {
  id: number;
  name: string;
  location: string;
  industry: string;
  employees: number;
  revenue: string;
  founded: number;
  status: 'Active' | 'Inactive';
}

export interface CompanyFilters {
  search: string;
  location: string;
  industry: string;
  status: string;
}
