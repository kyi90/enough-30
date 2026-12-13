// 사이의 온도 — 관계 취향 테스트
// Answers are stored as type indexes (0 boundary, 1 message, 2 calendar), so option order can differ per question.
const KEYS=['boundary','message','calendar'];
const CODE='bmc';
const raw=[
['쉬고 싶은 주말,\n친구가 만나자고 한다면?',['일단 좋다고 하고, 뒤늦게 쉬고 싶어진다.','답장을 쓰고 지우다가 시간이 간다.','빈 시간에 넣었다가 주말이 꽉 찬다.'],[0,1,2]],
['부담스러운 부탁을 받았을 때, 가장 가까운 생각은?',['거절하면 서운해하지 않을까?','어떤 말로 답해야 오해가 없을까?','다른 일정만 좀 옮기면 되지 않을까?'],[1,2,0]],
['만남이 끝난 뒤, 자주 하는 생각은?',['내가 너무 맞춰주기만 했나?','아까 보낸 말이 이상하진 않았을까?','좋았는데, 혼자 있는 시간도 필요했어.'],[2,0,1]],
['단체 채팅방에서 약속을 잡을 때 나는?',['다들 편한 시간에 맞춰주는 편이다.','내 의견을 어떻게 말할지 오래 고민한다.','가능한 날짜를 많이 열어놓는 편이다.'],[0,2,1]],
['요즘 가장 듣고 싶은 말은?',['이번에는 네가 편한 대로 해도 돼.','답장을 완벽하게 쓰지 않아도 괜찮아.','빈 일정도 소중한 약속이야.'],[1,0,2]],
['마음에 걸리는 메시지가 왔다. 나는 보통?',['상대가 원하는 답부터 생각한다.','짧은 답장 하나도 여러 번 고친다.','나중에 답하려다 다른 약속에 묻힌다.'],[2,1,0]],
['나를 위해 하나만 바꾼다면?',['내키지 않을 때 솔직하게 말하기.','답장에 쓰는 생각의 시간을 줄이기.','사람 만나는 날과 쉬는 날을 나누기.'],[2,0,1]],
['가장 자주 겪는 장면을 골라보면?',['괜찮다고 말했지만 사실은 부담스럽다.','보내기 버튼 앞에서 또 망설인다.','달력을 보니 나를 위한 시간이 없다.'],[1,0,2]]
];
// questions[i] = [text, [[typeIndex, optionText], ...in display order]]
const questions=raw.map(([q,opts,order])=>[q,order.map(t=>[t,opts[t]])]);
const N=questions.length;
const types={
 boundary:{label:'거절 미루기형',short:'거절 미루기',title:'다정함에도\n내 자리는 필요해',tag:'상대의 마음부터 챙기는 당신',thought:'“괜찮아”라고 했는데,\n사실은 조금 버거웠어.',desc:'이번 답변에서는 상대의 기대를 먼저 살피고, 내 마음은 나중에 확인하는 선택이 많았어요. 다정함을 줄이기보다, 내 여유를 먼저 묻는 연습을 해보면 어떨까요?',signals:['부탁에 답하고 나서야 내 일정을 확인해요.','거절할 이유를 충분히 설명해야 할 것 같아요.','부담스럽다는 말을 꺼낼 때 미안함이 앞서요.'],tip:'바로 답하기 전에 “일정 확인하고 알려줄게”라는 한 문장을 써보세요. 대답을 미루는 시간이 내 마음을 확인할 틈이 될 수 있어요.',line:'“부탁해줘서 고마워. 다만 이번에는 내가 여유가 없어서 함께하기 어려워.”',workbook:'다정하게 선 긋기',subtitle:'내 기준을 찾고, 내 말로 거절하는 작은 연습',color:'#baa2e7',context:'부탁을 받았을 때',bubble:'내 마음도 챙겨도 돼요'},
 message:{label:'답장 붙잡기형',short:'답장 붙잡기',title:'한 줄의 답장에\n마음을 다 쓰는 사람',tag:'말의 온도를 세심하게 살피는 당신',thought:'짧게 보내도 될까?\n차갑게 보이면 어떡하지?',desc:'이번 답변에서는 무엇을 말할지보다, 어떻게 받아들여질지를 오래 살피는 선택이 많았어요. 모든 답장이 내 마음을 완벽하게 설명할 필요는 없어요.',signals:['짧은 답장을 쓰면서도 여러 번 고쳐요.','답이 늦어지면 설명할 이유가 더 늘어나요.','보낸 뒤에도 말투를 다시 확인하곤 해요.'],tip:'답장 하나를 “전할 사실 + 필요한 한마디”로만 적어보세요. 예의를 지키면서도 짧게 말할 수 있는 내 표현을 찾아보는 거예요.',line:'“메시지 확인했어. 지금은 바로 답하기 어려워서, 내일 다시 이야기할게.”',workbook:'답장 앞에서 덜 망설이기',subtitle:'길게 고민하는 대신, 내 말투를 찾는 연습',color:'#a9cbb7',context:'답장을 고민할 때',bubble:'한 줄씩, 내 속도로'},
 calendar:{label:'약속 과밀형',short:'약속 과밀',title:'달력 속에\n내 시간도 남겨두기',tag:'함께하는 시간이 좋아 자꾸 채우는 당신',thought:'분명 즐거웠는데,\n왜 쉴 틈이 없을까?',desc:'이번 답변에서는 사람과의 시간을 소중히 여기다 내 휴식이 뒤로 밀리는 선택이 많았어요. 빈칸을 일정 없는 날이 아니라 나와의 약속으로 남겨보면 어떨까요?',signals:['시간이 비어 있으면 약속을 넣어도 된다고 생각해요.','만나는 건 좋은데 이후에 혼자 쉴 시간이 부족해요.','약속을 잡고 나서 쉬는 시간을 찾는 편이에요.'],tip:'다음 주 달력에 나를 위한 빈칸 하나를 먼저 남겨보세요. 새로운 약속은 그 빈칸을 제외하고 고르는 작은 실험이에요.',line:'“이번 주는 쉬는 시간을 남겨두려고 해. 다음 주에 서로 편한 날을 찾아보자.”',workbook:'약속 사이, 나를 위한 빈칸',subtitle:'만남과 휴식을 내 속도로 정리하는 연습',color:'#edc38e',context:'새 약속을 정할 때',bubble:'오늘은 빈칸도 좋아요'}
};
// Main + sub tendency. Key = main index + sub index; a single digit means almost every answer went one way.
const combos={
 '01':{name:'말 고르다 결국 “응” 하는 타입',line:'거절할 말을 고르다가, 고르기에 지쳐서 수락하곤 해요.'},
 '02':{name:'부탁도 약속도 다 받는 타입',line:'거절을 미루다 보니 어느새 달력이 꽉 차 있어요.'},
 '10':{name:'답장 끝에 “괜찮아”를 붙이는 타입',line:'문장을 다듬다가, 마지막엔 내 마음을 빼고 보내요.'},
 '12':{name:'답장도 약속도 밀리는 타입',line:'나중에 답하려던 메시지가 약속 사이에 묻혀요.'},
 '20':{name:'빈칸마다 “그래!”를 넣는 타입',line:'좋아서 잡은 약속과 거절 못 한 약속이 섞여 있어요.'},
 '21':{name:'약속은 많고 답장은 밀린 타입',line:'만나는 건 즐거운데, 메시지 답은 늘 숙제 같아요.'},
 '0':{name:'온전한 거절 미루기형',line:'여덟 번의 선택이 거의 한쪽으로 모였어요. 상대 마음을 먼저 챙기는 쪽이 아주 뚜렷해요.'},
 '1':{name:'온전한 답장 붙잡기형',line:'여덟 번의 선택이 거의 한쪽으로 모였어요. 말의 온도를 살피는 쪽이 아주 뚜렷해요.'},
 '2':{name:'온전한 약속 과밀형',line:'여덟 번의 선택이 거의 한쪽으로 모였어요. 사람과의 시간을 채우는 쪽이 아주 뚜렷해요.'}
};
// Friend pairs by main type, key = sorted indexes.
const pairs={
 '00':{temp:'38.2',title:'서로 “괜찮아”만 하는 사이',desc:'둘 다 상대 마음부터 챙겨서 아주 다정해요. 대신 정작 하고 싶은 걸 아무도 먼저 말하지 않을 수 있어요.',tip:'다음 약속은 “너는 진짜 뭐 하고 싶어?”를 서로 한 번씩 묻고 정해 보세요.'},
 '11':{temp:'36.9',title:'읽고 또 읽는 사이',desc:'둘 다 말의 온도에 예민해서 서로 상처 줄 일이 적어요. 대신 답장이 늦어지면 각자 속으로 오래 고민해요.',tip:'“답 늦어도 괜찮아”를 서로에게 한 번 말해 두세요.'},
 '22':{temp:'39.0',title:'달력이 뜨거운 사이',desc:'같이 있으면 일정이 끝없이 늘어나요. 재밌지만 둘 다 모르게 지칠 수 있어요.',tip:'다음 만남은 “아무것도 안 하는 날”로 잡아 보세요.'},
 '01':{temp:'37.4',title:'조심조심 따뜻한 사이',desc:'한 사람은 맞춰 주고, 한 사람은 말을 고르느라 둘 다 속마음이 늦게 나와요. 배려가 넘치는 조합이에요.',tip:'“솔직하게 말해도 안 서운해”를 먼저 말해 주는 쪽이 되어 보세요.'},
 '02':{temp:'38.5',title:'부르면 늘 오는 사이',desc:'한 사람은 약속을 만들고 한 사람은 거절을 잘 못 해서 만남이 쉽게 잡혀요. 대신 한쪽이 몰래 지칠 수 있어요.',tip:'약속을 잡는 쪽이 “이번엔 쉬어도 돼”를 먼저 말해 주세요.'},
 '12':{temp:'36.2',title:'엇갈려도 다시 만나는 사이',desc:'한 사람은 답장이 느리고 한 사람은 일정이 꽉 차서 연락이 자주 엇갈려요. 그래도 만나면 반가운 조합이에요.',tip:'정기 약속 하나를 정해 두면 엇갈림이 줄어요.'}
};
const ENOUGH_URL='../';
const SHARE_BASE=location.origin+location.pathname;
const params=new URLSearchParams(location.search);
const parseCode=c=>{if(!c||!/^[bmc]{1,2}$/.test(c))return null;const m=CODE.indexOf(c[0]),s=c[1]?CODE.indexOf(c[1]):-1;if(s===m)return null;return {main:m,sub:s}};
let friend=parseCode(params.get('from'));
if(!friend&&Object.hasOwn(types,params.get('result')||''))friend={main:KEYS.indexOf(params.get('result')),sub:-1};
let state={screen:'cover',step:0,answers:[],tab:0,res:null};
const lastAnswers=()=>{try{const a=JSON.parse(localStorage.getItem('bt_last')||'null');return Array.isArray(a)&&a.length===N&&a.every(x=>x>=0&&x<3)?a:null}catch{return null}};
let entryTimer,stepTimer;
const main=document.getElementById('main');
const nl=s=>s.replaceAll('\n','<br>');
const track=(n,p)=>window.track?.(n,p);

