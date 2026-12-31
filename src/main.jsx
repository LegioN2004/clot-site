import cases from './sessions.json'
import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Specimen from './Specimen'
import './style.css'

const repo = 'https://github.com/LegioN2004/Clot'
const sourceGuide = repo + '#prerequisites--build-instructions'
function Logo(){return <a className="logo flex items-center gap-2" href="#top" aria-label="Clot home"><span className="drop"/>clot<span className="logo-period">.</span></a>}
function App(){
  const [selected, select] = useState(0)
  const example = cases[selected]
  return <div id="top" className="shell">
    <header className="flex items-center justify-between"><Logo/><nav className="flex items-center"><a href="#lab">Command lab</a><a className="docs" href={repo+'#readme'}>Docs</a><a className="nav-btn" href={repo}>GitHub ↗</a></nav></header>
    <main>
      <section className="hero grid items-center"><div><a className="version" href={repo+'/releases/tag/v0.3.2'}><i/> CLOT CLI <b>/</b> V0.3.2</a><h1>Your disk is<br/><em>bleeding.</em></h1><p className="intro">Three model managers. One llama. Somehow, three copies. Clot sniffs out duplicate AI weights before your SSD needs a transfusion.</p><div className="actions flex flex-wrap gap-3"><a className="primary" href={sourceGuide}><span aria-hidden="true">⌘</span> Get Clot</a><a className="secondary" href="#lab">Explore the CLI</a></div></div><Specimen/></section>
      <section className="engines flex flex-wrap items-center justify-between gap-5" aria-label="Supported model sources"><span className="mono">SCANS ACROSS</span>{['Ollama','LM Studio','Hugging Face','llama.cpp','Custom dirs'].map(name=><span key={name}>{name}</span>)}</section>
      <section id="lab" className="lab"><div className="mono kicker">/ COMMAND LAB</div><h2>Run the bloodwork.</h2><p className="lab-intro">Inside one isolated Mac test: nine real model files, five engines, and 780.60 MiB of duplicate weights. Pick a command to read its field notes.</p><div className="labgrid grid"><div><div className="flex flex-wrap gap-2" role="group" aria-label="Choose a sample command">{cases.map((item,i)=><button key={item.cmd} aria-pressed={i===selected} onClick={()=>select(i)}>{item.cmd}</button>)}</div><h3>{example.title}</h3><p>{example.text}</p></div><div className="terminal"><div className="terminal-bar flex justify-between"><span>● ● ●</span> MACOS ARM64 · CLOT 0.3.2</div><div className="output" aria-live="polite"><strong>{example.cmd === 'duplicates' ? 'Field report · test scorecard' : 'Field report · session excerpt'}</strong><pre tabIndex="0">{example.output}</pre></div><details key={example.cmd}><summary>Command examples ({example.examples.length})</summary><pre tabIndex="0">{example.examples.map(cmd=>'$ '+cmd).join('\n\n')}</pre></details></div></div></section>
      <section className="build"><div className="mono kicker">/ DESKTOP PREVIEW · V0.4.0 IN DEVELOPMENT</div><h2>The bloodwork, windowed.</h2><div className="labgrid grid"><div><p>Clot Desktop brings the same Blood core to a native interface. Browse models, inspect their details, and preview a share or move before applying it. The Linux build has passed its desktop QA round; cross-platform checks are still underway.</p><a className="secondary mt-5" href={repo+'/tree/feature/desktop-gui/desktop'}>Explore the GUI branch</a></div><figure className="terminal"><figcaption>Clot Desktop · illustrative preview</figcaption><div className="output"><div className="mono">MODELS &nbsp; / &nbsp; DETAILS &nbsp; / &nbsp; DUPLICATES</div><h3>Storage &amp; Health</h3>{[['Logical size','1.36 GiB'],['Unique physical','1.07 GiB'],['Hard-link savings','301.70 MiB']].map(([name,value])=><div key={name} className="line flex justify-between"><span>{name}</span><b>{value}</b></div>)}</div></figure></div></section>
      <section className="build"><div className="mono kicker">/ BUILT IN BLOOD</div><h2>One tiny binary.<br/><em>Zero bedside manner.</em></h2><p>Written entirely in <a href="https://blood-lang.org/">Blood</a> with its standard library. Run a scan, inspect a GGUF header, or preview a move. Clot shows the plan before you apply it.</p><a className="primary" href={sourceGuide}>Build from source</a></section>
    </main><footer className="flex flex-wrap items-center justify-between gap-4"><Logo/><span className="mono">LOCAL AI MODEL MANAGEMENT</span><a href="#top">Back to top ↑</a></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>)
