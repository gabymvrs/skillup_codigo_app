import { useEffect, useState } from "react";
import { Button, Icon } from "./ui";

type UpdateAvailableEvent = CustomEvent<{
  registration: ServiceWorkerRegistration;
}>;

export function AppUpdatePrompt() {
  const [registration, setRegistration] =
      useState<ServiceWorkerRegistration | null>(null),
    [updating, setUpdating] = useState(false);

  useEffect(() => {
    const showUpdate = (event: Event) => {
      setRegistration(
        (event as UpdateAvailableEvent).detail.registration,
      );
    };
    window.addEventListener("skillup:update-available", showUpdate);
    return () =>
      window.removeEventListener("skillup:update-available", showUpdate);
  }, []);

  if (!registration) return null;

  function updateNow() {
    const waiting = registration?.waiting;
    if (!waiting || !("serviceWorker" in navigator)) return;
    setUpdating(true);
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => window.location.reload(),
      { once: true },
    );
    waiting.postMessage({ type: "SKIP_WAITING" });
  }

  return (
    <section
      className="app-update-prompt"
      role="status"
      aria-live="polite"
      aria-label="Nova atualização do SkillUp"
    >
      <span className="app-update-icon" aria-hidden="true">
        <Icon name="refresh" size={22} />
      </span>
      <div>
        <strong>Nova atualização do SkillUp</strong>
        <p>Atualize agora para usar a versão mais recente.</p>
      </div>
      <div className="app-update-actions">
        <Button variant="ghost" onClick={() => setRegistration(null)}>
          Depois
        </Button>
        <Button disabled={updating} onClick={updateNow}>
          {updating ? "Atualizando…" : "Atualizar agora"}
        </Button>
      </div>
    </section>
  );
}
