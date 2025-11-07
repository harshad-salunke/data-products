import EmptyState from '../EmptyState';
import { FolderOpen } from 'lucide-react';

export default function EmptyStateExample() {
  return (
    <EmptyState 
      icon={FolderOpen}
      title="No domains found"
      description="There are no governance domains available at this time."
    />
  );
}
