'use client';

import { useState } from 'react';

type SwitchState = { first: boolean; middle: boolean; last: boolean };

const initialState: SwitchState = { first: false, middle: false, last: false };

function Bulb({ on }: { on: boolean }) {
  return (
    <svg className={`bulb-art ${on ? 'is-lit' : ''}`} viewBox="0 0 100 120" role="img" aria-label={on ? 'Lámpada acendida' : 'Lámpada apagada'}>
      <path d="M50 8a32 32 0 0 0-19 58c7 5 9 11 10 17h18c1-6 3-12 10-17A32 32 0 0 0 50 8Z" fill={on ? '#ffe28a' : '#f1f0e9'} stroke="currentColor" strokeWidth="4" />
      <path d="M41 84h18m-17 8h16m-13 8h10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {on && <path d="M50 20v17m-12-5 12 5 12-5" fill="none" stroke="#d99818" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      <path d="M50 0v-5M13 18 7 12m80 6 6-6M5 53h-5m100 0h-5" stroke={on ? '#e5a524' : '#c7c9c1'} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SwitchCard({
  title, kind, description, active, onClick, label,
}: {
  title: string; kind: string; description: string; active: boolean; onClick: () => void; label: string;
}) {
  return (
    <button className="switch-card" onClick={onClick} aria-label={`${label}: ${active ? 'posición 1' : 'posición 0'}. Toca para cambiar`} aria-pressed={active}>
      <span className="switch-topline"><span className="switch-tag">{kind}</span><span className="switch-position">{active ? '1' : '0'}</span></span>
      <span className="switch-title">{title}</span>
      <span className="switch-graphic" aria-hidden="true"><span className="switch-terminal left" /><span className={`switch-lever ${active ? 'to-top' : 'to-bottom'}`} /><span className="switch-terminal top" /><span className="switch-terminal bottom" /></span>
      <span className="switch-description">{description}</span>
      <span className="switch-action">Toca para cambiar <span aria-hidden="true">↗</span></span>
    </button>
  );
}

function Circuit({ state, on }: { state: SwitchState; on: boolean }) {
  const active = on ? 'wire-active' : '';
  const midY = state.middle ? 80 : 132;
  return (
    <svg className="circuit-svg" viewBox="0 0 700 220" role="img" aria-label={`Esquema do circuíto. Lámpada ${on ? 'acendida' : 'apagada'}`}>
      <path className="wire wire-base" d="M48 110H155M205 110H280M280 110L365 55M280 110L365 165M415 55L500 110M415 165L500 110M550 110H635" />
      <path className={`wire ${active}`} d={state.first ? 'M48 110H155M205 110H280M280 110L365 55' : 'M48 110H155M205 110H280M280 110L365 165'} />
      <path className={`wire ${active}`} d={state.middle ? (state.first ? 'M415 55L500 110' : 'M415 165L500 110') : (state.first ? 'M415 55L500 110' : 'M415 165L500 110')} />
      <path className={`wire ${active}`} d="M500 110H635" />
      <circle cx="180" cy="110" r="24" className="diagram-switch" /><text x="180" y="116" className="diagram-label">S1</text>
      <circle cx="390" cy="110" r="31" className="diagram-switch" /><text x="390" y="116" className="diagram-label">S2</text>
      <circle cx="525" cy="110" r="24" className="diagram-switch" /><text x="525" y="116" className="diagram-label">S3</text>
      <circle cx="280" cy="110" r="5" className="diagram-node" /><circle cx="500" cy="110" r="5" className="diagram-node" />
      <text x="180" y="180" className="diagram-caption">CONMUTADOR</text><text x="390" y="180" className="diagram-caption">CRUZAMIENTO</text><text x="525" y="180" className="diagram-caption">CONMUTADOR</text>
      <text x="61" y="95" className="diagram-caption">FASE</text><text x="622" y="95" className="diagram-caption">LÁMPARA</text>
      <path d={`M365 ${state.first ? 55 : 165} L${state.middle ? 365 : 415} ${midY}`} fill="none" stroke="transparent" />
    </svg>
  );
}

