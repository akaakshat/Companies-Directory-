import React from 'react';
import { Company } from '../types/company';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Building2, MapPin, Users, DollarSign, Calendar } from 'lucide-react';

interface CompanyCardProps {
  company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="size-5" />
            {company.name}
          </CardTitle>
          <Badge variant={company.status === 'Active' ? 'default' : 'secondary'}>
            {company.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="size-4" />
          <span className="text-sm">{company.location}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Building2 className="size-4" />
          <span className="text-sm">{company.industry}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Users className="size-4" />
          <span className="text-sm">{company.employees.toLocaleString()} employees</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <DollarSign className="size-4" />
          <span className="text-sm">{company.revenue} revenue</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="size-4" />
          <span className="text-sm">Founded in {company.founded}</span>
        </div>
      </CardContent>
    </Card>
  );
}
