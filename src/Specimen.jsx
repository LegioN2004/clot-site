import React, { useEffect, useRef } from 'react'

// Sample the two faces of a biconcave disc, then light and depth-sort the dots.
function cell(ctx, x, y, size, tilt, twist, seed) {
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const dots = []
  const count = Math.round(size * size * 0.9)
  for (let i = 0; i < count; i++) {
    const radius = Math.sqrt(random())
    const angle = random() * 2 * Math.PI
    const r2 = radius * radius
    const side = random() > 0.5 ? 1 : -1
    const rim = Math.sqrt(1 - r2)
    const thickness = 0.11 + 1.05*r2 - 0.52*r2*r2
    const z = side * rim * thickness
    const slope = side * radius * (2*rim*(1.05 - 1.04*r2) - thickness/rim)
    const nx = -slope*Math.cos(angle)*side
    const ny = -slope*Math.sin(angle)*side
    const light = Math.max(0, (-0.52*nx - 0.62*(ny*Math.cos(tilt)-side*Math.sin(tilt)) + 0.52*(ny*Math.sin(tilt)+side*Math.cos(tilt))) / Math.hypot(nx, ny, 1))
    const u = radius*Math.cos(angle)
    const v = radius*Math.sin(angle)
    const projected = v*Math.cos(tilt) - z*Math.sin(tilt)
    const tone = Math.min(1, (0.15 + light*0.85)*(0.45 + random()*0.78))
    dots.push([u*Math.cos(twist)-projected*Math.sin(twist), u*Math.sin(twist)+projected*Math.cos(twist), v*Math.sin(tilt)+z*Math.cos(tilt), tone])
  }
  dots.sort((a,b) => a[2]-b[2])
  for (const [u,v,,tone] of dots) {
    ctx.fillStyle = 'rgb('+Math.round(72+183*tone)+','+Math.round(7+77*tone**3)+','+Math.round(15+71*tone**3)+')'
    ctx.fillRect(x+u*size, y+v*size, 1.55, 1.55)
  }
}

export default function Specimen() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = ref.current.getContext('2d')
    if (!ctx) return
    ctx.setTransform(2,0,0,2,0,0)
    ctx.clearRect(0,0,520,360)
    cell(ctx, 383,65,43,1.2,-0.65,65)
    cell(ctx, 84,256,38,0.8,0.64,562)
    cell(ctx, 244,165,111,0.65,-0.48,521)
    cell(ctx, 387,255,64,1.13,0.65,981)
  }, [])
  return <figure className="scope"><div className="instrument flex items-center justify-between"><span>◉ &nbsp; SPECIMEN VIEW</span><span>RBC / 001</span></div><div className="field"><canvas ref={ref} width="1040" height="720" role="img" aria-label="Four red blood cells rendered in crimson stipple, with one large biconcave disc in focus."/><span className="cross c1">+</span><span className="cross c2">+</span></div><figcaption className="flex justify-between"><span>FIG. RBC &nbsp;/&nbsp; ERYTHROCYTES</span><span className="scale">ILLUSTRATION</span></figcaption></figure>
}
