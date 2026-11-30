import {
  PracticeDashboard,
  usePracticeCompletions,
} from "../components/PracticeDashboard";
import {
  TrackIntroduction,
  trackIntroductions,
} from "../components/TrackIntroduction";
import { LessonLauncher } from "../components/LessonLauncher";
import { LessonSession } from "../components/LessonSession";
import { demoPlans } from "../services/lessonJourney";
import { activityType, activityLabels } from "../services/activities";
import { ActivityRenderer } from "../components/ActivityRenderer";
import {
  PracticeSession,
  type PracticeSet,
} from "../components/PracticeSession";
import { practiceSets } from "../data/catalog";
import {
  simulationCatalog,
  type SimulationCatalogItem,
} from "../features/simulations/catalog";
import { LogicGatesSimulation } from "../features/simulations/LogicGatesSimulation";
import { SolarSystemSimulation } from "../features/simulations/SolarSystemSimulation";
import { AnimalCellSimulation } from "../features/simulations/AnimalCellSimulation";
import { ElectricCircuitSimulation } from "../features/simulations/ElectricCircuitSimulation";
import { Steps } from "../components/ui/steps";
import { initialAnswer, answerReady } from "../components/ExerciseFields";
import type { ExerciseAnswer } from "../lib/types";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useData } from "../state/DataContext";
import { percent, matches, dateLabel, uid } from "../lib/utils";
import {
  ActionFeedback,
  ActionLink,
  Badge,
  Button,
  Card,
  Empty,
  Heading,
  Icon,
  Modal,
  Notice,
  ProgressBar,
  SearchField,
  SectionTitle,
  useAction,
} from "../components/ui";

const simulationQuizzes = {
  "portas-logicas": {
    question:
      "Qual porta só liga a saída quando as duas entradas estão ligadas?",
    options: ["AND", "OR", "NOT"],
    correct: 0,
    explanation: "A porta AND exige que as entradas A e B estejam ligadas.",
  },
  "sistema-solar": {
    question: "Qual planeta está mais próximo do Sol?",
    options: ["Terra", "Mercúrio", "Marte"],
    correct: 1,
    explanation: "Mercúrio é o primeiro planeta a partir do Sol.",
  },
  "celula-animal": {
    question: "Qual organela armazena o DNA e coordena atividades da célula?",
    options: ["Núcleo", "Lisossomo", "Ribossomo"],
    correct: 0,
    explanation:
      "O núcleo guarda o DNA e coordena muitas atividades celulares.",
  },
  "circuito-eletrico": {
    question: "O que acontece quando a chave deixa o circuito aberto?",
    options: [
      "A corrente aumenta",
      "A corrente é interrompida",
      "A tensão desaparece da fonte",
    ],
    correct: 1,
    explanation: "Com o caminho aberto, a corrente não consegue circular.",
  },
} as const;

const simulationHighlights = {
  "portas-logicas": [
    { symbol: "A · B", label: "AND" },
    { symbol: "A + B", label: "OR" },
    { symbol: "¬ A", label: "NOT" },
  ],
  "sistema-solar": [
    { symbol: "SOL", label: "Estrela" },
    { symbol: "1—8", label: "Planetas" },
    { symbol: "360°", label: "Órbitas" },
  ],
  "celula-animal": [
    { symbol: "DNA", label: "Núcleo" },
    { symbol: "ATP", label: "Energia" },
    { symbol: "RNA", label: "Proteínas" },
  ],
  "circuito-eletrico": [
    { symbol: "V", label: "Tensão" },
    { symbol: "Ω", label: "Resistência" },
    { symbol: "A", label: "Corrente" },
  ],
} as const;

