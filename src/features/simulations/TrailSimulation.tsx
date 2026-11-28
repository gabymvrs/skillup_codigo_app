import { AnimalCellSimulation } from "./AnimalCellSimulation";
import { ElectricCircuitSimulation } from "./ElectricCircuitSimulation";
import { LogicGatesSimulation } from "./LogicGatesSimulation";
import { SolarSystemSimulation } from "./SolarSystemSimulation";
import type { SimulationId } from "./catalog";

const simulationByModule: Readonly<Record<string, SimulationId>> = {
  "00000000-0000-4000-8000-000000000302": "portas-logicas",
  "00000000-0000-4000-8000-000000000332": "portas-logicas",
  "00000000-0000-4000-8000-000000000333": "portas-logicas",
  "00000000-0000-4000-8000-000000000334": "portas-logicas",
  "00000000-0000-4000-8000-000000000335": "portas-logicas",
  "00000000-0000-4000-8000-000000000336": "portas-logicas",
  "00000000-0000-4000-8000-000000000337": "portas-logicas",
  "00000000-0000-4000-8000-000000003030": "circuito-eletrico",
  "00000000-0000-4000-8000-000000003031": "circuito-eletrico",
  "00000000-0000-4000-8000-000000003032": "circuito-eletrico",
  "00000000-0000-4000-8000-000000003060": "celula-animal",
  "00000000-0000-4000-8000-000000004015": "celula-animal",
  "00000000-0000-4000-8000-000000003071": "sistema-solar",
  "00000000-0000-4000-8000-000000004017": "sistema-solar",
};

export function simulationForModule(moduleId: string) {
  return simulationByModule[moduleId];
}

export function TrailSimulation({ moduleId }: { moduleId: string }) {
  const simulationId = simulationForModule(moduleId);
  if (!simulationId) return null;

  return (
    <section
      className="lesson-embedded-simulation"
      aria-label="Simulação interativa da trilha"
    >
      <div className="lesson-embedded-simulation-heading">
        <span>Laboratório interativo</span>
        <p>
          Teste o conceito no modelo antes de registrar sua análise abaixo.
        </p>
      </div>
      {simulationId === "portas-logicas" ? (
        <LogicGatesSimulation />
      ) : simulationId === "sistema-solar" ? (
        <SolarSystemSimulation />
      ) : simulationId === "celula-animal" ? (
        <AnimalCellSimulation />
      ) : (
        <ElectricCircuitSimulation />
      )}
    </section>
  );
}
