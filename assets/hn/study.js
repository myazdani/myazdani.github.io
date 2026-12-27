(async () => {
  const el = id => document.getElementById(id);
  const response = await fetch('/assets/hn/forecasts.csv');
  if (!response.ok) throw Error('Forecast data unavailable');
  const groups = new Map();
  // This fixed export contains no embedded commas, quotes or newlines.
  for (const line of (await response.text()).trim().split(/\r?\n/).slice(1)) {
    const fields = line.split(',');
    const [id,comment,year,,vote,outcome,,,,,,name] = fields;
    if (fields.length!==15 || !/^\d+$/.test(comment)) throw Error('Invalid row');
    if (!groups.has(id)) groups.set(id,{id,year,name,outcome:+outcome,rows:[]});
    groups.get(id).rows.push({comment,vote:+vote});
  }
  const data = [...groups.values()];
  for (const g of data) {
    g.yes = g.rows.filter(r=>r.vote).length;
    g.no = g.rows.length-g.yes;
    g.type = g.yes===g.no ? 'Tied' : g.no*g.yes ? 'Contested' : 'Unanimous';
  }
  function compare() {
    const panel=data.filter(g=>g.type==='Contested' && (!el('omit').checked || g.id!=='taiwan23'));
    const scores=['Majority','Minority'].map((label,i)=>{
      const rows=panel.flatMap(g=>g.rows.filter(r=>(r.vote===Number(g.yes>g.no))===(i===0)).map(r=>r.vote===g.outcome));
      const n=rows.filter(Boolean).length, pct=(100*n/rows.length).toFixed(1);
      return '<div class="pair"><span>'+label+' · '+n+'/'+rows.length+'</span><strong>'+pct+'%</strong></div><div class="track"><i style="width:'+pct+'%"></i></div>';
    });
    el('bars').innerHTML=scores.join('')+'<small>Accuracy across '+panel.length+' contested questions. Each forecast counts once.</small>';
  }
  function render() {
    const panel=data.filter(g=>(!el('year').value||el('year').value===g.year)&&(!el('split').value||el('split').value===g.type));
    el('count').textContent=panel.length ? 'Questions · '+panel.length+' / Forecasts · '+panel.flatMap(g=>g.rows).length : 'No matches. Try a different year or vote split.';
    el('events').replaceChildren();
    for (const g of panel) {
      const d=document.createElement('details');
      d.innerHTML='<summary><span></span><span class="votes"><b>'+g.yes+'</b> / '+g.no+'<i><em style="width:'+100*g.yes/g.rows.length+'%"></em></i></span><strong>'+(g.outcome?'Yes':'No')+'</strong></summary><div class="source"></div>';
      d.querySelector('span').textContent=g.year+' · '+g.name;
      for(const r of g.rows){
        const a=document.createElement('a');
        a.textContent=(r.vote?'Yes':'No')+' #'+r.comment+' ↗';
        a.href='https://news.ycombinator.com/item?id='+r.comment;
        d.querySelector('.source').append(a);
      }
      el('events').append(d);
    }
  }
  for(const y of new Set(data.map(g=>g.year))) el('year').add(new Option(y,y));
  el('omit').onchange=compare;
  el('split').onchange=el('year').onchange=render;
  compare();render();
})().catch(()=>{document.getElementById('count').textContent='Could not load the data. Use the CSV link below.'});
