import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, FileSearch, Files, Layers3, Menu, Network, ScanLine, ShieldCheck, Sparkles, X } from 'lucide-react';
import './styles.css';

const faqs = [
  { q: 'Che cos’è l’Atlante Visivo dello Stato Legittimo?', a: 'È un progetto editoriale e operativo pensato per aiutare i professionisti a organizzare le informazioni, leggere la documentazione disponibile e ricostruire in modo più chiaro la storia edilizia di un immobile.' },
  { q: 'A chi si rivolge?', a: 'A geometri, architetti, ingegneri e professionisti tecnici che si confrontano con pratiche edilizie, archivi documentali, elaborati grafici e verifiche sullo stato degli immobili.' },
  { q: 'Sostituisce una verifica tecnica o un parere legale?', a: 'No. L’Atlante è uno strumento di supporto alla consultazione e all’organizzazione. Non certifica la conformità urbanistica o catastale e non sostituisce valutazioni, responsabilità e verifiche svolte da professionisti abilitati.' },
  { q: 'Come sarà strutturato?', a: 'Il progetto è concepito come un percorso visuale: schemi, mappe, sequenze cronologiche, checklist e tavole di confronto per rendere più leggibili passaggi e relazioni tra documenti.' },
  { q: 'Quando sarà disponibile?', a: 'La pagina presenta il concept del progetto. Struttura, contenuti e materiali saranno sottoposti a revisione professionale prima della pubblicazione.' }
];

