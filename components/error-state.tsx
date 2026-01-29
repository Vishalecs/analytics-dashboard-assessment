'use client';

/**
 * Error State Component
 * Displays error message when data loading fails
 */

import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  error: string;
}

export default function ErrorState({ error }: ErrorStateProps) {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="relative w-full max-w-md space-y-6 animate-slide-in-up">
        <div className="rounded-lg border border-red-600/50 bg-red-900/20 p-8 shadow-lg shadow-red-500/20">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-red-600/30 border border-red-600/50">
                <AlertCircle className="h-6 w-6 text-red-500" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-400">Error Loading Data</h3>
              <p className="mt-2 text-sm text-red-300/90">{error}</p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleRetry}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition-all duration-300 ease-out shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50"
        >
          Try Again
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          If the error persists, please check your internet connection and try
          again.
        </p>
      </div>
    </div>
  );
}
