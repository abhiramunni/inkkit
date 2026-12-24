const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/inkkit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message))}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=(el,t)=>el.dispatchEvent(new dom.window.Event(t||'input',{bubbles:true}));
// seed shelf: 1450+980+760+620=3810; left 32+9+24+48=113; dearest 980/30=32.67 -> Rs33/ml
ok($('statBottles').textContent==='4','bottles 4 got '+$('statBottles').textContent);
ok($('statMl').textContent==='113 ml','ml 113 got '+$('statMl').textContent);
ok($('statPaid').textContent==='₹3,810','paid '+$('statPaid').textContent);
ok($('ledgerLine').textContent.includes('Terracotta Dusk'),'dearest name');
ok($('ledgerLine').textContent.includes('₹33/ml'),'dearest 33/ml: '+$('ledgerLine').textContent);
ok(d.querySelectorAll('#shelfGrid .bottle').length===4,'4 bottle cards');
ok($('shelfGrid').textContent.includes('Use first'),'terracotta use-first flag');
// pairing default M(3)+normal(1)=4 flow, premium paper 3 -> diff -1 good match, 0.6mm, dry 4+8-3=9
ok($('pairVerdict').textContent==='Good match','default good match '+$('pairVerdict').textContent);
ok($('lineWidth').textContent==='0.6 mm','line 0.6 '+$('lineWidth').textContent);
ok($('dryTime').textContent==='9 sec','dry 9 '+$('dryTime').textContent);
ok($('flowScore').textContent==='4 / 7','flow 4/7');
// B(4)+wet(2)=6 vs cheap(1): diff 3 too wet
$('nibSel').value='4';fire($('nibSel'),'change');
$('wetSel').value='2';fire($('wetSel'),'change');
$('paperSel').value='1';fire($('paperSel'),'change');
ok($('pairVerdict').textContent==='Too wet for this paper','too wet '+$('pairVerdict').textContent);
ok($('flowScore').textContent==='6 / 7','flow 6/7');
// EF(1)+dry(0)=1 vs cotton(4): diff -5 too dry; width .35*.82=.287->0.29
$('nibSel').value='1';fire($('nibSel'),'change');
$('wetSel').value='0';fire($('wetSel'),'change');
$('paperSel').value='4';fire($('paperSel'),'change');
ok($('pairVerdict').textContent==='Too dry — will skip','too dry '+$('pairVerdict').textContent);
ok($('lineWidth').textContent==='0.29 mm','line 0.29 '+$('lineWidth').textContent);
// cost seed: 50ml Rs1450, fill .8 -> 62.5 fills, 750 pages, 1.933/page, 23.2/fill, 187.5->188 days, save 21.8->22, x100=2180
ok($('costPage').textContent==='₹1.93','cost/page '+$('costPage').textContent);
ok($('fillsBottle').textContent==='62','fills 62 '+$('fillsBottle').textContent);
ok($('costFill').textContent==='₹23','cost/fill '+$('costFill').textContent);
ok($('totalPages').textContent==='750','pages 750');
ok($('bottleDays').textContent==='188 days','days 188 '+$('bottleDays').textContent);
ok($('cartSave').textContent==='₹22','save 22 '+$('cartSave').textContent);
ok($('cartSave100').textContent==='₹2,180','save100 '+$('cartSave100').textContent);
ok($('costNote').textContent.includes('₹2,180'),'cost note saving');
// price 2900 -> per page 3.87, per fill 46.4 -> cartridges cheaper note
$('bottlePrice').value='2900';fire($('bottlePrice'));
ok($('costPage').textContent==='₹3.87','cost/page 3.87 '+$('costPage').textContent);
ok($('costNote').textContent.includes('not dearer'),'cartridge note');
$('bottlePrice').value='1450';fire($('bottlePrice'));
// filters
d.querySelector('[data-family="warm"]').click();
ok(d.querySelectorAll('#shelfGrid .bottle').length===2,'warm 2 cards');
d.querySelector('[data-family="brown"]').click();
ok(d.querySelectorAll('#shelfGrid .bottle').length===1,'brown 1 card');
d.querySelector('[data-family="all"]').click();
ok(d.querySelectorAll('#shelfGrid .bottle').length===4,'all 4 cards');
// used 1 ml on Sepia (first card): total 113->112
d.querySelector('[data-use="0"]').click();
ok($('statMl').textContent==='112 ml','ml 112 after use '+$('statMl').textContent);
// add bottle
$('newName').value='Monsoon Teal';$('newFamily').value='warm';$('newMl').value='30';$('newLeft').value='30';$('newPrice').value='900';
$('addBottle').click();
ok($('statBottles').textContent==='5','5 bottles after add');
ok($('shelfGrid').textContent.includes('Monsoon Teal'),'new bottle listed');
// pens: walnut shimmer 20d ago, interval 14 -> overdue 6; statDue 1
ok($('statDue').textContent==='1','due 1 got '+$('statDue').textContent);
ok($('penList').textContent.includes('Overdue by 6 days'),'walnut overdue 6');
ok($('penList').textContent.includes('Due in 18 days'),'brass due 18 (28-10)');
ok($('penList').textContent.includes('Due in 4 days'),'pocket due 4 (7-3)');
// clean walnut (index 1)
d.querySelector('[data-clean="1"]').click();
ok($('statDue').textContent==='0','due 0 after clean');
ok($('penList').textContent.includes('Due in 14 days'),'walnut reset to 14');
// add pen
$('penName').value='Green Demonstrator';$('penNib').value='F';$('penInk').value='standard';
$('addPen').click();
ok($('penList').textContent.includes('Green Demonstrator'),'pen added');
// log seed 6p/1800 + 4p/1360 = 10 pages 3160 words 2 sessions
ok($('logTotalPages').textContent==='10','log pages 10 '+$('logTotalPages').textContent);
ok($('logTotalWords').textContent==='3,160','log words 3160 '+$('logTotalWords').textContent);
ok($('logSessions').textContent==='2','sessions 2');
// add 3 pages M (300 wpp) -> 13 pages, 4060 words
$('logPages').value='3';$('logNib').value='300';$('addLog').click();
ok($('logTotalPages').textContent==='13','log pages 13');
ok($('logTotalWords').textContent==='4,060','log words 4060 '+$('logTotalWords').textContent);
// guides 6
ok(d.querySelectorAll('#guideGrid .guide').length===6,'6 guides');
// quiz: answer all correctly [1,1,1,0,1,1]
const answers=[1,1,1,0,1,1];
answers.forEach(a=>{d.querySelector('[data-q="'+a+'"]').click();$('quizNext').click();});
ok($('quizBox').textContent.includes('6 / 6'),'quiz 6/6: '+$('quizBox').textContent.slice(0,80));
ok($('quizMeta').textContent.includes('Best score: 6'),'best saved');
// remove samples keeps own bottle + pen
$('removeSamples').click();
ok($('statBottles').textContent==='1','own bottle kept '+$('statBottles').textContent);
ok($('shelfGrid').textContent.includes('Monsoon Teal'),'own bottle still listed');
ok($('penList').textContent.includes('Green Demonstrator'),'own pen kept');
ok(!$('penList').textContent.includes('Walnut Stub'),'sample pen gone');
// intro skip + coach
$('skipIntro').click();
ok($('intro').classList.contains('gone'),'intro gone after skip');
// erase two-tap restores samples
$('eraseAll').click();
ok($('eraseAll').textContent.includes('Tap again'),'erase armed');
$('eraseAll').click();
ok($('statBottles').textContent==='4','samples restored after erase');
ok($('statMl').textContent==='113 ml','ml restored');
ok(errors.length===0,'zero uncaught errors: '+errors.join(';'));
console.log(pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