function DocumentMockup() {
  return <div className="visual-stage" aria-label="Anteprima illustrativa di tavole e documenti tecnici">
    <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
    <div className="floating-note note-left"><span className="note-kicker">ARCHIVIO</span><strong>Documenti<br/>e fonti</strong><div className="note-lines"><i/><i/><i/></div></div>
    <div className="plan-sheet">
      <div className="sheet-top"><span>ATLANTE / 01</span><span>STATO LEGITTIMO</span></div>
      <div className="plan-grid">
        <div className="plan-room room-a"><small>01</small></div><div className="plan-room room-b"><small>02</small></div>
        <div className="plan-room room-c"><small>03</small></div><div className="plan-room room-d"><small>04</small></div>
        <div className="plan-door door-a"></div><div className="plan-door door-b"></div>
      </div>
      <div className="sheet-bottom"><span>ELABORATO GRAFICO</span><span>SCHEMA DI LETTURA</span></div>
    </div>
    <div className="floating-note note-right"><span className="note-kicker">CRONOLOGIA</span><strong>Una storia<br/>da ricostruire</strong><div className="timeline-mini"><b/><b/><b/><b/></div></div>
    <div className="stamp"><ScanLine size={15}/><span>LEGGERE<br/>COLLEGARE<br/>VERIFICARE</span></div>
  </div>;
}

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div>
    <header className="site-header">
      <a className="brand" href="#inizio" onClick={closeMenu}><span className="brand-mark"><Layers3 size={19}/></span><span>ATLANTI <em>VISIVI</em><small>PROFESSIONALI</small></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Apri menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#approccio" onClick={closeMenu}>L’approccio</a><a href="#contenuti" onClick={closeMenu}>Cosa contiene</a><a href="#destinatari" onClick={closeMenu}>A chi si rivolge</a><a href="#faq" onClick={closeMenu}>FAQ</a>
        <a className="nav-cta" href="#progetto" onClick={closeMenu}>Scopri il progetto <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="inizio">
        <div className="hero-grain"></div>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow light"><span></span> UN NUOVO MODO DI LEGGERE LA DOCUMENTAZIONE</div>
            <h1>Lo stato legittimo.<br/><i>Un percorso più chiaro,</i><br/>pagina dopo pagina.</h1>
            <p className="hero-lead">Un atlante visuale per mettere in ordine documenti, collegare informazioni e ricostruire la storia edilizia di un immobile con metodo.</p>
            <div className="hero-actions"><a className="button button-gold" href="#progetto">Esplora il progetto <ArrowRight size={17}/></a><a className="text-link light-link" href="#approccio">Scopri l’approccio <ArrowDown size={15}/></a></div>
            <div className="hero-proof"><span><Check size={14}/> Pensato per i professionisti tecnici</span><span><Check size={14}/> Struttura visuale e operativa</span></div>
          </div>
          <DocumentMockup/>
        </div>
        <div className="hero-footer"><span>ATLANTE VISIVO / CONCEPT 001</span><span>DOCUMENTI · CRONOLOGIA · LETTURA</span></div>
      </section>

      <section className="intro section-pad" id="progetto">
        <div className="section-index">01 / IL PROGETTO</div>
        <div className="intro-grid">
          <h2>Quando i documenti<br/>ci sono, ma <i>il quadro</i><br/><i>non è ancora chiaro.</i></h2>
          <div className="intro-text"><p className="large-text">Ricostruire lo stato legittimo può significare attraversare archivi, pratiche, elaborati, varianti e informazioni che non sempre dialogano tra loro.</p><p>L’Atlante nasce da un’esigenza concreta: trasformare una materia complessa in un percorso di lettura più ordinato, visuale e comprensibile. Non una scorciatoia, ma una mappa per orientarsi nel lavoro.</p><a className="underlined-link" href="#approccio">Il metodo in tre passaggi <ArrowRight size={16}/></a></div>
        </div>
      </section>

      <section className="approach section-pad" id="approccio">
        <div className="section-heading"><div><div className="section-index">02 / L’APPROCCIO</div><h2>Tre gesti. Un metodo<br/><i>più leggibile.</i></h2></div><p>Un percorso che aiuta a passare da informazioni frammentate a una visione d’insieme, senza perdere di vista le verifiche necessarie.</p></div>
        <div className="steps-grid">
          <article className="step-card"><div className="step-top"><span>01</span><Files size={23}/></div><div className="step-illustration stack-illus"><i/><i/><i/><b>DOC</b></div><h3>Raccogliere</h3><p>Individuare e catalogare le fonti: titoli, pratiche, elaborati, attestazioni e documenti disponibili.</p><span className="step-caption">FONTI / ARCHIVIO</span></article>
          <article className="step-card featured-step"><div className="step-top"><span>02</span><Network size={23}/></div><div className="step-illustration flow-illus"><i/><i/><i/><b>↗</b></div><h3>Collegare</h3><p>Mettere in relazione atti, date e trasformazioni per ricostruire una sequenza documentale coerente.</p><span className="step-caption">RELAZIONI / CRONOLOGIA</span></article>
          <article className="step-card"><div className="step-top"><span>03</span><FileSearch size={23}/></div><div className="step-illustration compare-illus"><i/><i/><b>≠</b></div><h3>Esaminare</h3><p>Confrontare gli elementi disponibili, annotare differenze e identificare i punti che richiedono approfondimento.</p><span className="step-caption">CONFRONTO / VERIFICHE</span></article>
        </div>
      </section>

      <section className="chronology section-pad">
        <div className="chronology-copy"><div className="section-index">03 / LA LOGICA VISIVA</div><h2>Ogni documento<br/>racconta un pezzo.<br/><i>La sequenza racconta</i><br/><i>la storia.</i></h2><p>Una linea del tempo aiuta a visualizzare le tappe documentali e le trasformazioni da approfondire, rendendo più immediati i collegamenti tra gli elementi.</p><a className="underlined-link" href="#contenuti">Guarda la struttura <ArrowRight size={16}/></a></div>
        <div className="timeline-board"><div className="board-label">ESEMPIO SCHEMATICO / SEQUENZA DOCUMENTALE</div><div className="timeline-line"><div className="time-event"><span className="time-dot"/><small>FASE 01</small><strong>Titolo originario</strong><p>Fonte iniziale</p><div className="mini-doc"><i/><i/><i/></div></div><div className="time-event"><span className="time-dot"/><small>FASE 02</small><strong>Variazione</strong><p>Atto successivo</p><div className="mini-doc alt"><i/><i/><i/></div></div><div className="time-event"><span className="time-dot"/><small>FASE 03</small><strong>Elaborato</strong><p>Confronto grafico</p><div className="mini-plan"><i/><i/><i/><i/></div></div><div className="time-event"><span className="time-dot"/><small>FASE 04</small><strong>Verifica</strong><p>Punto da chiarire</p><div className="question-mark">?</div></div></div><div className="board-foot"><span>SCHEMA DIDATTICO, NON RIFERITO A UN CASO REALE</span><span>01 — 04</span></div></div>
      </section>

      <section className="contents section-pad" id="contenuti">
        <div className="section-heading"><div><div className="section-index">04 / DENTRO L’ATLANTE</div><h2>Una materia complessa,<br/><i>organizzata per temi.</i></h2></div><p>Un’architettura di contenuti pensata per accompagnare il professionista tra concetti, documenti e strumenti di lavoro.</p></div>
        <div className="contents-grid">
          {[
            ['01','Il quadro di riferimento','Concetti fondamentali e lessico per orientarsi nella materia.','A1'],
            ['02','Le fonti documentali','Tipologie di atti, elaborati e archivi da individuare.','B2'],
            ['03','La ricostruzione cronologica','Date, sequenze e relazioni tra i passaggi documentali.','C3'],
            ['04','La lettura degli elaborati','Elementi grafici e criteri per impostare il confronto.','D4'],
            ['05','Le difformità da approfondire','Come annotare scostamenti, dubbi e aspetti non risolti.','E5'],
            ['06','La sintesi del fascicolo','Una visione d’insieme ordinata e tracciabile.','F6']
          ].map(([n,title,desc,code]) => <article className="content-row" key={n}><span className="content-number">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="content-code">{code}</span><ArrowUpRight size={18}/></article>)}
        </div>
        <p className="content-note"><Sparkles size={15}/> Struttura editoriale preliminare: i moduli definitivi saranno verificati e sviluppati con professionisti del settore.</p>
      </section>

      <section className="contrast section-pad">
        <div className="section-index">05 / IL VALORE DELLA VISUALIZZAZIONE</div><h2>Non semplificare la realtà.<br/><i>Rendere visibili le relazioni.</i></h2>
        <div className="contrast-grid"><div className="contrast-panel old-panel"><span className="panel-tag">SENZA UNA STRUTTURA</span><div className="paper-pile"><i/><i/><i/><i/><i/><i/></div><h3>Informazioni disperse</h3><p>Documenti consultati separatamente, passaggi difficili da collegare, annotazioni non sempre uniformi.</p></div><div className="contrast-arrow"><ArrowRight size={22}/></div><div className="contrast-panel new-panel"><span className="panel-tag">CON UNA MAPPA VISIVA</span><div className="map-visual"><b>FONTE</b><i/><b>DATA</b><i/><b>CONFRONTO</b><i/><b>NOTA</b></div><h3>Un quadro organizzato</h3><p>Una traccia visuale per ordinare gli elementi, documentare i collegamenti e individuare ciò che resta da verificare.</p></div></div>
      </section>

      <section className="audience section-pad" id="destinatari"><div className="audience-copy"><div className="section-index">06 / A CHI SI RIVOLGE</div><h2>Per chi lavora<br/>ogni giorno con<br/><i>la complessità edilizia.</i></h2><p>Un supporto visuale pensato per professionisti che hanno bisogno di orientarsi tra documenti, elaborati e ricostruzioni tecniche.</p></div><div className="audience-list"><div><span>01</span><ClipboardList/><strong>Geometri</strong><small>Pratiche, rilievi e documentazione edilizia</small></div><div><span>02</span><Layers3/><strong>Architetti</strong><small>Progetti, trasformazioni e lettura degli elaborati</small></div><div><span>03</span><ScanLine/><strong>Ingegneri</strong><small>Analisi tecnica e organizzazione delle verifiche</small></div></div></section>

      <section className="disclaimer"><ShieldCheck size={22}/><div><strong>Uno strumento di supporto, non una certificazione.</strong><p>L’Atlante Visivo ha finalità informative e organizzative. Non attesta né certifica lo stato legittimo, la conformità urbanistica o catastale di un immobile. Ogni valutazione deve essere svolta dal professionista abilitato sulla base della documentazione e della normativa applicabile al caso concreto.</p></div></section>

      <section className="faq-section section-pad" id="faq"><div className="faq-title"><div className="section-index">07 / DOMANDE FREQUENTI</div><h2>Le risposte,<br/><i>senza giri di parole.</i></h2></div><div className="faq-list">{faqs.map((f,i)=><div className={openFaq===i?'faq-item faq-active':'faq-item'} key={f.q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{f.q}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{f.a}</p>}</div>)}</div></section>

      <section className="closing"><div className="closing-inner"><div className="eyebrow light"><span></span> ATLANTI VISIVI PROFESSIONALI</div><h2>Più ordine nelle fonti.<br/><i>Più chiarezza nel percorso.</i></h2><p>Stiamo sviluppando un nuovo modo di esplorare e organizzare una materia tecnica complessa.</p><a className="button button-gold" href="mailto:info@atlantivisivi.it?subject=Atlante%20Visivo%20dello%20Stato%20Legittimo">Richiedi informazioni <ArrowUpRight size={17}/></a><small>PROGETTO IN FASE DI SVILUPPO</small></div></section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#inizio"><span className="brand-mark"><Layers3 size={18}/></span><span>ATLANTI <em>VISIVI</em><small>PROFESSIONALI</small></span></a><p>Strumenti visuali per comprendere e organizzare la complessità.</p><span>© 2026 ATLANTI VISIVI PROFESSIONALI</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);