import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Specimen from './Specimen'
import './style.css'

const repo = 'https://github.com/LegioN2004/Clot'
const sourceGuide = repo + '#prerequisites--build-instructions'
const cases = [
  {cmd:'scan', title:'Take its vitals.', text:'Find the weights hiding across your model folders. Clot brings them into one local index.', rows:[['Ollama','llama.gguf'],['LM Studio','llama-copy.gguf'],['Custom','tiny.gguf']], result:'3 model files discovered'},
  {cmd:'duplicates', title:'Catch the twins.', text:'Different names? Cute disguise. Clot checks file sizes, samples their contents, then reads every byte of a match for a full BLAKE3 comparison.', rows:[['llama.gguf','4 GiB'],['llama-copy.gguf','4 GiB']], result:'1 duplicate group · 4 GiB recoverable'},
  {cmd:'storage', title:'Read the damage.', text:'See how much space your models occupy, how much they already share through hard links, and how much you could recover.', rows:[['Model files','3'],['Physical storage','9 GiB'],['Already hard-linked','0 B']], result:'Potential recovery · 4 GiB'}
]
function Logo(){return <a className="logo flex items-center gap-2" href="#top" aria-label="Clot home"><span className="drop"/>clot<span className="logo-period">.</span></a>}
function App(){
  const [selected, select] = useState(0)
  const example = cases[selected]
  return <div id="top" className="shell">
    <header className="flex items-center justify-between"><Logo/><nav className="flex items-center"><a href="#lab">Command lab</a><a className="docs" href={repo+'#readme'}>Docs</a><a className="nav-btn" href={repo}>GitHub ↗</a></nav></header>
    <main>
      <section className="hero grid items-center"><div><a className="version" href={repo+'/releases/tag/v0.3.2'}><i/> CLOT CLI <b>/</b> V0.3.2</a><h1>Your disk is<br/><em>bleeding.</em></h1><p className="intro">Three model managers. One llama. Somehow, three copies. Clot sniffs out duplicate AI weights before your SSD needs a transfusion.</p><div className="actions flex flex-wrap gap-3"><a className="primary" href={sourceGuide}><span aria-hidden="true">⌘</span> Get Clot</a><a className="secondary" href="#lab">Explore the CLI</a></div></div><Specimen/></section>
      <section className="engines flex flex-wrap items-center justify-between gap-5" aria-label="Supported model sources"><span className="mono">SCANS ACROSS</span>{['Ollama','LM Studio','Hugging Face','llama.cpp','Custom dirs'].map(name=><span key={name}>{name}</span>)}</section>
      <section id="lab" className="lab"><div className="mono kicker">/ COMMAND LAB</div><h2>Run the bloodwork.</h2><div className="labgrid grid"><div><div className="flex flex-wrap gap-2" role="group" aria-label="Choose a sample command">{cases.map((item,i)=><button key={item.cmd} aria-pressed={i===selected} onClick={()=>select(i)}>{item.cmd}</button>)}</div><h3>{example.title}</h3><p>{example.text}</p></div><div className="terminal" aria-live="polite"><div className="terminal-bar flex justify-between"><span>● ● ●</span> SAMPLE SESSION</div><div className="output"><strong>$ clot {example.cmd}</strong>{example.rows.map(([label,value])=><div className="line flex justify-between gap-3" key={label}><span>{label}</span><span>{value}</span></div>)}<div className="result">✓ {example.result}</div></div></div></div></section>
      <section className="build"><div className="mono kicker">/ BUILT IN BLOOD</div><h2>One tiny binary.<br/><em>Zero bedside manner.</em></h2><p>Written entirely in <a href="https://blood-lang.org/">Blood</a> with its standard library. Run a scan, inspect a GGUF header, or preview a move. Clot shows the plan before you apply it.</p><a className="primary" href={sourceGuide}>Build from source</a></section>
    </main><footer className="flex flex-wrap items-center justify-between gap-4"><Logo/><span className="mono">LOCAL AI MODEL MANAGEMENT</span><a href="#top">Back to top ↑</a></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>)
