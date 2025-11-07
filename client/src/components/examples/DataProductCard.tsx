import DataProductCard from '../DataProductCard';

export default function DataProductCardExample() {
  return (
    <div className="w-full max-w-sm">
      <DataProductCard
        id="dp1"
        name="Customer Master Data"
        description="Centralized customer profile information including contact details, preferences, and account history."
      />
    </div>
  );
}
