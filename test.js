// Xgo Design System Generator — jsdom tests
const fs=require('fs');const {JSDOM}=require('jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];let pass=0,fail=0;function t(n,c){if(c){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n)}}
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',beforeParse(w){w.alert=()=>{};w.URL.createObjectURL=()=>'blob:x';w.HTMLAnchorElement.prototype.click=function(){};w.addEventListener('error',e=>errors.push(e.message||String(e)))}});
const w=dom.window,d=w.document;
t('loads without JS errors',errors.length===0);
t('generates 24 versions by default',d.querySelectorAll('.var').length===24);
t('version count label is 24',d.getElementById('varCount').textContent==='24');
t('preview renders selected version',d.getElementById('preview').textContent.includes('Coastal'));
t('count select 30 generates 30',(()=>{d.getElementById('count').value='30';w.generate();return d.querySelectorAll('.var').length===30})());
t('favourite toggles',(()=>{w.generate();w.select(0);w.toggleFav();return d.getElementById('favCount').textContent==='1'})());
t('show favourites filters',(()=>{w.showFavourites();return d.querySelectorAll('.var').length===1})());
t('export HTML produces standalone file',(()=>{w.showAll();w.select(0);w.exportHTML();const v=d.getElementById('exportOut').value;return v.startsWith('<!DOCTYPE html>')&&v.includes('Coastal')})());
t('layout chips switch layout',(()=>{d.querySelector('[data-layout="pricing"]').click();w.generate();return d.querySelector('.var .prev').textContent.includes('pricing')})());
// Xgo new specifications v1000.0 checks
t('spec v1000.0 in title and visible on page', d.title.includes('v1000.0') && d.body.textContent.includes('v1000.0'));
t('spec left icon rail with labelled buttons', d.querySelectorAll('.xgo-rail button').length >= 4 && [...d.querySelectorAll('.xgo-rail button')].every(b => b.getAttribute('aria-label') && b.getAttribute('data-xgo-target')));
t('spec help section: steps, honest limits, privacy, licence', !!d.getElementById('xgo-help') && d.getElementById('xgo-help').textContent.includes('How to use') && d.getElementById('xgo-help').textContent.includes('Honest limits') && d.getElementById('xgo-help').textContent.includes('privacy') && d.getElementById('xgo-help').textContent.includes('All Rights Reserved'));
t('spec rail buttons click without throwing', (() => { try { d.querySelectorAll('.xgo-rail button').forEach(b => b.click()); return true; } catch (e) { return false; } })());
t('spec phone-first css: viewport, rail padding, no overflow-x', !!d.querySelector('meta[name=viewport]') && html.includes('padding-left:56px') && html.includes('overflow-x:hidden') && html.includes('.xgo-rail{position:fixed;left:0'));
console.log(`\n${pass} passed, ${fail} failed, ${errors.length} JS errors`);
process.exit(fail||errors.length?1:0);
