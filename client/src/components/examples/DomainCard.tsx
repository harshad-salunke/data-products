import DomainCard from '../DomainCard';

export default function DomainCardExample() {
  return (
    <div className="w-full max-w-sm">
      <DomainCard
        id="domain1"
        name="Finance Domain"
        description="All financial data products and assets including transaction records, budgets, and financial reports."
        onViewProducts={(id) => console.log('View products for domain:', id)}
      />
    </div>
  );
}
