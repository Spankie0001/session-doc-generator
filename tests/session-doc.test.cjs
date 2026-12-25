const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const legacy=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):null, updated=read('index.html');
function load(html,storage=new Map()){
  const ids=new Map();
  class Elem {
    constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this._id='';this._value='';this._innerHTML='';this.textContent='';this.className='';this.style={};this.hidden=false;this.checked=false;this.disabled=false;this._selectedIndex=0;this.classList={add:(c)=>{if(!this.className.split(' ').includes(c))this.className+=(this.className?' ':'')+c},remove:(c)=>{this.className=this.className.split(' ').filter(x=>x!==c).join(' ')}}}
    set id(v){this._id=v;ids.set(v,this)}get id(){return this._id}
    get options(){return this.children.flatMap(x=>x.tagName==='OPTGROUP'?x.children:x.tagName==='OPTION'?[x]:[])}
    get value(){return this.tagName==='SELECT'?(this.options[this._selectedIndex]?.value??''):this._value}
    set value(v){if(this.tagName==='SELECT'){this._selectedIndex=this.options.findIndex(x=>x.value===v)}else this._value=String(v)}
    get selectedIndex(){return this._selectedIndex}set selectedIndex(v){this._selectedIndex=v}
    set innerHTML(v){this._innerHTML=v;this.children=[];this._selectedIndex=0;if(v.includes('<option')){const e=new Elem('option');e.value='';this.appendChild(e)}}get innerHTML(){return this._innerHTML}
    appendChild(e){this.children.push(e);return e}
    add(e){this.appendChild(e)}
    replaceChildren(...e){this.children=[...e];this._selectedIndex=0}
    querySelectorAll(){return this.children}
    focus(){} click(){} remove(){}
  }
  const staticTag=/<([a-z][a-z0-9-]*)\b([^>]*\bid="[^"]+"[^>]*)>/gi;
  for(const m of html.matchAll(staticTag)){
    const id=m[2].match(/\bid="([^"]+)"/)[1];
    if(ids.has(id))throw Error('duplicate DOM id: '+id);
    const e=new Elem(m[1]); e.id=id; e.checked=/\bchecked\b/.test(m[2]);e.hidden=/\bhidden\b/.test(m[2]); e.disabled=/\bdisabled\b/.test(m[2]);if(m[2].includes('display:none'))e.style.display='none';
    if(e.tagName==='SELECT'){
      const close=html.indexOf('</select>',m.index+m[0].length);
      const selHTML=html.slice(m.index+m[0].length,close);
      for(const opt of selHTML.matchAll(/<option value="([^"]*)">([^<]*)<\/option>/g)){const o=new Elem('option');o.value=opt[1];o.textContent=opt[2];e.appendChild(o)}
    }
  }
  const doc={
    getElementById:id=>ids.get(id)||null,
    createElement:t=>new Elem(t),
    querySelectorAll:()=>[],
    body:new Elem('body')
  };
  function Option(text,value){const o=new Elem('option');o.textContent=text;o.value=value;return o}
  const context=vm.createContext({document:doc,Option,console,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},window:{confirm:()=>true},setTimeout:()=>{},Blob,URL});
  let script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInContext(script,context,{filename:'index.html'});
  return {context,eval:expr=>vm.runInContext(expr,context),get:id=>doc.getElementById(id)};
}
let original=legacy?load(legacy):null, app=load(updated);
const string=x=>JSON.parse(JSON.stringify(x));
const genres=string(app.eval('DB.genres'));
for(const g of genres){
  for(const x of [app,...(original?[original]:[])])x.eval('selectedGenre='+JSON.stringify(g)+';updateForGenre();generate()');
  if(original){
    assert.equal(app.get('style-out').textContent,original.get('style-out').textContent,g+' style changed');
    assert.equal(app.get('lyrics-out').textContent,original.get('lyrics-out').textContent,g+' lyrics changed');
  }
  assert.ok(app.get('lyrics-out').textContent.includes('0%_lyrics'));
  assert.ok(app.get('style-out').textContent.length<=1000);
}
console.log('PASS: 32/32 instrumental genre defaults generate routing maps; style lengths <= 1000.'+(original?' Legacy outputs match exactly.':''));
for(const i of [1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21,21.1]){
  app.get('preset-select').value='krampus-v'+i;
  app.eval('updatePresetSelection();loadSelectedPreset();generate()');
  const sections=[...read('examples/krampus/session-doc-v'+i+'.md').matchAll(/```text\n([\s\S]*?)\n```/g)].map(m=>m[1]);
  assert.equal(app.get('style-out').textContent,sections[0]);
  assert.equal(app.get('lyrics-out').textContent,sections.at(-1));
  assert.equal(app.get('delete-preset').disabled,true);
  assert.ok(sections[0].length<=1000&&sections.at(-1).length<=3000);
}
console.log('PASS: 21/21 built-in presets exactly match repository snapshots; V4 compact version.');
const cache=new Map();
app=load(updated,cache);
app.get('prompt-mode').value='lyrics'; app.eval('updateMode()');
app.get('actual-lyrics').value='[Verse 1]\nOriginal lyrics.\n\n[End]\n';
app.get('preset-name').value='Test original';
app.eval('saveCurrentPreset()');
const id=app.get('preset-select').value;
assert.ok(id.startsWith('user-'));
const snapshot=string(app.eval('buildPrompts()'));
assert.equal(snapshot.lyrics,'[Verse 1]\nOriginal lyrics.\n\n[End]\n');
assert.ok(snapshot.style.includes('Original_vocal_performance'));
assert.ok(!snapshot.style.includes('In-Context_Vocal_Samples'));
assert.ok(!snapshot.style.includes('inspired'));
app=load(updated,cache);app.get('preset-select').value=id;app.eval('loadSelectedPreset();generate()');
assert.equal(app.get('lyrics-out').textContent,snapshot.lyrics);
assert.equal(app.get('style-out').textContent,snapshot.style);
console.log('PASS: lyric passthrough preserves whitespace and section tags; custom preset round-trip.');
app.get('actual-lyrics').value='x'.repeat(3001);app.eval('refreshEditorCounts();saveCurrentPreset();generate()');
assert.equal(app.get('lyrics-editor-count').textContent,'3001/3000');
assert.ok(app.get('lyrics-editor-count').className.includes('over'));
assert.equal(app.get('lyrics-out').textContent.length,3001);
assert.equal(app.get('preset-select').value,id);
app.eval('deleteSelectedPreset()');assert.equal(app.eval('customPresets.length'),0);
console.log('PASS: character limit warning without truncation; custom update/delete.');
app.get('prompt-mode').value='instrumental';app.eval('newDraft();updateMode()');
app.get('routing-override').value='[Intro: custom routing]';
app.get('preset-name').value='Custom instrumental';app.eval('saveCurrentPreset()');
let instId=app.get('preset-select').value;
app=load(updated,cache);app.get('preset-select').value=instId;app.eval('loadSelectedPreset();generate()');
assert.equal(app.get('prompt-mode').value,'instrumental');
assert.equal(app.get('lyrics-out').textContent,'[Intro: custom routing]');
console.log('PASS: instrumental custom preset round-trip.');
(async()=>{
  let file=JSON.stringify({schema:'session-doc-generator-preset',version:1,name:'JSON import',mode:'lyrics',style:'[Original style]',lyrics:'[Verse]\nNew lyrics.'});
  const target={files:[{size:file.length,text:async()=>file}],value:'enabled'};
  app.context.importEvent={target};
  await app.eval('importPreset(importEvent)');
  assert.equal(app.get('style-override').value,'[Original style]');
  assert.equal(app.get('actual-lyrics').value,'[Verse]\nNew lyrics.');
  assert.equal(target.value,'');
  app.context.importEvent={target:{files:[{size:5,text:async()=>'{bad'}],value:'bad'}};
  await app.eval('importPreset(importEvent)');
  assert.equal(app.get('actual-lyrics').value,'[Verse]\nNew lyrics.');
  console.log('PASS: JSON import validation; invalid import does not overwrite editor.');
  assert.equal(app.eval('isValidPreset({name:"a",mode:"bogus",style:"a",lyrics:"b"})'),false);
  console.log('All simulated-DOM regressions passed.');
})().catch(e=>{console.error(e);process.exitCode=1});

