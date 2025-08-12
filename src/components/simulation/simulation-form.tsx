'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { Loader2, Bot } from 'lucide-react';
import { mockDrivers } from "@/lib/data";

interface SimulationFormProps {
  onRunSimulation: (driversToUse: number) => void;
  isLoading: boolean;
}

const availableDrivers = mockDrivers.filter(d => d.status === 'available').length;

export function SimulationForm({ onRunSimulation, isLoading }: SimulationFormProps) {
  const [driversToUse, setDriversToUse] = useState([Math.floor(availableDrivers / 2)]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRunSimulation(driversToUse[0]);
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="font-headline">Run New Simulation</CardTitle>
          <CardDescription>Adjust the parameters below to model a new logistics scenario.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="drivers">Number of Drivers to Deploy</Label>
              <span className="text-sm font-medium text-primary">{driversToUse[0]} of {availableDrivers} available</span>
            </div>
            <Slider
              id="drivers"
              min={1}
              max={availableDrivers}
              step={1}
              value={driversToUse}
              onValueChange={setDriversToUse}
              disabled={isLoading}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Analyzing...' : 'Run Analysis'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
