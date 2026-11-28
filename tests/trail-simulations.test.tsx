import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  simulationForModule,
  TrailSimulation,
} from "../src/features/simulations/TrailSimulation";

describe("Trail simulations", () => {
  it.each([
    ["00000000-0000-4000-8000-000000000302", "portas-logicas"],
    ["00000000-0000-4000-8000-000000003030", "circuito-eletrico"],
    ["00000000-0000-4000-8000-000000003060", "celula-animal"],
    ["00000000-0000-4000-8000-000000003071", "sistema-solar"],
  ])("maps module %s to %s", (moduleId, simulationId) => {
    expect(simulationForModule(moduleId)).toBe(simulationId);
  });

  it("renders the matching interactive simulation inside a trail", () => {
    render(
      <TrailSimulation moduleId="00000000-0000-4000-8000-000000003060" />,
    );

    expect(
      screen.getByRole("region", { name: "Simulação interativa da trilha" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Explore a célula animal" }),
    ).toBeVisible();
  });

  it("does not force an unrelated simulation into other lessons", () => {
    const { container } = render(
      <TrailSimulation moduleId="00000000-0000-4000-8000-000000003050" />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
