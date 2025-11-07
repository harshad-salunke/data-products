import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import DataProductCard from "@/components/DataProductCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { ArrowLeft, FileText } from "lucide-react";

// TODO: remove mock data - replace with real API call
const mockDomainNames: Record<string, string> = {
  domain1: "Finance Domain",
  domain2: "HR Domain",
  domain3: "Sales Domain",
  domain4: "Operations Domain",
  domain5: "Marketing Domain",
  domain6: "IT Domain"
};

const mockDataProducts: Record<string, Array<{ id: string; name: string; description: string }>> = {
  domain1: [
    {
      id: "dp1",
      name: "Customer Master Data",
      description: "Centralized customer profile information including contact details, preferences, and account history."
    },
    {
      id: "dp2",
      name: "Sales Performance Metrics",
      description: "Monthly and quarterly sales KPIs including revenue, growth rates, and target achievement."
    },
    {
      id: "dp3",
      name: "Transaction Records",
      description: "Comprehensive financial transaction data with audit trails and reconciliation details."
    }
  ],
  domain2: [
    {
      id: "dp4",
      name: "Employee Directory",
      description: "Complete employee information including roles, departments, and contact information."
    },
    {
      id: "dp5",
      name: "Performance Reviews",
      description: "Annual and quarterly performance evaluation data with goals and achievements."
    }
  ],
  domain3: [
    {
      id: "dp6",
      name: "Sales Pipeline",
      description: "Active deals and opportunities with stage tracking and probability scoring."
    },
    {
      id: "dp7",
      name: "Customer Engagement",
      description: "Customer interaction history across all touchpoints and channels."
    }
  ],
  domain4: [
    {
      id: "dp8",
      name: "Inventory Levels",
      description: "Real-time inventory tracking across all warehouses and distribution centers."
    }
  ],
  domain5: [
    {
      id: "dp9",
      name: "Campaign Analytics",
      description: "Marketing campaign performance metrics including reach, engagement, and ROI."
    }
  ],
  domain6: [
    {
      id: "dp10",
      name: "Infrastructure Metrics",
      description: "System performance, uptime, and resource utilization across IT infrastructure."
    }
  ]
};

export default function DataProductsPage() {
  const [, params] = useRoute("/data-products/:domainId");
  const [, setLocation] = useLocation();
  const domainId = params?.domainId || "";
  const [isLoading] = useState(false); // TODO: set to true when fetching from API
  
  // TODO: replace with real API call
  const domainName = mockDomainNames[domainId] || "Unknown Domain";
  const products = mockDataProducts[domainId] || [];

  const handleBack = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="mb-4"
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Domains
          </Button>
          <h1 className="text-3xl font-semibold" data-testid="text-page-title">
            {domainName}
          </h1>
          <p className="text-muted-foreground mt-2">
            Data products and assets for this domain
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <LoadingSpinner message="Loading data products..." />
        ) : products.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No data products found"
            description="There are no data products available for this domain."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <DataProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