function score(answers){
 const counts=[0,0,0];answers.forEach(a=>{if(Number.isInteger(a)&&a>=0&&a<3)counts[a]++});
 const max=Math.max(...counts);let top=counts.map((c,i)=>c===max?i:-1).filter(i=>i>=0);
 // Ties: the last question asks for the most frequent scene, so it decides.
 let m=top.length>1&&top.includes(answers[N-1])?answers[N-1]:top[0];
 const rest=[0,1,2].filter(i=>i!==m).sort((a,b)=>counts[b]-counts[a]||(b===answers[N-1])-(a===answers[N-1]));
 const s=counts[rest[0]]>=2?rest[0]:-1;
 let pct=counts.map(c=>Math.round(c/N*100));const diff=100-pct.reduce((a,b)=>a+b,0);pct[m]+=diff;
 return {main:m,sub:s,counts,pct};
}
const comboKey=r=>r.sub<0?String(r.main):`${r.main}${r.sub}`;
const codeOf=r=>CODE[r.main]+(r.sub<0?'':CODE[r.sub]);
const pairOf=(a,b)=>pairs[[a,b].sort().join('')];

function art(result=false){const t=result?types[KEYS[state.res.main]]:null;return `<div class="art ${result?'result-art':''}" data-mascot-scene="${result?KEYS[state.res.main]:'home'}"><div class="orbit" aria-hidden="true"></div><span class="mascot-shadow" aria-hidden="true"></span><div class="mascot-drift"><button class="orb" data-mascot aria-label="캐릭터를 눌러 인사하기"><span class="face" aria-hidden="true"><span class="eyes"><i></i><i></i></span><span class="cheek"></span><span class="mouth"></span></span><span class="burst" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i></span></button></div><div class="bubble a">${result?'조금 더, 내 마음 쪽으로':'응, 괜찮아! :)'}</div><div class="bubble b" data-mascot-message role="status">${result?t.bubble:'근데 나는 괜찮나…?'}</div>${result?'':'<div class="bubble c">사람은 좋은데, 왜 자꾸 지칠까?</div>'}<span class="star" aria-hidden="true">✳</span><span class="touch-hint">톡 눌러 인사해요</span></div>`}
function optionButtons(qi,attr){const q=questions[qi];return q[1].map(([t,text],i)=>`<button class="option ${state.answers[qi]===t?'selected':''}" ${attr}="${t}" aria-pressed="${state.answers[qi]===t}"><span class="letter">${'ABC'[i]}</span><span>${text}</span></button>`).join('')}
function mixBars(r){return `<div class="mix">${[r.main,...[0,1,2].filter(i=>i!==r.main).sort((a,b)=>r.pct[b]-r.pct[a])].map(i=>`<div class="mix-row ${i===r.main?'is-main':''}"><span class="mix-name">${types[KEYS[i]].short}</span><span class="mix-track"><span style="width:${r.pct[i]}%;background:${types[KEYS[i]].color}"></span></span><span class="mix-pct">${r.pct[i]}%</span></div>`).join('')}</div>`}
function friendCard(){if(!friend||!state.res)return '';const p=pairOf(friend.main,state.res.main);const ft=types[KEYS[friend.main]],mt=types[KEYS[state.res.main]];return `<div class="card pair-card"><div class="card-label">친구와 나, 우리 사이의 온도</div><div class="pair-temp">${p.temp}<small>℃</small></div><h3>${p.title}</h3><div class="pair-who"><span class="pill" style="background:${ft.color}33">친구 · ${ft.label}</span><span class="pill" style="background:${mt.color}33">나 · ${mt.label}</span></div><p class="bodycopy">${p.desc}</p><div class="script-example">${p.tip}</div><button class="primary pair-send" data-action="pairshare">친구에게 우리 온도 알려 주기</button></div>`}
function dock(label,action,note=''){return `<div class="dock"><button class="primary" data-action="${action}">${label}</button>${note?`<div class="tiny">${note}</div>`:''}</div>`}

