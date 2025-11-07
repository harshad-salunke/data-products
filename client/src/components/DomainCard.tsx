import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface DomainCardProps {
  id: string;
  name: string;
  description: string;
  onViewProducts: (domainId: string) => void;
}

export default function DomainCard({ id, name, description, onViewProducts }: DomainCardProps) {
  return (
    <Card className="hover-elevate transition-shadow duration-200 flex flex-col h-full" data-testid={`card-domain-${id}`}>
      <CardHeader className="flex-1">
        <CardTitle className="text-xl font-semibold" data-testid={`text-domain-name-${id}`}>
          {name}
        </CardTitle>
        <CardDescription className="text-base line-clamp-3" data-testid={`text-domain-description-${id}`}>
          {description}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button 
          onClick={() => onViewProducts(id)} 
          className="w-full sm:w-auto"
          data-testid={`button-view-products-${id}`}
        >
          View Data Products
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