function SimulationJourney({
  simulation,
}: {
  simulation: SimulationCatalogItem;
}) {
  const [step, setStep] = useState(0),
    [answer, setAnswer] = useState<number | null>(null),
    [checked, setChecked] = useState(false),
    [submitted, setSubmitted] = useState(false),
    [missingRequired, setMissingRequired] = useState(false),
    [infoOpen, setInfoOpen] = useState(false);
  const infoButtonRef = useRef<HTMLButtonElement>(null);
  const infoPanelRef = useRef<HTMLElement>(null);
  const quiz = simulationQuizzes[simulation.id];
  const highlights = simulationHighlights[simulation.id];
  const steps = ["Introdução", "Prática experimental", "Fixação"];
  useEffect(() => {
    if (!infoOpen) return;
    const previousFocus = document.activeElement;
    infoPanelRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInfoOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus();
    };
  }, [infoOpen]);
  return (
    <div className="simulation-journey">
      <button
        type="button"
        ref={infoButtonRef}
        className="simulation-info-button"
        aria-label="Informações da dinâmica"
        aria-expanded={infoOpen}
        aria-controls="simulation-information"
        onClick={() => setInfoOpen((open) => !open)}
      >
        <Icon name="info" size={24} />
      </button>
      <div className="simulation-progress-region">
        <Steps
          className="simulation-steps"
          aria-label="Etapas da dinâmica"
          items={steps.map((title, index) => ({
            title,
            status:
              submitted && index === 2 ? ("complete" as const) : undefined,
          }))}
          current={step}
          clickable
          onStepChange={(nextStep) => {
            setStep(nextStep);
            setMissingRequired(false);
          }}
        />
      </div>
      {missingRequired && (
        <Notice tone="warning">
          <strong>Falta concluir a parte obrigatória.</strong> Escolha uma
          resposta na fixação antes de entregar.
        </Notice>
      )}
      {infoOpen && (
        <div
          className="simulation-information-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setInfoOpen(false);
          }}
        >
          <aside
            id="simulation-information"
            ref={infoPanelRef}
            className="simulation-information"
            role="dialog"
            aria-modal="true"
            aria-labelledby="simulation-information-title"
            tabIndex={-1}
          >
            <button
              type="button"
              className="simulation-information-close"
              aria-label="Fechar informações"
              onClick={() => setInfoOpen(false)}
            >
              <Icon name="x" size={20} />
            </button>
            <div>
              <div className="simulation-information-label">
                <span className="simulation-information-icon" aria-hidden>
                  <Icon name="info" size={20} />
                </span>
                <span className="simulation-information-kicker">
                  Sobre a dinâmica
                </span>
              </div>
              <h3 id="simulation-information-title">Como funciona</h3>
              <p>
                Veja a introdução, faça a experiência e acerte a questão de
                fixação para entregar a atividade.
              </p>
            </div>
            <ActionLink
              to="/app/aprenda/suporte"
              icon="message"
              variant="secondary"
            >
              Tirar dúvida com o agente IA
            </ActionLink>
          </aside>
        </div>
      )}
      <div className="simulation-journey-actions">
        <Button
          variant="outline"
          disabled={step === 0}
          onClick={() => {
            setStep(step - 1);
            setMissingRequired(false);
          }}
        >
          ← Voltar
        </Button>
        {step < 2 ? (
          <Button
            onClick={() => {
              setStep(step + 1);
              setMissingRequired(false);
            }}
          >
            Continuar →
          </Button>
        ) : (
          <Button
            disabled={submitted}
            onClick={() => {
              if (answer === null) {
                setMissingRequired(true);
                return;
              }
              setMissingRequired(false);
              setChecked(true);
              if (answer === quiz.correct) setSubmitted(true);
            }}
          >
            {submitted ? "Entregue ✓" : "Conferir e entregar →"}
          </Button>
        )}
      </div>
      <section
        className="simulation-stage"
        aria-labelledby={`simulation-step-${step}`}
      >
        {step === 0 && (
          <div className="simulation-introduction">
            <Badge>
              <Icon name={simulation.icon} size={18} /> {simulation.subject}
            </Badge>
            <h3 id="simulation-step-0">{simulation.title}</h3>
            <p className="simulation-introduction-lead">
              {simulation.description}
            </p>
            <div
              className="simulation-highlights"
              aria-label="Conceitos principais"
            >
              {highlights.map((item) => (
                <div className="simulation-highlight" key={item.label}>
                  <strong>{item.symbol}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <div className="simulation-objective">
              <Icon name="award" size={40} />
              <div>
                <h4>Objetivo</h4>
                <ul className="simulation-goals">
                  {simulation.learningGoals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="simulation-experiment">
            <h3 id="simulation-step-1" className="sr-only">
              Prática experimental
            </h3>
            {simulation.id === "portas-logicas" ? (
              <LogicGatesSimulation />
            ) : simulation.id === "sistema-solar" ? (
              <SolarSystemSimulation />
            ) : simulation.id === "celula-animal" ? (
              <AnimalCellSimulation />
            ) : (
              <ElectricCircuitSimulation />
            )}
          </div>
        )}
        {step === 2 && (
          <div className="simulation-quiz stack">
            <div>
              <Badge>Mini-exercício</Badge>
              <h3 id="simulation-step-2">{quiz.question}</h3>
            </div>
            <fieldset>
              <legend className="sr-only">Escolha uma resposta</legend>
              {quiz.options.map((option, index) => (
                <label className="answer-option" key={option}>
                  <input
                    type="radio"
                    name={`simulation-quiz-${simulation.id}`}
                    checked={answer === index}
                    onChange={() => {
                      setAnswer(index);
                      setChecked(false);
                      setSubmitted(false);
                      setMissingRequired(false);
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </fieldset>
            {(checked || submitted) && answer !== null && (
              <Notice tone={submitted ? "success" : "error"}>
                <strong>
                  {submitted ? "Atividade entregue!" : "Quase lá."}
                </strong>{" "}
                {quiz.explanation}
              </Notice>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
export function Tracks({ embedded = false }: { embedded?: boolean }) {
  const auth = useAuth(),
    { data } = useData(),
    [query, setQuery] = useState(""),
    [creating, setCreating] = useState(false);
  const tracks = data.tracks.filter((t) =>
    matches(query, t.title, t.skills.join(" ")),
  );
  return (
    <div className="stack">
      <Heading
        level={embedded ? 2 : 1}
        title={
          auth.role === "recrutador"
            ? "Consultar trilhas"
            : "Trilhas de aprendizagem"
        }
        action={
          ["docente", "instituicao"].includes(auth.role!) ? (
            <Button icon="plus" onClick={() => setCreating(true)}>
              Nova trilha
            </Button>
          ) : (
            <ActionLink variant="outline" to="/app/certificados" icon="award">
              Conquistas
            </ActionLink>
          )
        }
      />
      <SearchField
        value={query}
        onChange={setQuery}
        label="Buscar trilhas ou competências"
      />
      <div className="two-columns">
        {tracks.map((t) => {
          const modules = data.modules.filter((m) => m.track_id === t.id),
            count = modules.filter((m) =>
              data.progress.some(
                (p) => p.user_id === auth.id && p.module_id === m.id,
              ),
            ).length;
          return (
            <Card key={t.id}>
              <Badge>{t.category}</Badge>
              <h2>{t.title}</h2>
              <p>{t.description}</p>
              <p className="small muted">
                {t.difficulty || "Iniciante"} · {t.duration_hours} horas ·{" "}
                {modules.length} módulos
              </p>
              <div className="chips">
                {t.skills.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
              {auth.role === "estudante" && (
                <ProgressBar
                  value={percent(count, modules.length)}
                  label="Seu progresso"
                />
              )}
              <ActionLink to={`/app/aprenda/trilhas/${t.id}`} icon="play">
                {count ||
                data.track_enrollments.some(
                  (e) => e.user_id === auth.id && e.track_id === t.id,
                )
                  ? "Continuar"
                  : "Ver trilha"}
              </ActionLink>
            </Card>
          );
        })}
      </div>
      {!tracks.length && <Empty title="Nenhuma trilha encontrada" />}
      {creating && <TrackEditor onClose={() => setCreating(false)} />}
    </div>
  );
}
export function TrackDetail() {
  const { trackId } = useParams(),
    auth = useAuth(),
    repo = useData(),
    [open, setOpen] = useState<string | null>(null),
    [preview, setPreview] = useState<string | null>(null),
    [creating, setCreating] = useState(false),
    [exercise, setExercise] = useState<string | null>(null),
    action = useAction();
  const track = repo.data.tracks.find((t) => t.id === trackId),
    modules = repo.data.modules
      .filter((m) => m.track_id === trackId)
      .sort((a, b) => a.position - b.position);
  const done = (id: string) =>
      repo.data.progress.some(
        (p) => p.user_id === auth.id && p.module_id === id,
      ),
    module = modules.find((m) => m.id === open),
    count = modules.filter((m) => done(m.id)).length;
  const canEdit =
    track?.owner_id === auth.id &&
    ["docente", "instituicao"].includes(auth.role!);
  if (!track) return <Empty title="Trilha não encontrada" />;
  const student = auth.role === "estudante";
  const locked = (id: string, prerequisite: string | null) =>
    student && !done(id) && Boolean(prerequisite && !done(prerequisite));
  const next = student
    ? modules.find((m) => !done(m.id) && !locked(m.id, m.prerequisite_id))
    : undefined;

  function openStage(id: string) {
    if (student && demoPlans.some((plan) => plan.module_id === id)) {
      setPreview(id);
    } else {
      setOpen(id);
    }
    action.setSuccess("");
    action.setError("");
  }

  return (
    <div className="stack">
      <Link className="back-link" to="/app/aprenda/trilhas">
        <Icon name="arrow" />
        Todas as trilhas
      </Link>
      <Heading
        title={track.title}
        description={track.description}
        action={
          canEdit ? (
            <Button icon="plus" onClick={() => setCreating(true)}>
              Adicionar módulo
            </Button>
          ) : undefined
        }
      />
      <TrackIntroduction
        key={track.id}
        track={track}
        modules={modules}
        owner={`${auth.demo ? "demo" : "real"}:${auth.id}`}
        student={auth.role === "estudante"}
        busy={action.busy}
        onBegin={async () => {
          await repo.startTrack(track.id);
          action.setSuccess(
            "Trilha iniciada. Você pode estudar outras áreas em paralelo.",
          );
          document
            .querySelector(next ? ".trail-next" : ".trail-path")
            ?.scrollIntoView?.({ behavior: "smooth", block: "start" });
        }}
      />
      {!trackIntroductions[track.id] &&
        auth.role === "estudante" &&
        !repo.data.track_enrollments.some(
          (e) => e.user_id === auth.id && e.track_id === track.id,
        ) && (
          <Button
            disabled={action.busy}
            onClick={() =>
              action.run(
                () => repo.startTrack(track.id),
                "Trilha iniciada. Você pode estudar outras áreas em paralelo.",
              )
            }
          >
            Iniciar trilha
          </Button>
        )}
      {!module && <ActionFeedback action={action} />}
      <Card>
        <ProgressBar
          value={percent(count, modules.length)}
          label={`${count} de ${modules.length} etapas concluídas`}
        />
      </Card>
      {next && (
        <Card className="trail-next">
          <h2>Próxima etapa</h2>
          <p>
            <strong>{next.title}</strong> · {next.xp} XP ao concluir
          </p>
          <Button icon="play" onClick={() => openStage(next.id)}>
            Abrir próxima etapa
          </Button>
        </Card>
      )}
      {student && modules.length > 0 && count === modules.length && (
        <Notice tone="success">
          Trilha concluída. Abra uma etapa do mapa para revisar.
        </Notice>
      )}
      <div className="trail-path" role="group" aria-label="Etapas da trilha">
        {modules.map((m, i) => {
          const complete = done(m.id);
          const blocked = locked(m.id, m.prerequisite_id);
          const prerequisite = repo.data.modules.find(
            (item) => item.id === m.prerequisite_id,
          );
          return (
            <button
              key={m.id}
              className={`trail-node ${complete ? "complete" : ""} ${blocked ? "locked" : ""}`}
              aria-current={next?.id === m.id ? "step" : undefined}
              aria-labelledby={`trail-title-${m.id}`}
              aria-describedby={`trail-status-${m.id}`}
              disabled={blocked}
              onClick={() => openStage(m.id)}
            >
              <span className="trail-icon">
                <Icon
                  name={complete ? "check" : blocked ? "lock" : "play"}
                  size={24}
                />
              </span>
              <span>
                <strong id={`trail-title-${m.id}`}>{m.title}</strong>
                <small id={`trail-status-${m.id}`}>
                  {complete
                    ? student
                      ? "Concluída · Revisar"
                      : "Concluída"
                    : blocked
                      ? prerequisite
                        ? `Conclua “${prerequisite.title}”`
                        : "Conclua a etapa exigida"
                      : `${i + 1}ª etapa · ${m.xp} XP`}
                </small>
              </span>
            </button>
          );
        })}
      </div>
      {!modules.length && (
        <Empty title="Esta trilha ainda não tem módulos">
          O responsável precisa publicar o primeiro conteúdo.
        </Empty>
      )}
      <Card>
        <Icon name="award" />
        <h3>Conquistas da trilha</h3>
        <p>
          Conclua as etapas para acompanhar suas conquistas. Certificados
          oficiais dependem da instituição emissora.
        </p>
        <ActionLink to="/app/certificados" variant="outline">
          Ver conquistas e comprovantes
        </ActionLink>
      </Card>
      {preview && modules.find((m) => m.id === preview) && (
        <LessonLauncher
          key={preview}
          module={modules.find((m) => m.id === preview)!}
          onClose={() => setPreview(null)}
          onStart={() => {
            setOpen(preview);
            setPreview(null);
          }}
        />
      )}
      {module &&
      auth.role === "estudante" &&
      demoPlans.some((p) => p.module_id === module.id) ? (
        <LessonSession
          key={module.id}
          module={module}
          onClose={() => setOpen(null)}
        />
      ) : (
        module && (
          <Modal title={module.title} onClose={() => setOpen(null)}>
            <article className="reading-content">
              {module.body.split("\n\n").map((p, i) => (
                <p className="pre-wrap" key={i}>
                  {p}
                </p>
              ))}
            </article>
            {module.question_id && (
              <Button
                variant="outline"
                onClick={() => {
                  setExercise(module.question_id!);
                  setOpen(null);
                }}
              >
                Abrir exercício da etapa
              </Button>
            )}
            {auth.role === "estudante" && (
              <Button
                icon="check"
                disabled={action.busy || done(module.id)}
                onClick={() =>
                  action.run(async () => {
                    const status = await repo.completeModule(module.id);
                    action.setSuccess(
                      status === "saved"
                        ? "Etapa concluída. Progresso atualizado."
                        : "Conclusão na fila. Aguardando validação do servidor.",
                    );
                  })
                }
              >
                {done(module.id)
                  ? "Etapa concluída"
                  : "Li e concluí esta etapa"}
              </Button>
            )}
            <ActionFeedback action={action} />
          </Modal>
        )
      )}
      {exercise && (
        <QuestionDialog
          questionId={exercise}
          moduleId={
            repo.data.modules.find((m) => m.question_id === exercise)?.id
          }
          onClose={() => setExercise(null)}
        />
      )}
      {creating && (
        <ModuleEditor trackId={track.id} onClose={() => setCreating(false)} />
      )}
    </div>
  );
}
export function Practice() {
  const auth = useAuth(),
    { data, loading, error, reload } = useData(),
    completion = usePracticeCompletions(auth.demo, auth.id!);
  const historyPreferenceKey = `skillup.practice.history-expanded:${auth.id}`;
  const attempts = data.attempts.filter((a) => a.user_id === auth.id),
    [type, setType] = useState(""),
    [subject, setSubject] = useState(""),
    [format, setFormat] = useState(""),
    [difficulty, setDifficulty] = useState(""),
    [status, setStatus] = useState(""),
    [simulationQuery, setSimulationQuery] = useState(""),
    [simulationSubject, setSimulationSubject] = useState(""),
    [historyExpanded, setHistoryExpanded] = useState(() => {
      try {
        return localStorage.getItem(historyPreferenceKey) !== "collapsed";
      } catch {
        return true;
      }
    }),
    [open, setOpen] = useState<string | null>(null),
    [session, setSession] = useState<PracticeSet | null>(null),
    [simulation, setSimulation] = useState<SimulationCatalogItem | null>(null);
  const sets: PracticeSet[] = practiceSets.filter((s) => s.category === type);
  const visibleSimulations = simulationCatalog.filter(
    (item) =>
      (!simulationSubject || item.subject === simulationSubject) &&
      matches(
        simulationQuery,
        item.title,
        item.subject,
        item.description,
        item.learningGoals.join(" "),
      ),
  );
  const visibleSets = sets.filter((s) => {
    const done = completion.rows.some((r) => r.set_id === s.id);
    return (
      (!status || (status === "done" ? done : !done)) &&
      (!difficulty ||
        (difficulty === "advanced"
          ? s.category === "Exames"
          : s.category !== "Exames")) &&
      s.questionIds.some((id) =>
        data.questions.some(
          (q) =>
            q.id === id &&
            (!subject || q.subject_id === subject) &&
            (!format || (q.kind || "choice") === format),
        ),
      )
    );
  });
  return (
    <div className="stack">
      {!type && (
        <>
          {auth.role === "estudante" && (
            <PracticeDashboard
              data={data}
              user={auth.id!}
              demo={auth.demo}
              completions={completion.rows}
              loading={loading || completion.loading}
              error={error || completion.error}
              onRetry={() => {
                completion.retry();
                void reload().catch(() => {});
              }}
            />
          )}
          <SectionTitle>Ações rápidas</SectionTitle>
          <div className="practice-grid">
            {[
              ["Exames", "file"],
              ["Exercício", "clipboard"],
              ["Dinâmica", "zap"],
            ].map(([label, icon]) => (
              <button
                key={label}
                onClick={() => {
                  setSubject("");
                  setFormat("");
                  setDifficulty("");
                  setStatus("");
                  setType(label);
                }}
              >
                <Icon name={icon} size={28} />
                <strong>{label}</strong>
              </button>
            ))}
          </div>
        </>
      )}
      {type && type !== "Dinâmica" && (
        <SectionTitle
          action={
            <Button variant="ghost" onClick={() => setType("")}>
              Voltar
            </Button>
          }
        >
          {type}
        </SectionTitle>
      )}
      {type === "Dinâmica" && (
        <section className="stack" aria-labelledby="dynamic-catalog-title">
          <SectionTitle
            action={
              <Button variant="ghost" onClick={() => setType("")}>
                Voltar
              </Button>
            }
          >
            Dinâmicas interativas
          </SectionTitle>
          <h2 id="dynamic-catalog-title" className="sr-only">
            Catálogo de dinâmicas
          </h2>
          <div className="simulation-catalog-tools">
            <SearchField
              value={simulationQuery}
              onChange={setSimulationQuery}
              label="Buscar dinâmica"
              placeholder="Buscar dinâmica…"
            />
            <div
              className="simulation-subject-filters"
              role="group"
              aria-label="Filtrar dinâmicas por área"
            >
              {[
                "",
                ...new Set(simulationCatalog.map((item) => item.subject)),
              ].map((item) => (
                <button
                  key={item || "all"}
                  type="button"
                  className={simulationSubject === item ? "selected" : ""}
                  aria-pressed={simulationSubject === item}
                  onClick={() => setSimulationSubject(item)}
                >
                  {item || "Todas"}
                </button>
              ))}
            </div>
          </div>
          <div className="two-columns">
            {visibleSimulations.map((item) => (
              <Card key={item.id} className="simulation-card">
                <div className="simulation-card-heading">
                  <span className="simulation-icon" aria-hidden="true">
                    <Icon name={item.icon} size={28} />
                  </span>
                  <Badge>{item.subject}</Badge>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Button variant="outline" onClick={() => setSimulation(item)}>
                  {item.status === "available"
                    ? "Abrir dinâmica"
                    : "Ver planejamento"}
                </Button>
              </Card>
            ))}
          </div>
          {!visibleSimulations.length && (
            <Empty title="Nenhuma dinâmica encontrada">
              Tente outro termo ou selecione uma área diferente.
            </Empty>
          )}
        </section>
      )}
      {type && type !== "Dinâmica" && (
        <section className="stack" aria-label="Filtros da prática">
          <h2>Filtros da prática</h2>
          <div className="practice-filters">
            <label>
              Disciplina
              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setType((t) => t || "Exercício");
                }}
              >
                <option value="">Todas as matérias</option>
                {data.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Formato de exercício
              <select
                value={format}
                onChange={(e) => {
                  setFormat(e.target.value);
                  setType((t) => t || "Exercício");
                }}
              >
                <option value="">Todos os formatos</option>
                {Object.entries({
                  choice: "Múltipla escolha",
                  true_false: "Verdadeiro ou falso",
                  blank: "Completar lacunas",
                  matching: "Relacionar colunas",
                  ordering: "Ordenação",
                  challenge: "Desafios práticos",
                }).map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Dificuldade
              <select
                value={difficulty}
                onChange={(e) => {
                  setDifficulty(e.target.value);
                  setType((t) => t || "Exercício");
                }}
              >
                <option value="">Todas</option>
                <option value="advanced">Avançado (exames)</option>
                <option value="unknown">Não informada</option>
              </select>
            </label>
            <label>
              Status do bloco
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setType((t) => t || "Exercício");
                }}
              >
                <option value="">Todos</option>
                <option value="done">Concluído</option>
                <option value="pending">Não concluído</option>
              </select>
            </label>
          </div>
        </section>
      )}
      {!type ? (
        <Card className="challenge">
          <Badge>Desafio do dia</Badge>
          <h2>Aprenda com atividades da sua área</h2>
          <p>
            As práticas de código ficam dentro das lições que precisam delas.
          </p>
          <ActionLink variant="outline" to="/app/aprenda/trilhas">
            Escolher uma trilha
          </ActionLink>
        </Card>
      ) : type !== "Dinâmica" ? (
        <>
          <div className="two-columns">
            {visibleSets.map((set) => (
              <Card key={set.id}>
                <Badge>
                  {set.questionIds.length} questões ·{" "}
                  {type === "Exames" ? "Avançado" : "Prática"}
                </Badge>
                <h3>{set.title}</h3>
                <p>
                  {type === "Exames"
                    ? "Navegue livremente, revise as alternativas marcadas e finalize para receber a correção."
                    : "Um bloco completo para praticar e revisar seu aprendizado."}
                </p>
                <Button onClick={() => setSession(set)}>
                  {type === "Exames" ? "Iniciar exame" : "Iniciar prática"}
                </Button>
              </Card>
            ))}
          </div>
          {!visibleSets.length && (
            <Empty title="Nenhum bloco encontrado">
              Altere os filtros para encontrar outros blocos de questões.
            </Empty>
          )}
          {type === "Exercício" && (
            <>
              <SectionTitle>Questões avulsas para reforçar</SectionTitle>
              {data.questions
                .filter(
                  (q) =>
                    q.category === "Prática guiada" &&
                    difficulty !== "advanced" &&
                    (!status ||
                      (status === "done"
                        ? attempts.some(
                            (a) => a.question_id === q.id && a.correct,
                          )
                        : !attempts.some(
                            (a) => a.question_id === q.id && a.correct,
                          ))) &&
                    (!subject || q.subject_id === subject) &&
                    (!format || (q.kind || "choice") === format),
                )
                .map((q) => (
                  <Card key={q.id}>
                    <Badge>
                      {q.xp} XP{" "}
                      {q.kind === "challenge"
                        ? "na primeira conclusão autodeclarada"
                        : "na primeira resposta correta"}
                    </Badge>
                    <h3>{q.title}</h3>
                    <Button onClick={() => setOpen(q.id)}>Praticar</Button>
                  </Card>
                ))}
            </>
          )}
        </>
      ) : null}
      {!type && (
        <>
          <div className="section-heading practice-history-heading">
            <h2>Histórico de prática</h2>
            <button
              type="button"
              className="text-link practice-history-toggle"
              aria-label={`${historyExpanded ? "Ver menos" : "Ver mais"} histórico de prática`}
              aria-expanded={historyExpanded}
              aria-controls="practice-history"
              onClick={() =>
                setHistoryExpanded((expanded) => {
                  const next = !expanded;
                  try {
                    localStorage.setItem(
                      historyPreferenceKey,
                      next ? "expanded" : "collapsed",
                    );
                  } catch {
                    // The preference is optional when browser storage is blocked.
                  }
                  return next;
                })
              }
            >
              <span>{historyExpanded ? "Ver menos" : "Ver mais"}</span>
            </button>
          </div>
          <div id="practice-history" hidden={!historyExpanded}>
            <Card>
              {attempts.length ? (
                attempts
                  .slice(-10)
                  .reverse()
                  .map((a) => (
                    <div className="list-row" key={a.id}>
                      <div>
                        <strong>
                          {
                            data.questions.find((q) => q.id === a.question_id)
                              ?.title
                          }
                        </strong>
                        <small>{dateLabel(a.created_at)}</small>
                      </div>
                      <Badge tone={a.correct ? "success" : ""}>
                        {a.correct ? "Correta" : "Revisar"} · {a.xp} XP
                      </Badge>
                    </div>
                  ))
              ) : (
                <Empty title="Seu primeiro desafio está esperando">
                  Escolha uma ação rápida para começar.
                </Empty>
              )}
            </Card>
          </div>
        </>
      )}
      {session && (
        <PracticeSession
          key={session.id}
          set={session}
          onClose={() => setSession(null)}
        />
      )}
      {simulation && (
        <Modal
          title={simulation.title}
          className={
            simulation.status === "available" ? "simulation-dialog" : ""
          }
          fullScreen={simulation.status === "available"}
          onClose={() => setSimulation(null)}
        >
          {simulation.status === "available" ? (
            <SimulationJourney simulation={simulation} />
          ) : (
            <Notice>
              Esta dinâmica está planejada para o Lote{" "}
              {simulation.implementationBatch}.
            </Notice>
          )}
        </Modal>
      )}
      {open && (
        <QuestionDialog questionId={open} onClose={() => setOpen(null)} />
      )}
    </div>
  );
}
export function QuestionDialog({
  questionId,
  moduleId,
  onClose,
}: {
  questionId: string;
  moduleId?: string;
  onClose: () => void;
}) {
  const repo = useData(),
    q = repo.data.questions.find((x) => x.id === questionId),
    [selected, setSelected] = useState<ExerciseAnswer>(
      q ? initialAnswer(q) : -1,
    ),
    [result, setResult] = useState<{
      correct: boolean;
      xp: number;
      explanation: string;
    } | null>(null),
    action = useAction();
  if (!q) return null;
  return (
    <Modal
      title={q.title}
      fullScreen
      onClose={() => {
        if (!action.busy) onClose();
      }}
    >
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (answerReady(q, selected))
            void action.run(async () =>
              setResult(await repo.answer(questionId, selected)),
            );
        }}
      >
        <Badge>{activityLabels[activityType(q)]}</Badge>
        {moduleId && (
          <ProgressBar
            value={result?.correct ? 100 : 0}
            label="Atividade da etapa"
          />
        )}
        <p>{q.prompt}</p>
        <ActivityRenderer
          q={q}
          value={selected}
          onChange={setSelected}
          disabled={Boolean(result) || action.busy}
        />
        {result ? (
          <>
            <Notice tone={result.correct ? "success" : "warning"}>
              <strong>
                {result.correct
                  ? q.kind === "challenge"
                    ? "Relato registrado!"
                    : "Resposta correta!"
                  : "Vamos revisar."}
              </strong>{" "}
              {result.explanation} {result.xp > 0 && `+${result.xp} XP`}
            </Notice>
            {result.correct && moduleId && (
              <Button
                disabled={action.busy}
                onClick={() =>
                  action.run(async () => {
                    await repo.completeModule(moduleId);
                    onClose();
                  })
                }
              >
                Concluir etapa
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                setResult(null);
                setSelected(initialAnswer(q));
              }}
            >
              Praticar novamente
            </Button>
          </>
        ) : (
          <Button
            type="submit"
            disabled={!answerReady(q, selected) || action.busy}
          >
            {activityType(q) === "code_practice"
              ? "Validar atividade"
              : "Conferir resposta"}
          </Button>
        )}
        <ActionFeedback action={action} />
      </form>
    </Modal>
  );
}
function TrackEditor({ onClose }: { onClose: () => void }) {
  const auth = useAuth(),
    repo = useData(),
    action = useAction();
  return (
    <Modal title="Criar trilha" onClose={onClose}>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          void action.run(async () => {
            await repo.add("tracks", {
              id: uid(),
              title: String(f.get("title")),
              description: String(f.get("description")),
              category: String(f.get("category")),
              skills: String(f.get("skills"))
                .split(",")
                .map((x) => x.trim())
                .filter(Boolean),
              duration_hours: Number(f.get("hours")),
              owner_id: auth.id!,
              organization_id: auth.organizationId,
              published: true,
            });
            onClose();
          });
        }}
      >
        <label>
          Título
          <input name="title" required maxLength={120} />
        </label>
        <label>
          Descrição
          <textarea name="description" required maxLength={2000} />
        </label>
        <label>
          Categoria
          <input name="category" required maxLength={50} />
        </label>
        <label>
          Competências (separadas por vírgula)
          <input name="skills" maxLength={300} />
        </label>
        <label>
          Carga horária
          <input name="hours" type="number" min={1} max={2000} required />
        </label>
        <Button type="submit" disabled={action.busy}>
          Criar trilha
        </Button>
        <ActionFeedback action={action} />
      </form>
    </Modal>
  );
}
function ModuleEditor({
  trackId,
  onClose,
}: {
  trackId: string;
  onClose: () => void;
}) {
  const repo = useData(),
    action = useAction(),
    previous = repo.data.modules
      .filter((m) => m.track_id === trackId)
      .sort((a, b) => a.position - b.position);
  return (
    <Modal title="Adicionar módulo" onClose={onClose}>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          void action.run(async () => {
            await repo.add("modules", {
              id: uid(),
              track_id: trackId,
              title: String(f.get("title")),
              body: String(f.get("body")),
              position: previous.length,
              prerequisite_id: String(f.get("prerequisite")) || null,
              xp: Number(f.get("xp")),
            });
            onClose();
          });
        }}
      >
        <label>
          Título
          <input name="title" maxLength={120} required />
        </label>
        <label>
          Conteúdo
          <textarea
            name="body"
            rows={10}
            minLength={30}
            maxLength={30000}
            required
          />
        </label>
        <label>
          Pré-requisito
          <select name="prerequisite" defaultValue={previous.at(-1)?.id || ""}>
            <option value="">Sem pré-requisito</option>
            {previous.map((m) => (
              <option value={m.id} key={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          XP
          <input
            type="number"
            name="xp"
            defaultValue={100}
            min={0}
            max={1000}
            required
          />
        </label>
        <Button type="submit" disabled={action.busy}>
          Publicar módulo
        </Button>
        <ActionFeedback action={action} />
      </form>
    </Modal>
  );
}