function render(){
 const r=state.res,t=r?types[KEYS[r.main]]:types.boundary;
 document.documentElement.style.setProperty('--result-color',t.color);let html='';
 if(state.screen==='cover'){const ft=friend?types[KEYS[friend.main]]:null;const last=lastAnswers();html=`<section class="cover">${friend?`<div class="friend-banner">친구는 <b>${ft.label}</b>이 나왔어요.<br>나도 풀면 <b>우리 사이의 온도</b>가 나와요.</div>`:'<span class="pill cover-pill">나의 관계 취향 찾기</span>'}${art()}<h1 class="cover-title">사이의<br><em>온도</em></h1><p class="cover-sub">일상 장면 ${N}개로 알아보는 나의 관계 취향.<br>친구에게 보내면 우리 사이 온도도 나와요.</p><div class="badge-row"><span class="pill">${N}문항 · 약 2분</span><span class="pill">결과 무료</span><span class="pill">친구와 온도 재기</span></div><p class="tiny">가입 없이 · 재미로 보는 관계 취향 · 의학적 검사가 아니에요</p>${last&&!friend?'<button class="text-btn" data-action="lastresult">지난 결과 다시 보기</button>':''}</section>${dock(friend?'나도 검사 시작하기':'검사 시작하기','begin','답변은 이 기기 안에서만 처리돼요')}`}
 if(state.screen==='home'){html=`<section class="entry"><div class="entry-label"><span>${friend?'친구가 보낸 테스트':'나의 관계 취향 찾기'}</span><span>1 / ${N}</span></div><div class="entry-character">${art()}</div><h1 class="entry-question">${nl(questions[0][0])}</h1><p class="entry-invite">나라면 어떻게 답할까?</p><div class="options entry-options" aria-label="첫 질문 답변">${optionButtons(0,'data-entry-answer')}</div><div class="entry-footer"><p class="entry-help" role="status">${state.answers[0]!==undefined?'고른 답으로 2번 질문에 이어가요.':'답을 고르면 바로 시작해요.'}</p><div class="entry-meta">${N}문항 · 약 2분 · 결과 무료</div><p class="tiny">재미로 보는 관계 취향 · 가입 없이</p></div></section>`}
 if(state.screen==='quiz'){const q=questions[state.step];const last=state.step===N-1;html=`<div class="qtop"><button class="back" data-action="back">이전</button><span>${state.step+1} / ${N}</span></div><div class="progress" role="progressbar" aria-valuenow="${state.step+1}" aria-valuemin="0" aria-valuemax="${N}" aria-label="질문 진행"><div style="width:${(state.step+1)/N*100}%"></div></div><div class="eyebrow">IN YOUR EVERYDAY</div><h1 class="question" tabindex="-1">${nl(q[0])}</h1><div class="options">${optionButtons(state.step,'data-answer')}</div><div class="quiz-buddy ${state.answers[state.step]!==undefined?'has-answer':''}"><span class="buddy-orb" aria-hidden="true"><i></i><i></i><b></b></span><span>${state.answers[state.step]!==undefined?(last?'골랐어요. 아래에서 결과를 열어요.':'골랐어요. 다음 질문으로 넘어가요.'):'천천히 골라도 괜찮아요.'}</span></div><p class="tiny qhint">둘 다 비슷하다면, 최근의 나와 더 가까운 쪽으로.</p>${last?`<div class="dock"><button class="primary" data-action="next" ${state.answers[state.step]===undefined?'disabled':''}>내 결과 보기</button></div>`:''}`}
 if(state.screen==='result'){const c=combos[comboKey(r)];html=`<section class="result-intro"><span class="pill">${t.label}</span><h1>${nl(t.title)}</h1><p class="sub">${t.tag}</p>${art(true)}</section>
${friendCard()}
<div class="card"><div class="card-label">나의 관계 온도 구성</div><h3 class="combo-name">${c.name}</h3><p class="bodycopy combo-line">${c.line}</p>${mixBars(r)}</div>
<div class="card"><div class="card-label">마음속 한 문장</div><p class="quote">${nl(t.thought)}</p><p class="bodycopy">${t.desc}</p></div>
<section class="section"><h3>혹시, 이런 순간이 있었나요?</h3><ul class="checklist">${t.signals.map(s=>`<li>${s}</li>`).join('')}</ul></section>
<div class="card"><div class="card-label"><span class="free-tag">오늘 바로 해볼 한 가지</span></div><p class="bodycopy">${t.tip}</p><div class="script-example">${t.line}</div></div>
<div class="share-box"><div class="eyebrow">TAKE THE TEMPERATURE</div><h3>${friend?'다른 친구와는 몇 도일까?':'친구와 나 사이는 몇 도일까?'}</h3><p>링크를 받은 친구가 풀면, 두 사람의 결과로<br>우리 사이의 온도가 나와요.</p><div class="share-actions"><button class="primary" data-action="share">친구에게 테스트 보내기</button><button class="outline-btn" data-action="card">결과 카드 이미지 저장</button></div></div>
<a class="enough-card" href="${ENOUGH_URL}?utm_source=between_test&utm_medium=result&utm_content=${KEYS[r.main]}" data-track="to_enough30"><div class="eyebrow">NEXT STEP · 무료</div><h3>혼자 연습하기 어렵다면,<br>하루 한 칸씩.</h3><p>“충분히 괜찮은 30일”은 기분 체크, 숨 고르기, 머리 비우기를 하루 몇 분으로 이어가는 길이에요. 1주차는 가입 없이 바로 시작해요.</p><span class="enough-go">30일 길 1주차 열어 보기 →</span></a>
<div class="product-teaser"><div class="eyebrow">알아보는 것에서, 써보는 것으로</div><h3>내 상황에서 쓸 말이<br>필요하다면.</h3><p>유형 설명은 여기까지 모두 무료예요.<br>워크북에는 내 기준을 정리하는 질문과<br>직접 바꿔 써볼 상황별 표현을 담았어요.</p><div class="badge-row"><span class="pill">상황별 표현</span><span class="pill">내 기준 정리</span><span class="pill">작은 실천 기록</span></div><button class="text-btn" data-action="product">『${t.workbook}』 안쪽 먼저 보기</button></div>
<p class="tiny result-note">결과는 이번 ${N}개 답변에서 고른 경향을 요약해요. 고정된 성격·의학적 판단이 아니며, 다른 유형의 모습도 함께 있을 수 있어요.</p>
<div class="button-row"><button class="text-btn" data-action="start">다시 해보기</button></div><div class="footer tiny">사이의 온도 · HUCK</div>${dock('친구와 사이의 온도 재 보기','share','답변 내용은 보내지 않고, 결과 유형만 링크에 담겨요')}`}
 if(state.screen==='product'){html=`<button class="back" data-action="result">결과로 돌아가기</button><section class="section"><div class="eyebrow">A SMALL WORKBOOK FOR YOUR RELATIONSHIPS</div><h1 style="font-size:31px">이제, 내 말로<br>연습해볼 시간.</h1><p class="sub">${t.subtitle}</p><div class="mini-cover"><div class="cover-small">사이의 온도 · RELATIONSHIP WORKBOOK</div><h2>${t.workbook}</h2><div class="cover-flower">✳</div><div class="tiny">나를 지키며, 함께하는 작은 연습</div></div><span class="pill">${t.label}을 위한 구성 예시</span></section><section class="section"><h2>안쪽부터 살펴보세요.</h2><p class="bodycopy">아래는 실제로 읽어볼 수 있는 시안 샘플이에요.</p><div class="previewtabs" role="tablist" aria-label="워크북 샘플">${['내 기준 찾기','표현 연습','작은 실천'].map((s,i)=>`<button role="tab" aria-selected="${state.tab===i}" class="${state.tab===i?'active':''}" data-tab="${i}">${s}</button>`).join('')}</div><div class="sheet-paper" role="tabpanel">${preview(t)}</div><p class="sample-label">미리보기 ${state.tab+1} / 3</p></section>
<div class="card"><h3>이 유형은 내용까지 채웠어요.</h3><p class="bodycopy">상황별 표현, 늦어진 일 다시 잇기, 7일 연습, 내 문장집까지. 지금은 무료로 전체를 열어 두었어요. 써 보고 990원 값을 하는지 알려 주세요.</p><a class="primary" href="workbook.html?type=${KEYS[r.main]}" data-track="workbook_open" style="display:block;text-align:center;text-decoration:none;margin-top:18px">워크북 전체 읽고 써보기</a></div>
<div class="section"><div class="pill">오픈 기념가</div><div class="price">990원 <s class="was">9,900원</s> <small>1회 구매</small></div><p class="tiny">아직 판매 전이에요. 아래 버튼은 관심을 알려 주는 용도이고, 결제나 개인정보 입력은 없어요.</p></div>${dock('출시되면 990원에 받고 싶어요','checkout','결제 없음 · 관심 표시만 돼요')}`}
 main.className=state.screen==='home'?'entry-main':(state.screen==='cover'?'cover-main':'');main.innerHTML=html;
 window.RelationMotion?.sync();window.scrollTo({top:0,behavior:'instant'});
}
function preview(t){if(state.tab===0)return `<div class="card-label">01 · 내 마음 먼저 확인하기</div><h3>${t.context},<br>나는 무엇을 원했을까?</h3><p class="bodycopy">최근의 장면 하나를 떠올려보세요.<br>상대가 원한 것과 내가 원한 것을 따로 적어요.</p><p class="bodycopy">상대가 원했던 것</p><div class="writing-line"></div><p class="bodycopy">내가 원했던 것</p><div class="writing-line"></div><p class="bodycopy">지금 내가 가능한 범위</p><div class="writing-line"></div>`;
if(state.tab===1)return `<div class="card-label">02 · 문장 하나 바꿔보기</div><h3>내 말투로 말해도 괜찮아요.</h3><p class="bodycopy">아래는 정답이 아니라 출발점이에요.<br>관계와 상황에 맞게 짧게 바꿔보세요.</p><div class="script-example">${t.line}</div><p class="bodycopy">내가 실제로 쓸 표현</p><div class="writing-line"></div><div class="writing-line"></div>`;
return `<div class="card-label">03 · 오늘의 작은 실험</div><h3>하나만, 다르게 해본다면.</h3><p class="bodycopy">이번 주에 시도할 상황을 하나 정해요.<br>상대의 반응을 통제하기보다, 내가 한 행동을 돌아봐요.</p><p class="bodycopy">시도해볼 장면</p><div class="writing-line"></div><p class="bodycopy">해본 뒤 내가 느낀 점</p><div class="writing-line"></div><p class="bodycopy">다음에는 유지하거나 바꾸고 싶은 것</p><div class="writing-line"></div>`}

