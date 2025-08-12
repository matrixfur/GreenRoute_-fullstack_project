import { SimulationClientPage } from "@/components/simulation/simulation-client-page";

export default function SimulationPage() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Logistics Simulation & AI Optimization
        </h1>
        <p className="text-muted-foreground">
          Model scenarios and get AI-powered suggestions to improve efficiency.
        </p>
      </div>
      <SimulationClientPage />
    </div>
  );
}
