/* shared by pages that play a story step by step. A plain script, not a module, so pages also work when opened from disk */

/**
 * Turns the page's <div class="stage"> into a story player: rule, chat, artifact, then the timeline.
 * steps: [{c: css colour, phase, name, rule, chat: [['you'|'duck', html], ...],
 *          art: {title, body: html or a function that returns it, init?: called with the panel element}}]
 * empty: {title, note} shown in the artifact panel before the first step has played
 * restartAt: index of the step that "again" goes to after the last one
 */
function playStory({steps,empty,restartAt=0}){
  const stage=document.querySelector('.stage');
  stage.innerHTML=`
    <div class="rule" id="rule"></div>
    <div class="panels">
      <div>
        <div class="pane-label"><span>chat · you &amp; 🦆</span></div>
        <div class="chatwrap"><div class="chat" id="chat" aria-live="polite"></div><button class="mini" id="mini" hidden>▶ play next</button></div>
        <div class="typing" id="typing"></div>
      </div>
      <div>
        <div class="pane-label"><span>artifact</span><span id="artfrom"></span></div>
        <div class="art" id="art"></div>
      </div>
    </div>
    <div class="player">
      <div><button class="play" id="play" aria-label="play step">▶</button><div class="play-label" id="playlbl">play</div></div>
      <div class="track" id="track"></div>
    </div>
    <p class="hint">space to play or pause · ← → to jump between steps</p>`;
  const $=id=>document.getElementById(id),chat=$('chat'),art=$('art'),rule=$('rule'),typing=$('typing'),play=$('play'),lbl=$('playlbl'),mini=$('mini'),track=$('track'),artfrom=$('artfrom');
  track.innerHTML=steps.map((s,i)=>`<button class="seg" style="--c:${s.c}" data-i="${i}"><div class="bar"><i></i></div><span class="lbl"><b>${i+1}</b><span>${s.name}</span></span></button>`).join('');
  const segs=[...track.children];
  let cur=0,state='idle',tok=0,presented=-1; // state: idle | playing | paused | done
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  async function wait(ms,t){for(let e=0;e<ms;){await sleep(50);if(t!==tok)throw 0;if(state=='playing')e+=50}}

  function showArt(i,fresh){
   if(i<0){art.style.removeProperty('--c');art.className='art';artfrom.textContent='';
    art.innerHTML=`<div class="empty"><div><b>${empty.title}</b><p>${empty.note}</p></div></div>`;return}
   const s=steps[i];art.style.setProperty('--c',s.c);art.className='art'+(fresh?'':' stale');void art.offsetWidth;if(fresh)art.classList.add('enter');
   artfrom.textContent=fresh?'presented by 🦆':'from step '+(i+1);
   const body=typeof s.art.body=='function'?s.art.body():s.art.body;
   art.innerHTML=`<div class="by">step ${i+1} · ${s.name}</div><h3>${s.art.title}</h3>${body}`;
   if(s.art.init)s.art.init(art);
  }
  function setProgress(i,f){segs.forEach((g,j)=>{g.querySelector('i').style.width=(j<i?100:j==i?f*100:0)+'%';j==i?g.setAttribute('aria-current','step'):g.removeAttribute('aria-current')})}
  function setBtn(){const last=cur==steps.length-1;
   const m={idle:['▶','play'],playing:['⏸','pause'],paused:['▶','resume'],done:last?['↻','again']:['▶','next step']}[state];
   play.textContent=m[0];lbl.textContent=m[1];play.setAttribute('aria-label',m[1]);
   mini.hidden=state!='done';mini.textContent=last?'↻ again':'▶ play next'}
  function load(i){
   tok++;cur=i;state='idle';const s=steps[i];
   rule.style.setProperty('--c',s.c);rule.className='rule';void rule.offsetWidth;rule.classList.add('enter');
   rule.innerHTML=`<div class="kicker">step ${i+1} · ${s.phase} · rule in play</div><h2>${s.rule}</h2>`;
   chat.innerHTML='<button class="listen">▶ listen in</button>';typing.innerHTML='';
   chat.querySelector('.listen').addEventListener('click',press);
   showArt(Math.min(i-1,presented),false);
   setProgress(i,0);setBtn();
  }
  async function run(){
   const t=tok,s=steps[cur],n=s.chat.length+1;
   chat.innerHTML='';
   try{
    await wait(700,t);
    for(let k=0;k<s.chat.length;k++){
     const [w,txt]=s.chat[k];
     typing.innerHTML=`${w=='you'?'you':'🦆 duck'} typing <i>•</i><i>•</i><i>•</i>`;
     await wait(Math.min(500+txt.replace(/<[^>]+>/g,'').length*14,1800),t);
     typing.innerHTML='';
     const row=document.createElement('div');row.className='row';
     row.innerHTML=`<div><div class="msg ${w}"><small>${w=='you'?'you':'🦆 duck'}</small>${txt}</div></div>`;
     chat.appendChild(row);void row.offsetWidth;row.classList.add('in');
     setTimeout(()=>chat.scrollTop=chat.scrollHeight,60);
     setProgress(cur,(k+1)/n);
     await wait(650,t);
    }
    presented=Math.max(presented,cur);showArt(cur,true);setProgress(cur,1);
    state='done';setBtn();
   }catch(e){}
  }
  function press(){
   if(state=='idle'){state='playing';setBtn();run()}
   else if(state=='playing'){state='paused';setBtn()}
   else if(state=='paused'){state='playing';setBtn()}
   else{load(cur==steps.length-1?restartAt:cur+1);state='playing';setBtn();run()}
  }
  play.addEventListener('click',press);
  mini.addEventListener('click',press);
  segs.forEach(g=>g.addEventListener('click',()=>load(+g.dataset.i)));
  addEventListener('keydown',e=>{
   if(e.key==' '&&e.target.tagName!='BUTTON'){e.preventDefault();press()}
   if(e.key=='ArrowRight'&&cur<steps.length-1)load(cur+1);
   if(e.key=='ArrowLeft'&&cur>0)load(cur-1);
  });
  load(0);
}