let previousFocus=null;
function modal(title,body,withOk=true){previousFocus=document.activeElement;document.getElementById('modal-root').innerHTML=`<div class="modal-wrap"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><button class="close" data-action="close" aria-label="닫기">×</button><h2 id="modal-title">${title}</h2>${body}${withOk?'<button class="primary" data-action="close">확인했어요</button>':''}</section></div>`;document.querySelector('.modal').focus();document.body.style.overflow='hidden'}
function closeModal(){document.getElementById('modal-root').innerHTML='';document.body.style.overflow='';previousFocus?.focus()}

function showResult(){state.res=score(state.answers);state.screen='result';try{localStorage.setItem('bt_last',JSON.stringify(state.answers))}catch{}
 track('bt_complete',{type:KEYS[state.res.main],combo:codeOf(state.res),with_friend:friend?1:0});
 if(friend)track('bt_pair_result',{pair:[friend.main,state.res.main].sort().join(''),friend_type:KEYS[friend.main]});
 render();track('bt_result_seen',{type:KEYS[state.res.main]})}

async function pairShare(){const r=state.res,p=pairOf(friend.main,r.main);const url=`${SHARE_BASE}?from=${codeOf(r)}&utm_source=share&utm_medium=pair`;const text=`우리 사이의 온도는 ${p.temp}℃, “${p.title}”래! 나는 ${types[KEYS[r.main]].label}이 나왔어.`;
 try{if(navigator.share){await navigator.share({title:'사이의 온도',text,url});track('bt_share',{method:'native',from:'pair',type:KEYS[r.main]})}else{await navigator.clipboard.writeText(`${text}\n${url}`);track('bt_share',{method:'copy',from:'pair',type:KEYS[r.main]});modal('결과를 복사했어요.','<p class="bodycopy">친구에게 붙여 넣어 보내 주세요.</p>')}}catch(err){if(err.name!=='AbortError')modal('공유할 링크',`<p class="bodycopy">${text}</p><textarea readonly style="width:100%;height:100px">${url}</textarea>`)}}
