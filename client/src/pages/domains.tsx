import { useState } from "react";
import { useLocation } from "wouter";
import DomainCard from "@/components/DomainCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { FolderOpen } from "lucide-react";

// TODO: remove mock data - replace with real API call
const mockDomains = [
  {
    id: "domain1",
    name: "Finance Domain",
    description: "All financial data products and assets including transaction records, budgets, financial reports, and revenue analytics."
  },
  {
    id: "domain2",
    name: "HR Domain",
    description: "Human Resources and Employee data assets including employee records, performance reviews, and organizational structure."
  },
  {
    id: "domain3",
    name: "Sales Domain",
    description: "Sales and customer relationship data including pipeline metrics, customer interactions, and deal tracking."
  },
  {
    id: "domain4",
    name: "Operations Domain",
    description: "Operational data products covering supply chain, inventory management, and process optimization metrics."
  },
  {
    id: "domain5",
    name: "Marketing Domain",
    description: "Marketing analytics and campaign data including customer segments, campaign performance, and market research."
  },
  {
    id: "domain6",
    name: "IT Domain",
    description: "Information Technology assets including infrastructure metrics, application performance, and service desk data."
  }
];

export default function DomainsPage() {
  const [, setLocation] = useLocation();
  const [isLoading] = useState(false); // TODO: set to true when fetching from API
  const domains = mockDomains; // TODO: replace with data from API

  const handleViewProducts = (domainId: string) => {
    setLocation(`/data-products/${domainId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-semibold" data-testid="text-page-title">
            Governance Domains
          </h1>
          <p className="text-muted-foreground mt-2">
            Explore and manage data products across organizational domains
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <LoadingSpinner message="Loading domains..." />
        ) : domains.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No domains found"
            description="There are no governance domains available at this time."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((domain) => (
              <DomainCard
                key={domain.id}
                id={domain.id}
                name={domain.name}
                description={domain.description}
                onViewProducts={handleViewProducts}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
