import { describe, it, expect } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../src/state/AuthContext";
import { AppRoutes } from "../src/App";
import { questions, tracks, modules, id } from "../src/data/catalog";
import { activityType, activityKind } from "../src/services/activities";
import { evaluateDemo } from "../src/services/learning";
import { ActivityRenderer } from "../src/components/ActivityRenderer";
import { initialAnswer } from "../src/components/ExerciseFields";
import { createDemo } from "../src/data/demo";
import { DEMO_KEY } from "../src/services/repository";
import { guidedTheories } from "../src/lib/guidedLearning";
import { demoPlans } from "../src/services/lessonJourney";
function app(path: string) {
  sessionStorage.setItem("skillup.demo.role", "estudante");
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </MemoryRouter>,
  );
}
describe("Activities selected by pedagogical type", () => {
  it("never adds code to unrelated tracks and retains non-code lessons within programming courses", () => {
    for (const track of tracks) {
      const qs = modules
        .filter((m) => m.track_id === track.id)
        .flatMap((m) =>
          (
            demoPlans.find((p) => p.module_id === m.id)?.question_ids || [
              m.question_id,
            ]
          ).map((qid) => questions.find((q) => q.id === qid)),
        )
        .filter((q) => q !== undefined);
      if (
        ![
          "Desenvolvimento Web",
          "Python: primeiros programas",
          "JavaScript: lógica e prática",
        ].includes(track.title)
      )
        expect(qs.every((q) => activityType(q) !== "code_practice")).toBe(true);
      else {
        expect(qs.some((q) => activityType(q) === "code_practice")).toBe(true);
        expect(qs.some((q) => activityType(q) !== "code_practice")).toBe(true);
      }
    }
    expect(questions.every((q) => Boolean(q.activity_type))).toBe(true);
  });
  it("uses activity_type even without the legacy kind", () => {
    const q = {
      ...questions.find((q) => q.id === id(12003))!,
      kind: undefined,
    };
    expect(activityKind(q)).toBe("ordering");
    render(
      <ActivityRenderer
        q={q}
        value={initialAnswer(q)}
        onChange={() => {}}
        disabled={false}
      />,
    );
    expect(screen.getAllByRole("button", { name: /Subir/ })).toHaveLength(4);
    expect(
      screen.queryByRole("textbox", { name: /Código/ }),
    ).not.toBeInTheDocument();
  });
  it.each([12007, 12009, 12015])(
    "renders an accessible domain image for activity %s without a code editor",
    (n) => {
      const q = questions.find((q) => q.id === id(n))!;
      render(
        <ActivityRenderer
          q={q}
          value={initialAnswer(q)}
          onChange={() => {}}
          disabled={false}
        />,
      );
      expect(screen.getByRole("img")).toHaveAttribute(
        "alt",
        q.payload!.imageAlt,
      );
      expect(
        screen.queryByRole("textbox", { name: /Código/ }),
      ).not.toBeInTheDocument();
    },
  );
  it("grades calculations, accepts decimal commas and rejects unit strings", () => {
    const q = questions.find((q) => q.id === id(12017))!;
    expect(evaluateDemo(q, "2,0")).toBe(true);
    expect(evaluateDemo(q, "4")).toBe(false);
    expect(evaluateDemo(q, "2 m/s")).toBe(false);
  });
  it("loads CodePractice only for an explicit code activity", async () => {
    const q = questions.find((q) => q.id === id(12002))!;
    const view = render(
      <ActivityRenderer
        q={questions[0]}
        value={-1}
        onChange={() => {}}
        disabled={false}
      />,
    );
    expect(
      screen.queryByRole("textbox", { name: "Código python" }),
    ).not.toBeInTheDocument();
    view.rerender(
      <ActivityRenderer
        q={q}
        value={initialAnswer(q)}
        onChange={() => {}}
        disabled={false}
      />,
    );
    expect(
      await screen.findByRole("textbox", { name: "Código python" }),
    ).toBeInTheDocument();
  });
  it("records feedback, XP and lesson completion for a non-code calculation", async () => {
    const demo = createDemo();
    for (const m of demo.modules.filter(
      (m) => m.track_id === id(2004) && m.id !== id(4011) && m.position < 3,
    ))
      demo.progress.push({
        id: crypto.randomUUID(),
        user_id: id(1),
        module_id: m.id,
        completed_at: new Date().toISOString(),
      });
    localStorage.setItem(DEMO_KEY, JSON.stringify(demo));
    const user = userEvent.setup();
    app(`/app/aprenda/trilhas/${id(2004)}`);
    await user.click(
      await screen.findByRole("button", {
        name: /Calcular estoque disponível/,
      }),
    );
    await user.click(
      await screen.findByRole("button", {
        name: /^(Começar|Continuar atividade|Ver resultado)$/,
      }),
    );
    for (const step of guidedTheories[id(4011)].steps.slice(1)) {
      await user.click(
        await screen.findByRole("button", { name: "Continuar teoria" }),
      );
      await screen.findByRole("heading", { name: step.title });
    }
    await user.click(
      await screen.findByRole("button", {
        name: "Pular teoria e ir para prática",
      }),
    );
    for (const answer of [
      "Sim, até a saída física",
      "65 unidades",
      "30 unidades",
      "Para não descontar a mesma unidade duas vezes",
    ]) {
      await user.click(await screen.findByRole("radio", { name: answer }));
      await user.click(
        screen.getByRole("button", { name: "Conferir resposta" }),
      );
      await user.click(
        await screen.findByRole("button", { name: "Próxima questão" }),
      );
    }
    await user.type(
      screen.getByRole("textbox", { name: "Resultado (unidades)" }),
      "31",
    );
    await user.click(screen.getByRole("button", { name: "Conferir resposta" }));
    await screen.findByText(/Revise a resposta e tente de novo/);
    await user.clear(
      screen.getByRole("textbox", { name: "Resultado (unidades)" }),
    );
    await user.type(
      screen.getByRole("textbox", { name: "Resultado (unidades)" }),
      "30",
    );
    await user.click(screen.getByRole("button", { name: "Conferir resposta" }));
    await user.click(
      await screen.findByRole("button", { name: "Continuar para a dinâmica" }),
    );
    await user.type(
      screen.getByRole("textbox", { name: "Sua entrega" }),
      "O saldo considera as entradas e saídas registradas. Vou verificar as unidades recebidas, os pedidos separados e o estoque final para conferir se o resultado está consistente.",
    );
    for (const box of screen.getAllByRole("checkbox")) await user.click(box);
    expect(
      screen.getByRole("button", { name: "Finalizar atividade" }),
    ).toBeDisabled();
    await user.click(screen.getByRole("button", { name: /1\/3.*Teoria/ }));
    for (let i = 0; i < 4; i++) {
      const continueTheory = screen.queryByRole("button", {
        name: "Continuar teoria",
      });
      if (!continueTheory) break;
      await user.click(continueTheory);
    }
    await user.click(
      screen.getByRole("button", { name: "Continuar para a prática" }),
    );
    await user.click(screen.getByRole("button", { name: /3\/3.*Dinâmica/ }));
    await user.click(
      screen.getByRole("button", { name: "Finalizar atividade" }),
    );
    await waitFor(() =>
      expect(
        JSON.parse(localStorage.getItem(DEMO_KEY)!).progress.some(
          (p: { module_id: string }) => p.module_id === id(4011),
        ),
      ).toBe(true),
    );
    expect(
      screen.getByRole("button", { name: /Organizar a expedição/ }),
    ).toBeEnabled();
  });
  it("presents dynamics as a practice card instead of a separate section", async () => {
    const user = userEvent.setup();
    app("/app/aprenda/pratica");
    await screen.findByRole("heading", { name: "Ações rápidas" });
    await user.click(screen.getByRole("button", { name: "Dinâmica" }));
    expect(
      screen.getByRole("heading", { name: "Dinâmicas interativas" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Portas lógicas" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Sistema Solar" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Célula animal" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Circuito elétrico" }),
    ).toBeVisible();
    const logicCard = screen
      .getByRole("heading", { name: "Portas lógicas" })
      .closest("section");
    expect(logicCard).not.toBeNull();
    await user.click(
      within(logicCard as HTMLElement).getByRole("button", {
        name: "Abrir dinâmica",
      }),
    );
    expect(screen.getByRole("dialog")).toHaveClass("modal-fullscreen");
    expect(document.documentElement).toHaveStyle({ overflow: "hidden" });
    expect(document.body).toHaveStyle({ overflow: "hidden" });
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "Distinguir as regras das portas AND, OR e NOT",
    );
    await user.click(
      screen.getByRole("button", { name: "Informações da dinâmica" }),
    );
    const information = screen.getByRole("dialog", {
      name: "Como funciona",
    });
    expect(information).toHaveFocus();
    await user.click(
      within(information).getByRole("button", { name: "Fechar informações" }),
    );
    expect(
      screen.getByRole("button", { name: "Informações da dinâmica" }),
    ).toHaveFocus();
    expect(screen.queryByText("Entrega obrigatória")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Falta concluir a parte obrigatória."),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar →" }));
    expect(
      within(screen.getByRole("dialog")).getByRole("heading", {
        name: "Prática experimental",
      }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar →" }));
    expect(
      screen.getByRole("heading", {
        name: "Qual porta só liga a saída quando as duas entradas estão ligadas?",
      }),
    ).toBeVisible();
    await user.click(
      screen.getByRole("button", { name: "Conferir e entregar →" }),
    );
    expect(
      screen.getByText("Falta concluir a parte obrigatória."),
    ).toBeVisible();
    expect(
      screen.queryByRole("region", { name: "Filtros da prática" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Dinâmica" })).toBeNull();
    expect(
      screen.queryByRole("link", { name: "Laboratório" }),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Fechar" }));
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });
});