async function share(source){const r=state.res;const url=`${SHARE_BASE}?from=${codeOf(r)}&utm_source=share&utm_medium=result`;const t=types[KEYS[r.main]];
 const data={title:'사이의 온도 · 우리 사이는 몇 도?',text:`나는 ${t.label}(${combos[comboKey(r)].name})이 나왔어. 너도 풀어 보면 우리 사이의 온도가 나와!`,url};
 try{if(navigator.share){await navigator.share(data);track('bt_share',{method:'native',from:source,type:KEYS[r.main]})}
 else{await navigator.clipboard.writeText(`${data.text}\n${url}`);track('bt_share',{method:'copy',from:source,type:KEYS[r.main]});modal('링크를 복사했어요.','<p class="bodycopy">카톡이나 메시지에 붙여 넣어 보내 주세요. 친구가 풀면 두 사람 사이의 온도가 나와요.<br><br>답변 내용은 보내지 않고, 결과 유형만 링크에 담겨요.</p>')}}
 catch(err){if(err.name!=='AbortError'){modal('공유할 링크',`<p class="bodycopy">아래 링크를 복사해 보내 주세요.</p><textarea readonly style="width:100%;height:100px">${url}</textarea>`)}}}

async function drawCard(){const r=state.res,t=types[KEYS[r.main]],c=combos[comboKey(r)];const W=1080,H=1350;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 try{await Promise.all(['900 80px','700 40px','500 34px'].map(f=>document.fonts.load(`${f} "Noto Sans KR"`)))}catch{}
 const F=(w,s)=>`${w} ${s}px "Noto Sans KR", sans-serif`;
 const round=(x,y,w,h,rad,fill)=>{g.beginPath();g.roundRect(x,y,w,h,rad);g.fillStyle=fill;g.fill()};
 g.fillStyle='#f4f1fb';g.fillRect(0,0,W,H);
 round(60,60,W-120,H-120,56,'#ffffff');
 g.textAlign='center';g.fillStyle='#262238';g.font=F(800,38);g.fillText('사이의 온도 ✳',W/2,150);
 // mascot
 g.save();g.translate(W/2,330);g.rotate(-0.15);g.beginPath();g.ellipse(0,0,105,118,0,0,Math.PI*2);g.fillStyle=t.color;g.fill();g.lineWidth=5;g.strokeStyle='#48336f';g.stroke();
 g.fillStyle='#48336f';[-30,30].forEach(x=>{g.beginPath();g.ellipse(x,-14,7,10,0,0,Math.PI*2);g.fill()});g.beginPath();g.arc(0,22,18,0.15*Math.PI,0.85*Math.PI);g.lineWidth=4;g.stroke();g.fillStyle='#e0b9e5';[-62,62].forEach(x=>{g.beginPath();g.ellipse(x,14,16,9,0,0,Math.PI*2);g.fill()});g.restore();
 round(W/2-150,480,300,64,32,'#eae3fb');g.fillStyle='#6348ad';g.font=F(700,32);g.fillText(t.label,W/2,524);
 g.fillStyle='#262238';g.font=F(900,66);t.title.split('\n').forEach((l,i)=>g.fillText(l,W/2,640+i*84));
 g.fillStyle='#6d4bd1';g.font=F(700,34);g.fillText(c.name,W/2,830);
 // mix bars
 const order=[r.main,...[0,1,2].filter(i=>i!==r.main).sort((a,b)=>r.pct[b]-r.pct[a])];
 order.forEach((i,k)=>{const y=900+k*78;g.textAlign='left';g.fillStyle='#4a4358';g.font=F(i===r.main?700:500,30);g.fillText(types[KEYS[i]].short,150,y+22);round(370,y-6,460,34,17,'#efeaf6');if(r.pct[i]>0)round(370,y-6,Math.max(34,460*r.pct[i]/100),34,17,types[KEYS[i]].color);g.textAlign='right';g.fillStyle='#262238';g.font=F(700,30);g.fillText(r.pct[i]+'%',930,y+22)});
 g.textAlign='center';g.fillStyle='#746d86';g.font=F(500,30);g.fillText('친구와 나 사이는 몇 도일까?',W/2,1170);
 g.fillStyle='#6d4bd1';g.font=F(700,30);g.fillText('kyi90.github.io/enough-30/between',W/2,1220);
 return cv}
