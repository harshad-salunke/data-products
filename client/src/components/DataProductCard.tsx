import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface DataProductCardProps {
  id: string;
  name: string;
  description: string;
}

export default function DataProductCard({ id, name, description }: DataProductCardProps) {
  return (
    <Card className="hover-elevate transition-shadow duration-200 h-full" data-testid={`card-product-${id}`}>
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-md bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl font-semibold" data-testid={`text-product-name-${id}`}>
              {name}
            </CardTitle>
            <CardDescription className="text-base mt-2 line-clamp-3" data-testid={`text-product-description-${id}`}>
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}
