import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface QueryStateProps {
  isLoading: boolean;
  error: Error | null;
  isEmpty?: boolean;
  onRetry?: () => void;
  loadingComponent?: React.ReactNode;
  emptyComponent?: React.ReactNode;
  children: React.ReactNode;
}

export function QueryState({
  isLoading,
  error,
  isEmpty = false,
  onRetry,
  loadingComponent,
  emptyComponent,
  children,
}: QueryStateProps) {
  if (isLoading) {
    return <>{loadingComponent || <DefaultLoading />}</>;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Unable to load data</AlertTitle>
        <AlertDescription className="mt-2">
          <p className="mb-3">We're having trouble connecting to the water quality database. Please try again.</p>
          {onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  if (isEmpty) {
    return <>{emptyComponent || <DefaultEmpty />}</>;
  }

  return <>{children}</>;
}

function DefaultLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}

function DefaultEmpty() {
  return (
    <div className="text-center py-12">
      <p className="text-muted-foreground">No data available</p>
    </div>
  );
}