async function saveCard(){track('bt_save_image',{type:KEYS[state.res.main]});const cv=await drawCard();const name=`사이의온도_${types[KEYS[state.res.main]].label}.png`;
 const blob=await new Promise(res=>cv.toBlob(res,'image/png'));const file=new File([blob],name,{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'사이의 온도 결과 카드'});return}catch(e){if(e.name==='AbortError')return}}
 const url=URL.createObjectURL(blob);modal('결과 카드',`<img class="card-img" src="${url}" alt="${types[KEYS[state.res.main]].label} 결과 카드"><p class="tiny" style="margin-top:10px">휴대폰에서는 이미지를 길게 눌러 저장할 수 있어요.</p><a class="primary" href="${url}" download="${name}" style="display:block;text-align:center;text-decoration:none;margin-top:16px">이미지 내려받기</a>`,false)}

document.addEventListener('click',async e=>{
 const link=e.target.closest('a[data-track]');if(link){track('bt_'+link.dataset.track,{type:state.res?KEYS[state.res.main]:''});return}
 const el=e.target.closest('button');if(!el)return;
 if(el.dataset.entryAnswer!==undefined){const choice=Number(el.dataset.entryAnswer);if(!(choice>=0&&choice<3))return;clearTimeout(entryTimer);if(state.answers[0]===undefined)track('bt_start',{with_friend:friend?1:0});state.step=0;state.answers[0]=choice;render();entryTimer=setTimeout(()=>{if(state.screen==='home'&&state.answers[0]===choice){track('bt_step',{q:1});state.screen='quiz';state.step=1;render()}},380);return}
 if(el.dataset.answer!==undefined){clearTimeout(stepTimer);const step=state.step;state.answers[step]=Number(el.dataset.answer);const y=window.scrollY;render();window.scrollTo(0,y);
  if(step<N-1)stepTimer=setTimeout(()=>{if(state.screen==='quiz'&&state.step===step){track('bt_step',{q:step+1});state.step++;render()}},420);return}
 if(el.dataset.tab!==undefined){state.tab=Number(el.dataset.tab);track('bt_workbook_tab',{tab:state.tab+1});const y=window.scrollY;render();window.scrollTo(0,y);return}
 switch(el.dataset.action){
 case'home':clearTimeout(entryTimer);clearTimeout(stepTimer);state.screen='cover';state.step=0;render();break;
 case'begin':track('bt_cover_start',{with_friend:friend?1:0});state.screen='home';state.step=0;render();break;
 case'lastresult':{const a=lastAnswers();if(a){track('bt_last_result');state.answers=a;state.res=score(a);state.screen='result';render()}break;}
 case'start':clearTimeout(entryTimer);clearTimeout(stepTimer);track('bt_retake');state={screen:'home',step:0,answers:[],tab:0,res:null};render();break;
 case'back':clearTimeout(stepTimer);if(state.step>1)state.step--;else{state.screen='home';state.step=0}render();break;
 case'next':if(state.answers[state.step]===undefined)return;track('bt_step',{q:state.step+1});showResult();break;
 case'product':state.screen='product';state.tab=0;track('bt_product_view',{type:KEYS[state.res.main]});render();break;
 case'result':state.screen='result';render();break;
 case'share':share(el.closest('.dock')?'dock':'card');break;
 case'card':saveCard();break;
 case'pairshare':pairShare();break;
 case'checkout':track('bt_checkout_click',{type:KEYS[state.res.main],price:990});modal('알려 주셔서 고마워요.',`<p class="bodycopy">『${types[KEYS[state.res.main]].workbook}』은 아직 만드는 중이에요. 원하는 분이 많으면 먼저 완성해서 990원에 열게요.<br><br>결제나 주문은 일어나지 않았고, 어떤 정보도 받지 않았어요.</p>`);break;
 case'about':track('bt_about');modal('사이의 온도는요',`<p class="bodycopy">일상 장면 ${N}개로 나의 관계 취향을 가볍게 돌아보는 테스트예요. 친구에게 링크를 보내면 두 사람의 결과로 ‘우리 사이의 온도’를 볼 수 있어요.<br><br>심리검사·진단·상담 서비스가 아니며, 임상적 효과를 보장하지 않아요. 답변은 이 기기 안에서만 처리되고 서버로 보내지 않아요. 어떤 화면을 지났는지 같은 이용 통계만 Google Analytics로 모아요.<br><br>같은 점수가 나오면 마지막 문항(가장 자주 겪는 장면)의 답을 따라가요.</p>`);break;
 case'close':closeModal();break;
 }});
document.addEventListener('keydown',e=>{const dialog=document.querySelector('.modal');if(!dialog)return;if(e.key==='Escape')closeModal();if(e.key==='Tab'){const items=dialog.querySelectorAll('button,textarea,a');const first=items[0],last=items[items.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialog)){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===dialog)){e.preventDefault();first.focus()}}});

// Coming back from the workbook: reopen the last result in this tab.
if(params.get('view')==='result'){const a=lastAnswers();if(a){state.answers=a;state.res=score(a);state.screen='result'}}
if(friend)track('bt_friend_landing',{friend_type:KEYS[friend.main]});
track('bt_cover_view',{with_friend:friend?1:0});
render();
