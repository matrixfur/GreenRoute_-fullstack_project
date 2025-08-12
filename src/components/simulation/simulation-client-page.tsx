'use client';
import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import type { FullSimulationResponse } from '@/lib/actions';
import { runSimulationAndGetSuggestions } from '@/lib/actions';
import { SimulationForm } from './simulation-form';
import { SimulationResults } from './simulation-results';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot } from 'lucide-react';

export function SimulationClientPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<FullSimulationResponse | null>(null);
  const { toast } = useToast();

  const handleRunSimulation = async (driversToUse: number) => {
    setIsLoading(true);
    setResults(null);
    try {
      const response = await runSimulationAndGetSuggestions(driversToUse);
      setResults(response);
      toast({
        title: "Simulation Complete",
        description: "Results and AI suggestions are now available.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to run simulation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <div className="sticky top-8">
         <SimulationForm onRunSimulation={handleRunSimulation} isLoading={isLoading} />
        </div>
      </div>
      <div className="lg:col-span-2">
        {results ? (
          <SimulationResults results={results} />
        ) : (
          <Card className="flex flex-col items-center justify-center text-center h-96 border-dashed">
            <CardHeader>
              <div className="mx-auto bg-secondary p-3 rounded-full">
                <Bot className="h-12 w-12 text-muted-foreground" />
              </div>
              <CardTitle className="font-headline mt-4">Ready to Optimize?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {isLoading ? 'Running simulation and generating AI insights...' : 'Configure your simulation on the left and click "Run Analysis" to see the results here.'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
