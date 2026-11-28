import { useState, type CSSProperties } from "react";
import { Button, Notice } from "../../components/ui";

const voltages = [3, 6, 9] as const;

export function ElectricCircuitSimulation() {
  const [closed, setClosed] = useState(false);
  const [voltage, setVoltage] = useState<(typeof voltages)[number]>(6);
  const [resistance, setResistance] = useState(20);
  const current = closed ? voltage / resistance : 0;
  const power = closed ? voltage * current : 0;
  const brightness = Math.min(1, power / 8.1);
  const stateText = closed ? "fechado" : "aberto";
  const lampState = !closed
    ? "apagada"
    : brightness < 0.3
      ? "fraca"
      : brightness < 0.7
        ? "média"
        : "forte";

  function reset() {
    setClosed(false);
    setVoltage(6);
    setResistance(20);
  }

  return (
    <section
      className="circuit-simulation stack"
      aria-labelledby="circuit-simulation-title"
    >
      <div className="row-between circuit-simulation-heading">
        <div>
          <h3 id="circuit-simulation-title">Monte um circuito básico</h3>
          <p>Feche a chave e ajuste a fonte e a resistência da lâmpada.</p>
        </div>
        <Button variant="outline" onClick={reset}>
          Reiniciar
        </Button>
      </div>

      <Notice>
        Este modelo usa a Lei de Ohm: corrente = tensão ÷ resistência. Os
        valores e o brilho foram simplificados para a atividade.
      </Notice>

      <div className="circuit-controls" aria-label="Controles do circuito">
        <fieldset>
          <legend>Tensão da fonte</legend>
          <div className="circuit-voltage-options">
            {voltages.map((option) => (
              <Button
                key={option}
                variant={voltage === option ? "secondary" : "outline"}
                aria-pressed={voltage === option}
                onClick={() => setVoltage(option)}
              >
                {option} V
              </Button>
            ))}
          </div>
        </fieldset>
        <label className="circuit-resistance-control">
          <span>
            Resistência da lâmpada: <strong>{resistance} Ω</strong>
          </span>
          <input
            type="range"
            min="10"
            max="40"
            step="5"
            value={resistance}
            onChange={(event) => setResistance(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="circuit-workspace">
        <div
          className={`circuit-board ${closed ? "is-on" : "is-off"}`}
          style={{ "--lamp-brightness": brightness } as CSSProperties}
        >
          <svg
            className="circuit-schematic"
            viewBox="0 0 640 360"
            role="img"
            aria-label={`Circuito ${stateText}, fonte de ${voltage} volts, resistência de ${resistance} ohms e corrente de ${current.toFixed(2)} ampère.`}
          >
            <path
              className="circuit-path"
              d="M 120 180 V 70 H 520 V 135 M 520 225 V 290 H 390 M 250 290 H 120 V 180"
            />
            {closed && (
              <path
                className="circuit-flow"
                d="M 120 180 V 70 H 520 V 135 M 520 225 V 290 H 120 V 180"
              />
            )}

            <g className="schematic-battery" aria-hidden="true">
              <line x1="95" y1="150" x2="145" y2="150" />
              <line x1="105" y1="180" x2="135" y2="180" />
              <text x="83" y="154">+</text>
              <text x="82" y="186">−</text>
              <text x="120" y="215" textAnchor="middle">
                {voltage} V
              </text>
            </g>

            <g className="schematic-lamp" aria-hidden="true">
              <circle className="lamp-halo" cx="520" cy="180" r="61" />
              <circle className="lamp-glass" cx="520" cy="180" r="43" />
              <path d="M 492 152 L 548 208 M 548 152 L 492 208" />
              <text x="520" y="254" textAnchor="middle">
                Lâmpada · {resistance} Ω
              </text>
            </g>

            <g className="schematic-switch" aria-hidden="true">
              <circle cx="250" cy="290" r="7" />
              <circle cx="390" cy="290" r="7" />
              <line
                x1="257"
                y1="290"
                x2={closed ? 383 : 370}
                y2={closed ? 290 : 242}
              />
              <text x="320" y="330" textAnchor="middle">
                Chave {stateText}
              </text>
            </g>
          </svg>
          <button
            type="button"
            className="circuit-toggle"
            aria-label={`${closed ? "Abrir" : "Fechar"} chave do circuito`}
            aria-pressed={closed}
            onClick={() => setClosed((value) => !value)}
          >
            {closed ? "Abrir circuito" : "Fechar circuito"}
          </button>
        </div>

        <article className="circuit-readings" aria-live="polite">
          <span className="circuit-readings-kicker">Leituras do modelo</span>
          <h4>Circuito {stateText}</h4>
          <p>
            {closed
              ? "O caminho está completo: há corrente e a lâmpada acende."
              : "A chave interrompe o caminho: não há corrente e a lâmpada fica apagada."}
          </p>
          <dl>
            <div>
              <dt>Tensão</dt>
              <dd>{voltage} V</dd>
            </div>
            <div>
              <dt>Corrente</dt>
              <dd>{current.toFixed(2)} A</dd>
            </div>
            <div>
              <dt>Potência</dt>
              <dd>{power.toFixed(2)} W</dd>
            </div>
            <div>
              <dt>Brilho</dt>
              <dd>{lampState}</dd>
            </div>
          </dl>
          <p className="circuit-formula" aria-label="Cálculo da corrente">
            I = V ÷ R = {voltage} ÷ {resistance} = {current.toFixed(2)} A
          </p>
        </article>
      </div>

      <p
        className="circuit-feedback"
        role="status"
        aria-label="Feedback do circuito"
        aria-live="polite"
      >
        {closed
          ? `A corrente está circulando. Com ${voltage} V e ${resistance} Ω, ela vale ${current.toFixed(2)} A.`
          : "Feche a chave para completar o caminho da corrente."}
      </p>
    </section>
  );
}
