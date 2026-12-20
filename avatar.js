function drawAvatar(o){
  const tier=o.tier||0,sad=!!o.sad,g=o.gear||{},id=o.id||'a';
  const m=Math.max(0,Math.min(1.3,o.mass!=null?o.mass:[0,.3,.58,.9,1.3][Math.min(4,tier)]));
  const rc=sad?'#6a6680':(o.col||'#00f0ff');
  const L='#0b0a10',LW=2.4;
  const pale=1-m;
  const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
  let skin=mix('#a9805f','#9a5f3c',m),skinS=mix('#7e5d48','#6b3d24',m);
  if(sad){skin='#7d716c';skinS='#5b524f'}
  const sw=22+m*38,wa=15+m*13,nk=5+m*8,arm=7+m*12,fore=6+m*9,leg=9+m*9;
  const hunch=sad?1:pale*.8,shY=114+hunch*5,hipY=184,hx=100+hunch*2,hy=74+hunch*7;
  const tilt=sad?12:hunch*6;
  let s=`<defs><radialGradient id="${id}ag"><stop offset="0" stop-color="${rc}" stop-opacity="${sad?0:.18+tier*.17}"/><stop offset="1" stop-color="${rc}" stop-opacity="0"/></radialGradient><filter id="${id}gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  s+=`<g class="aura"><ellipse cx="100" cy="150" rx="${70+tier*12}" ry="${112+tier*8}" fill="url(#${id}ag)"/></g>`;
  if(!sad&&tier>=2)s+=`<g class="ring" style="transform-origin:100px 150px">${Array.from({length:8+tier*4},(_,i)=>{const n=8+tier*4,a=i/n*6.283;return `<rect x="${100+Math.cos(a)*(72+tier*8)}" y="${150+Math.sin(a)*(108+tier*6)}" width="${2+i%3}" height="${2+i%3}" fill="${rc}" transform="rotate(45 ${100+Math.cos(a)*(72+tier*8)} ${150+Math.sin(a)*(108+tier*6)})"/>`}).join('')}</g>`;
  s+=`<ellipse cx="100" cy="268" rx="${46+m*26}" ry="6" fill="#000" opacity=".55"/>`;
  if(g.platine)s+=`<g stroke="${L}" stroke-width="2"><path d="M140 236 h56 v26 h-56z" fill="#16141f"/><path d="M140 236 h56 l-4 -6 h-48z" fill="#25223a"/></g><ellipse cx="164" cy="232" rx="16" ry="4" fill="#05040a"/><g class="spin" style="transform-origin:164px 232px"><ellipse cx="164" cy="232" rx="16" ry="4" fill="none" stroke="${rc}" stroke-width="1" stroke-dasharray="5 3" filter="url(#${id}gl)"/></g><path d="M186 226 L178 234" stroke="#d8dbe8" stroke-width="2"/><path d="M144 252 h48" stroke="${rc}" stroke-width="2" filter="url(#${id}gl)"/>`;
  const P=(d,f)=>`<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>`;
  const F=(d,f)=>`<path d="${d}" fill="${f}"/>`;
  s+=`<g class="body" style="transform-origin:100px 262px">`;
  // legs
  const pant=tier>=2?'#1a1826':'#3a3646',pantS=tier>=2?'#0f0e17':'#2a2734';
  const lx=100-wa*.55,rx=100+wa*.55,kneeY=226;
  for(const [x,dir] of [[lx,-1],[rx,1]]){
    s+=P(`M${x-leg} ${hipY} L${x+leg*.9} ${hipY} L${x+leg*.8+dir*2} ${kneeY} L${x+leg*.75} 256 L${x-leg*.75} 256 L${x-leg*.9+dir*2} ${kneeY}Z`,pant);
    s+=F(`M${x+leg*.2} ${hipY+3} L${x+leg*.8} ${hipY+3} L${x+leg*.7} 254 L${x+leg*.25} 254Z`,pantS);
    if(tier>=3)s+=P(`M${x-leg*.85} ${kneeY-8} h${leg*1.7} v14 h${-leg*1.7}z`,'#24213a')+`<path d="M${x-3} ${kneeY-2} l6 3" stroke="${rc}" stroke-width="2" filter="url(#${id}gl)"/>`;
    const sx=x+dir*3;
    s+=P(`M${sx-leg-4} 266 L${sx-leg-2} 255 L${sx+leg+2} 254 Q${sx+leg+8} 258 ${sx+leg+7} 266Z`,'#eceaf4');
    s+=`<path d="M${sx-leg-4} 265 H${sx+leg+7}" stroke="${tier>=1?rc:'#9a96ad'}" stroke-width="2.6" ${tier>=1&&!sad?`filter="url(#${id}gl)"`:''}/>`;
  }
  // torso
  const T=[`M${100-sw} ${shY}`,`Q100 ${shY-10-m*6} ${100+sw} ${shY}`,`L${100+sw-3-m*4} ${shY+30}`,`L${100+wa} ${hipY}`,`L${100-wa} ${hipY}`,`L${100-sw+3+m*4} ${shY+30}Z`].join(' ');
  const outfitTier=Math.min(3,tier);
  if(outfitTier===0){
    const tsw=sw+6,tw=wa+12;
    s+=P(`M${100-tsw} ${shY+2} Q100 ${shY-8} ${100+tsw} ${shY+2} L${100+tw} ${hipY+8} L${100-tw} ${hipY+8}Z`,sad?'#55525e':'#77738a');
    s+=F(`M${100+6} ${shY+4} L${100+tsw-2} ${shY+4} L${100+tw-2} ${hipY+6} L${100+10} ${hipY+6}Z`,sad?'#46434f':'#615d72');
    s+=`<path d="M92 ${shY-3} Q100 ${shY+6} 108 ${shY-3}" fill="none" stroke="${L}" stroke-width="2"/><path d="M90 ${shY+40} l4 10 M110 ${shY+56} l-3 9" stroke="${L}" stroke-width="1.4" opacity=".6"/>`;
  }else{
    const cloth=outfitTier===1?'#1d1b29':'#15131f',clothS='#0c0b13';
    s+=P(T,outfitTier>=3?skin:cloth);
    if(outfitTier>=3){
      s+=F(`M100 ${shY+2} L${100+sw-4} ${shY+4} L${100+sw-7-m*4} ${shY+30} L${100+wa-1} ${hipY-2} L100 ${hipY-2}Z`,skinS);
      const pc=shY+22;
      s+=`<g fill="none" stroke="${L}" stroke-width="2" stroke-linecap="round"><path d="M${100-sw*.62} ${pc} Q${100-sw*.3} ${pc+10} 100 ${pc+4} Q${100+sw*.3} ${pc+10} ${100+sw*.62} ${pc}"/><path d="M100 ${pc+6} V${hipY-8}"/>${[0,1,2].map(i=>`<path d="M${100-wa*.6} ${pc+16+i*12} h${wa*.45} M${100+wa*.15} ${pc+16+i*12} h${wa*.45}"/>`).join('')}<path d="M${100-wa-2} ${hipY-26} L${100-wa*.4} ${hipY-4} M${100+wa+2} ${hipY-26} L${100+wa*.4} ${hipY-4}"/></g>`;
      // open sleeveless jacket
      s+=P(`M${100-sw-2} ${shY-2} L${100-sw*.35} ${shY-6} L${100-wa*.55} ${hipY+4} L${100-wa-4} ${hipY+4} L${100-sw+2} ${shY+30}Z`,cloth);
      s+=P(`M${100+sw+2} ${shY-2} L${100+sw*.35} ${shY-6} L${100+wa*.55} ${hipY+4} L${100+wa+4} ${hipY+4} L${100+sw-2} ${shY+30}Z`,clothS);
      s+=`<g filter="url(#${id}gl)" stroke="${rc}" stroke-width="2" fill="none"><path d="M${100-sw*.35} ${shY-5} L${100-wa*.55} ${hipY+3}"/><path d="M${100+sw*.35} ${shY-5} L${100+wa*.55} ${hipY+3}"/></g>`;
      s+=P(`M${100-sw*.6} ${shY-4} Q100 ${shY-22-m*6} ${100+sw*.6} ${shY-4} Q100 ${shY-10} ${100-sw*.6} ${shY-4}Z`,'#22202f');
    }else{
      s+=F(`M100 ${shY} L${100+sw-3} ${shY+3} L${100+sw-6} ${shY+30} L${100+wa-1} ${hipY-1} L100 ${hipY-1}Z`,clothS);
      if(outfitTier===2){s+=`<path d="M100 ${shY-4} V${hipY}" stroke="#d8dbe8" stroke-width="1.6"/><path d="M${100-wa} ${hipY-3} H${100+wa}" stroke="${rc}" stroke-width="2.4" filter="url(#${id}gl)"/><text x="${100-wa*.5}" y="${shY+34}" font-family="Share Tech Mono,monospace" font-size="7" fill="${rc}" filter="url(#${id}gl)">LCK</text>`}
      else s+=`<path d="M92 ${shY-3} Q100 ${shY+5} 108 ${shY-3}" fill="none" stroke="${L}" stroke-width="2"/>`;
    }
  }
  // arms
  const arms=[[-1,100-sw+2],[1,100+sw-2]];
  for(const [d,x0] of arms){
    const cyber=g.bras&&d===1;
    const ex=x0+d*(arm*.9+6),ey=shY+(hipY-shY)*.48,hx2=ex+d*(2-m*2),hy2=hipY+14+hunch*6;
    const up=`M${x0-d*2} ${shY-4} Q${x0+d*(arm*1.6+4)} ${shY+8} ${ex+d*arm*.55} ${ey} L${ex-d*arm*.6} ${ey} Q${x0-d*arm*.4} ${shY+20} ${x0-d*arm*.6} ${shY+6}Z`;
    const lo=`M${ex+d*fore*.6} ${ey-2} Q${ex+d*fore*1.1} ${ey+18} ${hx2+d*fore*.55} ${hy2-6} L${hx2-d*fore*.55} ${hy2-6} Q${ex-d*fore*.3} ${ey+16} ${ex-d*fore*.7} ${ey-2}Z`;
    const sleeve=tier===0?(sad?'#55525e':'#77738a'):tier<3?'#1d1b29':null;
    const sk=cyber?'#c9cede':skin,skS=cyber?'#7b8199':skinS;
    s+=P(up,tier<3&&!cyber&&tier!==0?sleeve:sk);
    s+=F(`M${ex+d*arm*.45} ${ey-1} Q${x0+d*(arm*1.3)} ${shY+10} ${x0+d*2} ${shY}`,'none');
    s+=P(lo,sk);
    if(tier===0&&!cyber)s+=P(`M${x0-d*3} ${shY-5} Q${x0+d*(arm*2+6)} ${shY+4} ${x0+d*(arm*1.6+8)} ${shY+30} L${x0+d*2} ${shY+34}Z`,sleeve);
    if(!cyber&&tier>=3)s+=`<path d="M${ex+d*arm*.1} ${shY+14} Q${ex+d*arm*.4} ${shY+24} ${ex+d*arm*.2} ${ey-4}" fill="none" stroke="${skS}" stroke-width="${3+m*3}" stroke-linecap="round"/>`;
    s+=F(`M${hx2} ${hy2-6} L${hx2+d*fore*.5} ${hy2-6} Q${ex+d*fore} ${ey+18} ${ex+d*fore*.55} ${ey}Z`,skS);
    if(cyber){s+=`<g stroke="${L}" stroke-width="1.6"><path d="M${ex-arm*.6} ${ey} H${ex+arm*.55}"/><path d="M${x0} ${shY+12} L${ex} ${ey-6}" stroke="#5b6078"/></g><circle cx="${ex}" cy="${ey}" r="${3+m*2}" fill="${rc}" class="blink" filter="url(#${id}gl)"/><path d="M${ex+fore*.2} ${ey+6} L${hx2+fore*.1} ${hy2-10}" stroke="${rc}" stroke-width="1.6" filter="url(#${id}gl)"/>`}
    if(g.tatouages&&d===-1&&!sad)s+=`<path d="M${ex-fore*.3} ${ey+8} l${-fore*.4} 5 l${fore*.4} 5 l${-fore*.4} 5" stroke="${rc}" stroke-width="1.6" fill="none" filter="url(#${id}gl)"/>`;
    const fw=fore*1.25,fh=fore*1.35+3;
    s+=P(`M${hx2-fw*.55} ${hy2-8} h${fw*1.1} l${d*1} ${fh} h${-fw*1.1-d*2}z`,cyber?'#aeb4c8':skin);
    s+=`<path d="M${hx2-fw*.5} ${hy2-1} h${fw} M${hx2-fw*.5} ${hy2+4} h${fw}" stroke="${L}" stroke-width="1.2" opacity=".7"/>`;
    if(g.micro&&d===-1)s+=`<g transform="translate(${hx2} ${hy2-6}) rotate(-20)"><rect x="-3" y="-2" width="6" height="${16}" fill="#1b1a26" stroke="${L}" stroke-width="1.6"/><circle cx="0" cy="-8" r="7" fill="#c8ccda" stroke="${L}" stroke-width="2"/><path d="M-5 -8 h10 M-4 -11 h8 M-4 -5 h8" stroke="#555" stroke-width=".8"/></g>`;
  }
  // neck
  s+=P(`M${hx-nk} ${hy+22} L${hx+nk} ${hy+22} L${100+nk+m*6} ${shY+2} L${100-nk-m*6} ${shY+2}Z`,skin);
  s+=F(`M${hx} ${hy+24} L${hx+nk} ${hy+24} L${100+nk+m*6} ${shY} L100 ${shY}Z`,skinS);
  if(m>.6)s+=`<path d="M${100-nk-m*6} ${shY} L${100-sw*.5} ${shY-3} M${100+nk+m*6} ${shY} L${100+sw*.5} ${shY-3}" stroke="${L}" stroke-width="2"/>`;
  if(g.tatouages&&!sad)s+=`<path d="M${hx-nk+2} ${hy+28} l3 4 l3 -4 l3 4" stroke="${rc}" stroke-width="1.4" fill="none" filter="url(#${id}gl)"/>`;
  if(g.casque)s+=`<path d="M${hx-15} ${hy+30} Q${hx} ${hy+44} ${hx+15} ${hy+30}" stroke="${L}" stroke-width="5" fill="none"/><path d="M${hx-15} ${hy+30} Q${hx} ${hy+44} ${hx+15} ${hy+30}" stroke="#2a2838" stroke-width="2.5" fill="none"/>`+P(`M${hx-22} ${hy+22} h10 v16 h-10z`,'#1b1a26')+P(`M${hx+12} ${hy+22} h10 v16 h-10z`,'#1b1a26')+`<circle cx="${hx-17}" cy="${hy+30}" r="2.2" fill="${rc}" filter="url(#${id}gl)"/><circle cx="${hx+17}" cy="${hy+30}" r="2.2" fill="${rc}" filter="url(#${id}gl)"/>`;
  // head
  const fw2=17+m*5,jaw=11+m*7;
  s+=`<g transform="rotate(${tilt} ${hx} ${hy+20})">`;
  s+=P(`M${hx-fw2-3} ${hy+2} q-4 4 0 10 l3 -1z`,skin)+P(`M${hx+fw2+3} ${hy+2} q4 4 0 10 l-3 -1z`,skin);
  s+=P(`M${hx-fw2} ${hy-14} Q${hx} ${hy-28} ${hx+fw2} ${hy-14} L${hx+fw2} ${hy+6} L${hx+jaw} ${hy+22} L${hx-jaw} ${hy+22} L${hx-fw2} ${hy+6}Z`,skin);
  s+=F(`M${hx+4} ${hy-20} Q${hx+fw2} ${hy-18} ${hx+fw2-1} ${hy+5} L${hx+jaw-1} ${hy+20} L${hx+6} ${hy+21}Z`,skinS);
  if(tier===0){
    s+=P(`M${hx-fw2-2} ${hy-6} L${hx-fw2-4} ${hy-20} L${hx-12} ${hy-30} L${hx-8} ${hy-24} L${hx-2} ${hy-33} L${hx+2} ${hy-25} L${hx+10} ${hy-32} L${hx+10} ${hy-24} L${hx+fw2+4} ${hy-24} L${hx+fw2+2} ${hy-6} L${hx+fw2-3} ${hy-14} L${hx+4} ${hy-16} L${hx-4} ${hy-11} L${hx-10} ${hy-16}Z`,'#2a2120');
  }else{
    s+=P(`M${hx-fw2-1} ${hy-6} L${hx-fw2+1} ${hy-20} Q${hx} ${hy-32} ${hx+fw2-1} ${hy-20} L${hx+fw2+1} ${hy-6} L${hx+fw2-2} ${hy-14} Q${hx} ${hy-20} ${hx-fw2+2} ${hy-14}Z`,'#14100f');
    s+=`<path d="M${hx-fw2} ${hy-8} L${hx-fw2+1} ${hy-15} M${hx+fw2} ${hy-8} L${hx+fw2-1} ${hy-15}" stroke="#14100f" stroke-width="2" opacity=".5"/>`;
    if(tier>=3)s+=`<path d="M${hx-fw2+3} ${hy-18} l6 -3 l4 3" stroke="${sad?'#555':rc}" stroke-width="1.6" fill="none" ${sad?'':`filter="url(#${id}gl)"`}/>`;
  }
  const ey2=hy-2;
  if(g.visiere){s+=P(`M${hx-fw2-1} ${ey2-5} L${hx+fw2+1} ${ey2-5} L${hx+fw2-1} ${ey2+4} L${hx-fw2+1} ${ey2+4}Z`,'#06050b');s+=`<path d="M${hx-fw2+2} ${ey2-1} H${hx+fw2-2}" stroke="${rc}" stroke-width="2" opacity=".45"/><rect class="scan" x="${hx-fw2+2}" y="${ey2-2.5}" width="7" height="3" fill="${rc}" filter="url(#${id}gl)"/>`}
  else{
    const lid=sad||tier===0?2.4:0;
    for(const d of[-1,1]){const x=hx+d*8;
      s+=`<path d="M${x-5} ${ey2} Q${x} ${ey2-4+lid} ${x+5} ${ey2} Q${x} ${ey2+3} ${x-5} ${ey2}Z" fill="#f2efe8" stroke="${L}" stroke-width="1.6"/><circle cx="${x+d*-0.5}" cy="${ey2+.3}" r="1.8" fill="${L}"/>`;
      if(tier===0||sad)s+=`<path d="M${x-5} ${ey2+4} Q${x} ${ey2+8} ${x+5} ${ey2+4}" stroke="#5a3f5c" stroke-width="2" fill="none"/><path d="M${x-4} ${ey2+7} Q${x} ${ey2+10} ${x+4} ${ey2+7}" stroke="#5a3f5c" stroke-width="1.2" fill="none" opacity=".6"/>`;
      s+=tier===0||sad?`<path d="M${x-5} ${ey2-6+d*0} L${x+5} ${ey2-5-d*1.5}" stroke="${L}" stroke-width="1.8"/>`:`<path d="M${x-d*-6} ${ey2-5} L${x+d*6} ${ey2-8}" stroke="${L}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
  }
  s+=`<path d="M${hx} ${ey2+2} L${hx-2} ${ey2+10} L${hx+2} ${ey2+10}" stroke="${L}" stroke-width="1.4" fill="none"/>`;
  const my=hy+15;
  s+=tier===0||sad?`<path d="M${hx-5} ${my+1} Q${hx} ${my-2} ${hx+5} ${my+1}" stroke="${L}" stroke-width="1.8" fill="none"/>`
    :tier>=3?`<path d="M${hx-7} ${my-1} L${hx+7} ${my-3} L${hx+5} ${my+2} L${hx-5} ${my+2}Z" fill="#f2efe8" stroke="${L}" stroke-width="1.6"/><path d="M${hx-2} ${my-2} v4 M${hx+2} ${my-2.5} v4" stroke="${L}" stroke-width=".8"/>`
    :`<path d="M${hx-6} ${my} Q${hx+1} ${my+3} ${hx+7} ${my-2}" stroke="${L}" stroke-width="1.8" fill="none"/>`;
  if(m>.5)s+=`<path d="M${hx-jaw+2} ${hy+19} L${hx-jaw+6} ${hy+14} M${hx+jaw-2} ${hy+19} L${hx+jaw-6} ${hy+14}" stroke="${L}" stroke-width="1.2" opacity=".6"/>`;
  if(tier>=4&&!sad)s+=`<path d="M${hx-4} ${my+5} q4 4 8 0" stroke="#14100f" stroke-width="2.4" fill="none"/>`;
  s+=`</g></g>`;
  if(sad)s+=`<path d="M${hx+24} ${hy-26} q2 5 0 7 q-2 -2 0 -7z" fill="#8fb4ff"/>`;
  return s;
}
const AVATAR_CSS=`.body{animation:breathe 3.4s ease-in-out infinite}.aura{animation:pulse 3.4s ease-in-out infinite;transform-origin:100px 150px}.ring{animation:rot 24s linear infinite}.spin{animation:rot 2s linear infinite}.scan{animation:scan 2.2s ease-in-out infinite alternate}.blink{animation:blink 1.6s steps(2) infinite}.sad .body{animation-duration:6s}
@keyframes breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.014) translateY(-1px)}}
@keyframes pulse{0%,100%{opacity:.75;transform:scale(.97)}50%{opacity:1;transform:scale(1.03)}}
@keyframes rot{to{transform:rotate(360deg)}}
@keyframes scan{from{transform:translateX(0)}to{transform:translateX(26px)}}
@keyframes blink{50%{opacity:.25}}`;
