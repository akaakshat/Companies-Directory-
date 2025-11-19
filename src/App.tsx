import React, { useState, useEffect } from 'react';
import { Company, CompanyFilters } from './types/company';
import { fetchCompanies, getFilterOptions } from './services/companyApi';
import { FilterControls } from './components/FiltersControls';
import { CompanyTable } from './components/CompanyTable';
import { CompanyCard } from './components/CompanyCard';
import { Button } from './components/ui/button';
import { Alert, AlertDescription } from './components/ui/alert';
import { LayoutGrid, LayoutList, RefreshCw, AlertCircle } from 'lucide-react';

export default function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<Company[]>([]);
  const [filters, setFilters] = useState<CompanyFilters>({
    search: '',
    location: '',
    industry: '',
    status: ''
  });
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterOptions, setFilterOptions] = useState({
    locations: [] as string[],
    industries: [] as string[],
    statuses: [] as string[]
  });

  // Fetch companies on mount
  useEffect(() => {
    loadCompanies();
  }, []);

  // Apply filters whenever companies or filters change
  useEffect(() => {
    applyFilters();
  }, [companies, filters]);

  const loadCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCompanies();
      setCompanies(data);
      const options = getFilterOptions(data);
      setFilterOptions(options);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = companies;

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Location filter
    if (filters.location && filters.location !== 'all') {
      filtered = filtered.filter(company => company.location === filters.location);
    }

    // Industry filter
    if (filters.industry && filters.industry !== 'all') {
      filtered = filtered.filter(company => company.industry === filters.industry);
    }

    // Status filter
    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(company => company.status === filters.status);
    }

    setFilteredCompanies(filtered);
  };

  const handleRetry = () => {
    loadCompanies();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Company Directory</h1>
          <p className="text-gray-600">
            Browse and filter through our comprehensive database of companies
          </p>
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="size-4" />
            <AlertDescription className="flex items-center justify-between">
              <span>{error}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRetry}
                className="ml-4"
              >
                <RefreshCw className="size-4 mr-2" />
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Filters */}
        {!error && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <FilterControls
              filters={filters}
              onFilterChange={setFilters}
              locations={filterOptions.locations}
              industries={filterOptions.industries}
              statuses={filterOptions.statuses}
            />
          </div>
        )}

        {/* View Controls */}
        {!error && (
          <div className="flex justify-between items-center mb-6">
            <div className="text-gray-600">
              Showing{' '}
              <span className="font-semibold text-gray-900">
                {loading ? '...' : filteredCompanies.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-gray-900">
                {loading ? '...' : companies.length}
              </span>{' '}
              companies
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                <LayoutList className="size-4 mr-2" />
                Table
              </Button>
              <Button
                variant={viewMode === 'cards' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('cards')}
              >
                <LayoutGrid className="size-4 mr-2" />
                Cards
              </Button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <RefreshCw className="size-12 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600">Loading companies...</p>
          </div>
        )}

        {/* Company Display */}
        {!loading && !error && (
          <>
            {viewMode === 'table' ? (
              <CompanyTable companies={filteredCompanies} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCompanies.length === 0 ? (
                  <div className="col-span-full text-center py-16 text-gray-500">
                    No companies found matching your criteria
                  </div>
                ) : (
                  filteredCompanies.map((company) => (
                    <CompanyCard key={company.id} company={company} />
                  ))
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