export default function Home() {
  const [state, setState] = useState(initialState);
  const [showLesson, setShowLesson] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const lit = state.first !== state.middle !== state.last;
  const toggle = (key: keyof SwitchState) => setState((current) => ({ ...current, [key]: !current[key] }));
  const reset = () => { setState(initialState); setQuizAnswer(null); };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Cruzamento, inicio"><span className="brand-mark">↗</span><span>obradoiro<span className="brand-dot">.</span></span></a>
        <span className="course-pill"><span className="course-dot" /> FP BÁSICA <span className="pill-divider">·</span> GALICIA</span>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> ELECTRICIDADE · UNIDADE 03</span>
          <h1>Unha lámpada.<br /><span>Alto, baixo,</span><br />cruzamento.</h1>
          <p>Como acender e apagar a mesma lámpada desde tres puntos? Explórao ti mesmo.</p>
          <a className="jump-link" href="#simulador">Probar o circuíto <span aria-hidden="true">↓</span></a>
        </div>
        <div className={`hero-bulb ${lit ? 'glow' : ''}`}><Bulb on={lit} /><span className="hero-bulb-caption">{lit ? 'HAI LUZ!' : 'AGARDANDO'}</span></div>
        <div className="hero-index">01 <span>/</span> 03</div>
      </section>

      <section className="simulator-section" id="simulador">
        <div className="section-heading">
          <div><span className="eyebrow"><span className="eyebrow-line" /> SIMULADOR INTERACTIVO</span><h2>Ti tes o control.</h2></div>
          <button className="reset-button" onClick={reset}><span aria-hidden="true">↺</span> Reiniciar</button>
        </div>
        <div className="simulator-card">
          <div className="status-row"><span className={`status-indicator ${lit ? 'on' : ''}`} /><span className="status-label">ESTADO DA LÁMPADA</span><span className={`status-value ${lit ? 'on' : ''}`}>{lit ? 'ACENDIDA' : 'APAGADA'}</span></div>
          <div className="circuit-wrap"><Circuit state={state} on={lit} /></div>
          <div className="switches-grid">
            <SwitchCard title="Entrada" kind="S1 · CONMUTADOR" description="Escolle por que fío viaxa a corrente." active={state.first} onClick={() => toggle('first')} label="Conmutador de entrada" />
            <SwitchCard title="Punto intermedio" kind="S2 · CRUZAMENTO" description="Cambia os fíos de sitio ou déixaos rectos." active={state.middle} onClick={() => toggle('middle')} label="Mecanismo de cruzamento" />
            <SwitchCard title="Saída" kind="S3 · CONMUTADOR" description="Completa ou interrompe o camiño da corrente." active={state.last} onClick={() => toggle('last')} label="Conmutador de saída" />
          </div>
          <div className="simulator-foot"><span><span className="mini-bolt">↯</span> Toca calquera interruptor para cambiar a súa posición.</span><span className="live-badge"><span /> EN TEMPO REAL</span></div>
        </div>
      </section>

      <section className="learn-section">
        <div className="learn-intro"><span className="eyebrow"><span className="eyebrow-line" /> ENTENDE O FUNCIONAMENTO</span><h2>Un camiño.<br /><span>Tres decisións.</span></h2><p>A corrente só chega á lámpada cando hai un camiño continuo entre a fase e o retorno.</p><button className="text-button" onClick={() => setShowLesson(!showLesson)}>{showLesson ? 'Pechar explicación' : 'Como funciona?'} <span aria-hidden="true">{showLesson ? '−' : '↗'}</span></button></div>
        <div className="steps-list">
          <article className="step"><span className="step-number">01</span><div><h3>Dous conmutadores</h3><p>Van nos extremos do circuíto. Cada un escolle un dos dous fíos, chamados <strong>viaxeiros</strong>.</p></div><span className="step-symbol">⇄</span></article>
          <article className="step"><span className="step-number">02</span><div><h3>Un cruzamento no medio</h3><p>Separa e une os dous viaxeiros: pode deixalos <strong>rectos</strong> ou <strong>cruzalos</strong>.</p></div><span className="step-symbol">╳</span></article>
          <article className="step"><span className="step-number">03</span><div><h3>Un camiño pechado</h3><p>A lámpada acende cando as tres decisións crean continuidade. Cambiar calquera interruptor cambia o resultado.</p></div><span className="step-symbol">◉</span></article>
        </div>
        {showLesson && <div className="lesson-note"><span className="lesson-note-icon">i</span><p><strong>Sabías que?</strong> Para controlar unha lámpada desde máis de dous puntos, engádense mecanismos de cruzamento entre os dous conmutadores. Pódense instalar varios cruzamentos en serie.</p></div>}
      </section>

      <section className="challenge-section">
        <div className="challenge-label"><span className="eyebrow"><span className="eyebrow-line" /> PEQUENO RETO</span><span className="challenge-time">⏱ 1 MIN</span></div>
        <div className="challenge-content"><h2>Apaga a lámpada<br />sen tocar a entrada.</h2><p>Agora mesmo tes tres interruptores no simulador. Cal podes cambiar para apagalo?</p>
          <div className="answer-row">{['O cruzamento', 'A saída', 'Calquera deles'].map((answer) => <button key={answer} className={`answer-button ${quizAnswer === answer ? (answer === 'Calquera deles' ? 'correct' : 'incorrect') : ''}`} onClick={() => setQuizAnswer(answer)}>{answer}<span>{quizAnswer === answer ? (answer === 'Calquera deles' ? '✓' : '×') : '→'}</span></button>)}</div>
          {quizAnswer && <p className={`feedback ${quizAnswer === 'Calquera deles' ? 'good' : ''}`}>{quizAnswer === 'Calquera deles' ? 'Exacto! Cambiar calquera mecanismo altera o camiño da corrente.' : 'Non exactamente. Proba outra vez: cada mecanismo pode interromper ou pechar o camiño.'}</p>}
        </div>
      </section>

      <footer className="footer"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">↗</span><span>obradoiro<span className="brand-dot">.</span></span></a><span>Aprender facendo · FP Básica · Galicia</span><a href="#inicio" className="back-top">Volver arriba ↑</a></footer>
      <p className="safety-note">Material didáctico. A simulación non substitúe a práctica supervisada. As instalacións eléctricas deben ser realizadas por persoal cualificado e co circuíto desconectado.</p>
    </main>
  );
}
