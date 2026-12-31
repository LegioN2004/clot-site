import Specimen from './Specimen'
import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const repo = 'https://github.com/LegioN2004/Clot'
const sourceGuide = repo + '#prerequisites--build-instructions'
function Logo(){return <a className="logo flex items-center gap-2" href="#top" aria-label="Clot home"><span className="drop"/>clot<span className="logo-period">.</span></a>}
function App(){
  return <div id="top" className="shell">
    <header className="flex items-center justify-between"><Logo/><nav className="flex items-center"><a className="docs" href={repo+'#readme'}>Docs</a><a className="nav-btn" href={repo}>GitHub ↗</a></nav></header>
    <main>
      <section className="hero grid items-center"><div><a className="version" href={repo+'/releases/tag/v0.3.2'}><i/> CLOT CLI <b>/</b> V0.3.2</a><h1>Your disk is<br/><em>bleeding.</em></h1><p className="intro">Three model managers. One llama. Somehow, three copies. Clot sniffs out duplicate AI weights before your SSD needs a transfusion.</p><div className="actions flex flex-wrap gap-3"><a className="primary" href={sourceGuide}><span aria-hidden="true">⌘</span> Get Clot</a></div></div><Specimen/></section>
      <section className="engines flex flex-wrap items-center justify-between gap-5" aria-label="Supported model sources"><span className="mono">SCANS ACROSS</span>{['Ollama','LM Studio','Hugging Face','llama.cpp','Custom dirs'].map(name=><span key={name}>{name}</span>)}</section>
      <section className="build"><div className="mono kicker">/ BUILT IN BLOOD</div><h2>One tiny binary.<br/><em>Zero bedside manner.</em></h2><p>Written entirely in <a href="https://blood-lang.org/">Blood</a> with its standard library. Run a scan, inspect a GGUF header, or preview a move. Clot shows the plan before you apply it.</p><a className="primary" href={sourceGuide}>Build from source</a></section>
    </main><footer className="flex flex-wrap items-center justify-between gap-4"><Logo/><span className="mono">LOCAL AI MODEL MANAGEMENT</span><a href="#top">Back to top ↑</a></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>)