const band=load(updated);
for(const preset of band.eval('BUILTIN_PRESETS')){
  for(let role=0;role<6;role++)assert.ok(band.eval('fmPart(getPreset("'+preset.id+'"),'+role+')').trim(),preset.id+' role '+role);
}
assert.match(band.eval("fmPart(getPreset('krampus-v19'),4)"),/Fingerstyle/);
assert.doesNotMatch(band.eval("fmPart(getPreset('krampus-v8'),5)"),/Bass/);
assert.match(band.eval("fmPart(getPreset('krampus-v8'),5)"),/Snare_Ghost/);
assert.match(band.eval("fmPart(getPreset('krampus-v15'),3)"),/lead_guitar/);
console.log('PASS: Frankenstein instrument mapping across all built-ins.');

const cueSource=app.eval("getPreset('krampus-v21.1').lyrics");
const cueWords=s=>s.split('\n').filter(l=>l.trim()&&!l.startsWith('['));
assert.deepEqual(cueWords(cueSource),cueWords(app.eval("getPreset('krampus-v20').lyrics")));
assert.deepEqual(cueWords(cueSource),cueWords(app.eval("getPreset('krampus-v21').lyrics")));
const edit=app.eval("cueChange");
const line=cueSource.split('\n').indexOf('The adults.');
assert.ok(line>0);
const inserted=edit(cueSource,line,'DROP | D5 | Double-time drums','One beat silence');
assert.ok(inserted.text.includes('[One beat silence]\n[DROP | D5 | Double-time drums]\nThe adults.'));
assert.deepEqual(cueWords(inserted.text),cueWords(cueSource));
assert.equal(edit(cueSource,line,'','',true),null);
assert.equal(edit(cueSource,0,'Beat',''),null);
assert.deepEqual(cueWords(edit(inserted.text,inserted.index,'BREAKDOWN | Bass only','').text),cueWords(cueSource));
console.log('PASS: section insertion, replacement, protected headers and original words.');
