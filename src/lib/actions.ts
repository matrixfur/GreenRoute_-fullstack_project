'use server';

import { getOptimizationSuggestions } from '@/ai/flows/optimization-suggestions';
import { mockDrivers, mockOrders, mockRoutes } from './data';
import { runSimulation } from './simulation';
import type { SimulationResult } from './types';

export interface FullSimulationResponse {
  simulationResult: SimulationResult;
  aiSuggestions: string | null;
}

export async function runSimulationAndGetSuggestions(
  driversToUse: number
): Promise<FullSimulationResponse> {
  try {
    const simulationResult = runSimulation(mockDrivers, mockOrders, mockRoutes, { driversToUse });

    const companyRules = `
      - Reallocate orders to drivers evenly.
      - Drivers working > 8 hours the previous day are 30% slower.
      - ₹50 penalty for late delivery (>10 min delay).
      - 10% bonus for orders > ₹1000 delivered on time.
      - Fuel cost = ₹5/km (+₹2 if traffic is High).
    `;

    const aiResponse = await getOptimizationSuggestions({
      simulationResults: JSON.stringify(simulationResult, null, 2),
      companyRules: companyRules,
    });

    return {
      simulationResult,
      aiSuggestions: aiResponse.suggestions,
    };
  } catch (error) {
    console.error('Error in simulation or AI suggestion:', error);
    // Gracefully handle AI errors by running the simulation anyway
    const simulationResult = runSimulation(mockDrivers, mockOrders, mockRoutes, { driversToUse });
    return {
      simulationResult,
      aiSuggestions: 'Could not generate AI suggestions at this time. Please try again later.',
    };
  }
}
