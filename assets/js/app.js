(function(){
  'use strict';
  const minuteGroup = document.getElementById('minuteTicks');
  const majorGroup  = document.getElementById('majorTicks');
  const labelsHours = document.getElementById('labelsHours');
  const hourHand    = document.getElementById('hourHand');
  const minuteHand  = document.getElementById('minuteHand');
  const secondHand  = document.getElementById('secondHand');
  const sessionsHL  = document.getElementById('sessionsHL');
  const killHL      = document.getElementById('killHL');
  const btnTheme    = document.getElementById('toggleTheme');
  const btnSettings = document.getElementById('btnSettings');
  const panel       = document.getElementById('settingsPanel');
  const head        = document.getElementById('settingsHead');
  const btnReset    = document.getElementById('btnReset');
  const btnCloseX   = document.getElementById('btnCloseX');
  const opt_showSeconds = document.getElementById('opt_showSeconds');
  const opt_showSessions= document.getElementById('opt_showSessions');
  const opt_showKill    = document.getElementById('opt_showKill');
  const opt_darkTheme   = document.getElementById('opt_darkTheme');
  const c_neon          = document.getElementById('c_neon');
  const c_hourNum       = document.getElementById('c_hourNum');
  const s_hourNumScale  = document.getElementById('s_hourNumScale');
  const s_digitalFont   = document.getElementById('s_digitalFont');
  const s_hourLen       = document.getElementById('s_hourLen');
  const s_hourWide      = document.getElementById('s_hourWide');
  const s_minLen        = document.getElementById('s_minLen');
  const s_minWide       = document.getElementById('s_minWide');
  const s_secLen        = document.getElementById('s_secLen');
  const s_secWide       = document.getElementById('s_secWide');
  const digitalTop      = document.getElementById('digitalTop');

  const CFG = window.CLOCKBEEP_CONFIG || {};
  const TZMAP = CFG.timezones || {};
  let activeTZKey = (localStorage.getItem('cb_active_tz')||CFG.activeTZKey||'NY');
  let activeTZ = TZMAP[activeTZKey] ? TZMAP[activeTZKey].zone : 'America/New_York';

  const defaults = CFG.paletteDefaults || {};
  let palette = JSON.parse(localStorage.getItem('cb_palette')||'null') || JSON.parse(JSON.stringify(defaults));
  let hourNumScalePct = parseInt(localStorage.getItem('cb_hourNumScale')||CFG.hourNumScalePct||30,10);
  let digitalFontPx   = parseInt(localStorage.getItem('cb_digitalFontPx')||CFG.digitalFontPx||12,10);
  let hands = JSON.parse(localStorage.getItem('cb_hands')||'null') || JSON.parse(JSON.stringify(CFG.hands||{hourLen:24,hourWide:1.7,minLen:39.9,minWide:0.7,secLen:43,secWide:0.4}));
  let toggles = JSON.parse(localStorage.getItem('cb_toggles')||'null') || JSON.parse(JSON.stringify(CFG.toggles||{showSeconds:false,showSessions:true,showKill:true,lightTheme:false}));

  function polarToXY(r, deg){ const rad = deg*Math.PI/180; return { x:(r*Math.sin(rad)).toFixed(3), y:(-r*Math.cos(rad)).toFixed(3) }; }
  function ringPath(ro, ri, a0, a1){ const sweep=((a1-a0+360)%360), laf=sweep>180?1:0; const p1=polarToXY(ro,a0), p2=polarToXY(ro,a1), q1=polarToXY(ri,a1), q2=polarToXY(ri,a0); return `M ${p1.x} ${p1.y} A ${ro} ${ro} 0 ${laf} 1 ${p2.x} ${p2.y} L ${q1.x} ${q1.y} A ${ri} ${ri} 0 ${laf} 0 ${q2.x} ${q2.y} Z`; }
  function addRing(group, ro, ri, a0, a1, fill){ const P=document.createElementNS('http://www.w3.org/2000/svg','path'); P.setAttribute('d', ringPath(ro,ri,a0,a1)); P.setAttribute('fill', fill); group.appendChild(P); }
  function timeToDeg(h, m){ return ((h*60+m)/(24*60))*360; }
  function clearNode(n){ while(n.firstChild) n.removeChild(n.firstChild); }
  function hexA(hex, a){ if(typeof hex!=='string') return hex; if(hex[0]==='#') hex=hex.slice(1); if(hex.length===3){hex=hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];} const r=parseInt(hex.slice(0,2),16), g=parseInt(hex.slice(2,4),16), b=parseInt(hex.slice(4,6),16); return `rgba(${r},${g},${b},${a})`; }
  function parts(tz){ const now=Date.now(); const arr=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(now); const o={}; for(let i=0;i<arr.length;i++){ o[arr[i].type]=arr[i].value; } const d=new Date(now); return {h:+o.hour||0, m:+o.minute||0, s:+o.second||0, ms:d.getMilliseconds()}; }

  (function makeTicks(){
    for(let i=0;i<60;i++){
      const ang=i*6, isFive=i%5===0, len=isFive?4.2:2.2, w=isFive?0.9:0.6, r1=44, r2=44-len, rad=ang*Math.PI/180;
      const x1=r1*Math.sin(rad), y1=-r1*Math.cos(rad), x2=r2*Math.sin(rad), y2=-r2*Math.cos(rad);
      const L=document.createElementNS('http://www.w3.org/2000/svg','line');
      L.setAttribute('x1',x1.toFixed(3)); L.setAttribute('y1',y1.toFixed(3));
      L.setAttribute('x2',x2.toFixed(3)); L.setAttribute('y2',y2.toFixed(3));
      L.setAttribute('stroke', isFive? '#5f6b7c' : 'var(--tick)'); L.setAttribute('stroke-width', w);
      minuteGroup.appendChild(L);
    }
    const majors=[0,60,120,180,240,300];
    for(let k=0;k<majors.length;k++){
      const ang=majors[k], len=7, w=1.6, r1=44, r2=44-len, rad=ang*Math.PI/180;
      const x1=r1*Math.sin(rad), y1=-r1*Math.cos(rad), x2=r2*Math.sin(rad), y2=-r2*Math.cos(rad);
      const L=document.createElementNS('http://www.w3.org/2000/svg','line');
      L.setAttribute('x1',x1.toFixed(3)); L.setAttribute('y1',y1.toFixed(3));
      L.setAttribute('x2',x2.toFixed(3)); L.setAttribute('y2',y2.toFixed(3));
      L.setAttribute('stroke','#94a3b8'); L.setAttribute('stroke-width', w);
      majorGroup.appendChild(L);
    }
  })();

  function drawHourNumbers(){
    clearNode(labelsHours);
    const scale = Math.max(10, Math.min(60, hourNumScalePct)) / 100;
    const fontSize = 5.2 * scale;
    for(let h=0; h<24; h++){
      const ang = h*15; const r = 35; const rad = ang*Math.PI/180;
      const x = (r*Math.sin(rad)).toFixed(2);
      const y = (-r*Math.cos(rad) + fontSize/3).toFixed(2);
      const T = document.createElementNS('http://www.w3.org/2000/svg','text');
      T.setAttribute('x', x); T.setAttribute('y', y);
      T.setAttribute('font-size', fontSize.toFixed(2));
      T.setAttribute('fill', 'var(--hourNum)');
      T.setAttribute('text-anchor','middle');
      T.textContent = ('0'+h).slice(-2);
      labelsHours.appendChild(T);
    }
  }

  const R_OUT = 47.5, R_IN = 39.0;
  function drawSessions(){
    clearNode(sessionsHL); if(!toggles.showSessions) return;
    const ranges = (CFG.sessions && CFG.sessions[activeTZKey]) ? CFG.sessions[activeTZKey] : [];
    ranges.forEach(r=>{ const a0=timeToDeg(r.h0,r.m0), a1=timeToDeg(r.h1,r.m1); const fill = hexA(palette.session[r.key] || '#00ffaa', palette.alpha); if(r.h0<=r.h1){ addRing(sessionsHL, R_OUT, R_IN, a0, a1, fill); } else { addRing(sessionsHL, R_OUT, R_IN, a0, 360, fill); addRing(sessionsHL, R_OUT, R_IN, 0, a1, fill); } });
  }
  function drawKill(){
    clearNode(killHL); if(!toggles.showKill) return;
    const ranges = (CFG.killzones && CFG.killzones[activeTZKey]) ? CFG.killzones[activeTZKey] : [];
    ranges.forEach(r=>{ const a0=timeToDeg(r.h0,r.m0), a1=timeToDeg(r.h1,r.m1); const fill = hexA(palette.kill[r.key] || '#ec4899', palette.alpha); if(r.h0<=r.h1){ addRing(killHL, R_OUT-1.2, R_IN-1.2, a0, a1, fill); } else { addRing(killHL, R_OUT-1.2, R_IN-1.2, a0, 360, fill); addRing(killHL, R_OUT-1.2, R_IN-1.2, 0, a1, fill); } });
  }

  function applyPalette(){
    const r = document.documentElement.style;
    r.setProperty('--bg',   palette.css.bg);
    r.setProperty('--fg',   palette.css.fg);
    r.setProperty('--tick', palette.css.tick);
    r.setProperty('--ring', palette.css.ring);
    r.setProperty('--neon', palette.css.neon);
    r.setProperty('--hourNum', palette.css.hourNum || '#9fb1c7');
    document.documentElement.style.setProperty('--digital-size', digitalFontPx+'px');
    document.getElementById('minuteShape').setAttribute('fill', palette.css.neon);
    document.getElementById('minuteGlowPath').setAttribute('fill', palette.css.neon);
    drawHourNumbers(); drawSessions(); drawKill();
  }

  function applyHands(){
    const lenH=Math.max(20, Math.min(30, +hands.hourLen));
    const wideH=Math.max(1, Math.min(4, +hands.hourWide));
    const pathH=`M 0 3 L -${wideH} -${(lenH*0.67).toFixed(2)} L 0 -${lenH} L ${wideH} -${(lenH*0.67).toFixed(2)} Z`;
    document.getElementById('hourShape').setAttribute('d', pathH);

    const lenM=Math.max(35, Math.min(45, +hands.minLen));
    const wM=Math.max(0.4, Math.min(2.0, +hands.minWide));
    const yMid=-(lenM*0.68).toFixed(2);
    const pathMGlow=`M 0 6 L -${(wM*0.9).toFixed(2)} ${yMid} L 0 -${lenM} L ${(wM*0.9).toFixed(2)} ${yMid} Z`;
    const pathM    =`M 0 6 L -${(wM*0.7).toFixed(2)} ${yMid} L 0 -${lenM} L ${(wM*0.7).toFixed(2)} ${yMid} Z`;
    document.getElementById('minuteGlowPath').setAttribute('d', pathMGlow);
    document.getElementById('minuteShape').setAttribute('d', pathM);

    const lenS=Math.max(38, Math.min(46, +hands.secLen));
    const wS=Math.max(0.2, Math.min(1.5, +hands.secWide));
    document.getElementById('secondLine').setAttribute('y2', -lenS);
    document.getElementById('secondLine').setAttribute('stroke-width', wS);
  }

  function updateDigitalStrip(){
    const fmt = tz => new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
    const dNY=document.getElementById('dNY'), dLON=document.getElementById('dLON'), dTHR=document.getElementById('dTHR'), dTYO=document.getElementById('dTYO');
    if(dNY) dNY.textContent=fmt('America/New_York');
    if(dLON) dLON.textContent=fmt('Europe/London');
    if(dTHR) dTHR.textContent=fmt('Asia/Tehran');
    if(dTYO) dTYO.textContent=fmt('Asia/Tokyo');
  }
  function updateDigitalTop(){
    const t=parts(activeTZ);
    const hh=('0'+t.h).slice(-2), mm=('0'+t.m).slice(-2), ss=('0'+t.s).slice(-2);
    digitalTop.textContent = `${hh}:${mm}:${ss}`;
  }

  function tick(){
    updateDigitalStrip();
    updateDigitalTop();
    const t=parts(activeTZ);
    const s=t.s+t.ms/1000; const m=t.m+s/60; const total=t.h*60+t.m+s/60;
    const aMin=m*6; const aHour=(total/1440)*360; const aSec = t.s*6 + (t.ms/1000)*6;
    hourHand.setAttribute('transform','rotate('+aHour+')');
    minuteHand.setAttribute('transform','rotate('+aMin+')');
    if(toggles.showSeconds){ secondHand.style.display='block'; secondHand.setAttribute('transform','rotate('+aSec+')'); } else { secondHand.style.display='none'; }
    requestAnimationFrame(tick);
  }

  function livePersist(){
    localStorage.setItem('cb_palette', JSON.stringify(palette));
    localStorage.setItem('cb_hourNumScale', String(hourNumScalePct));
    localStorage.setItem('cb_digitalFontPx', String(digitalFontPx));
    localStorage.setItem('cb_hands', JSON.stringify(hands));
    localStorage.setItem('cb_toggles', JSON.stringify(toggles));
  }

  function bindLiveSettings(){
    const onToggle=(el, cb)=> el && el.addEventListener('change', ()=>{ cb(); livePersist(); });
    const onInput=(el, cb)=> el && el.addEventListener('input',  ()=>{ cb(); livePersist(); });

    onToggle(opt_showSeconds, ()=>{ toggles.showSeconds = !!opt_showSeconds.checked; });
    onToggle(opt_showSessions,()=>{ toggles.showSessions= !!opt_showSessions.checked; drawSessions(); });
    onToggle(opt_showKill,    ()=>{ toggles.showKill    = !!opt_showKill.checked; drawKill(); });
    onToggle(opt_darkTheme,   ()=>{
      toggles.lightTheme = !!opt_darkTheme.checked;
      if(toggles.lightTheme){
        document.documentElement.style.setProperty('--bg','#f5f7fb');
        document.documentElement.style.setProperty('--fg','#0b1220');
        document.documentElement.style.setProperty('--muted','#5b6b82');
        document.documentElement.style.setProperty('--tick','#cbd5e1');
        document.documentElement.style.setProperty('--ring','#e5eaf1');
      } else {
        applyPalette();
      }
    });

    onInput(c_neon, ()=>{ palette.css.neon=c_neon.value.trim(); applyPalette(); });
    onInput(c_hourNum, ()=>{ palette.css.hourNum=c_hourNum.value.trim(); applyPalette(); });
    onInput(s_hourNumScale, ()=>{ hourNumScalePct=parseInt(s_hourNumScale.value,10); drawHourNumbers(); });
    onInput(s_digitalFont,  ()=>{ digitalFontPx=parseInt(s_digitalFont.value,10); document.documentElement.style.setProperty('--digital-size', digitalFontPx+'px'); });

    onInput(s_hourLen,  ()=>{ hands.hourLen = parseFloat(s_hourLen.value); applyHands(); });
    onInput(s_hourWide, ()=>{ hands.hourWide= parseFloat(s_hourWide.value); applyHands(); });
    onInput(s_minLen,   ()=>{ hands.minLen  = parseFloat(s_minLen.value); applyHands(); });
    onInput(s_minWide,  ()=>{ hands.minWide = parseFloat(s_minWide.value); applyHands(); });
    onInput(s_secLen,   ()=>{ hands.secLen  = parseFloat(s_secLen.value); applyHands(); });
    onInput(s_secWide,  ()=>{ hands.secWide = parseFloat(s_secWide.value); applyHands(); });
  }

  function bindTZButtons(){
    document.querySelectorAll('.tzbtn').forEach(b=>{
      b.addEventListener('click', ()=>{
        const tz=b.getAttribute('data-tz');
        let key='NY'; for(const k in CFG.timezones){ if(CFG.timezones[k].zone===tz){ key=k; break; } }
        activeTZKey=key; activeTZ=tz; localStorage.setItem('cb_active_tz', activeTZKey);
        drawSessions(); drawKill();
      });
    });
  }

  // draggable settings
  (function(){
    let drag=false, sx=0, sy=0, ox=0, oy=0;
    const onDown=(e)=>{ drag=true; const r=panel.getBoundingClientRect(); ox=r.left; oy=r.top; sx=e.clientX; sy=e.clientY; e.preventDefault(); };
    const onMove=(e)=>{
      if(!drag) return;
      const nx = ox + (e.clientX - sx);
      const ny = oy + (e.clientY - sy);
      panel.style.left = nx + 'px';
      panel.style.top  = ny + 'px';
      panel.style.right = 'auto';
      panel.style.bottom= 'auto';
    };
    const onUp=()=>{ drag=false; };
    document.getElementById('settingsHead').addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  })();

  btnTheme.addEventListener('click',function(){
    toggles.lightTheme=!toggles.lightTheme;
    if(toggles.lightTheme){
      document.documentElement.style.setProperty('--bg','#f5f7fb');
      document.documentElement.style.setProperty('--fg','#0b1220');
      document.documentElement.style.setProperty('--muted','#5b6b82');
      document.documentElement.style.setProperty('--tick','#cbd5e1');
      document.documentElement.style.setProperty('--ring','#e5eaf1');
    } else {
      applyPalette();
    }
    livePersist();
  });

  btnSettings.addEventListener('click', ()=>{ panel.style.display = panel.style.display==='none'?'block':'none'; });
  btnCloseX.addEventListener('click', ()=>{ panel.style.display='none'; });
  btnReset.addEventListener('click', ()=>{
    palette = JSON.parse(JSON.stringify(CFG.paletteDefaults));
    hourNumScalePct = CFG.hourNumScalePct||30;
    digitalFontPx   = CFG.digitalFontPx||12;
    hands = JSON.parse(JSON.stringify(CFG.hands));
    toggles = JSON.parse(JSON.stringify(CFG.toggles));
    applyPalette(); applyHands(); drawSessions(); drawKill(); livePersist();
  });

  document.documentElement.style.setProperty('--digital-size', digitalFontPx+'px');
  // init
  (function initTicks(){
    // already created in IIFE above
  })();
  bindTZButtons();
  bindLiveSettings();
  applyHands();
  applyPalette();
  drawSessions(); drawKill();
  requestAnimationFrame(tick);
})();