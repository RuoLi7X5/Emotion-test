(function(){"use strict";
const app=document.getElementById("app");
const questions=[
{q:"当喜欢的人很久没有回复消息，你通常会？",a:["忍不住反复查看，猜测是不是自己做错了什么","有些在意，但会先做自己的事情","觉得对方可能在忙，不太受影响","会主动问清楚，不喜欢悬而未决"]},
{q:"发生矛盾时，你更倾向于？",a:["希望马上沟通，尽快确认关系没问题","先冷静一会儿，再找机会谈","不太想谈，等情绪过去就好","把问题说清楚，哪怕过程有些尖锐"]},
{q:"在亲密关系里，你最看重？",a:["稳定回应和被重视的感觉","彼此理解，也保留个人空间","轻松自在，不被过度要求","坦诚直接，有问题能解决"]},
{q:"对方突然变得热情，你会？",a:["很开心，也会期待关系快速升温","享受靠近，但仍然观察彼此是否合适","有点不习惯，想保留自己的节奏","直接表达自己的感受和期待"]},
{q:"当你感到受伤时，最可能？",a:["反复回想细节，希望得到解释","先整理感受，等准备好再表达","把注意力转移开，不想显得脆弱","直接指出问题和自己的底线"]},
{q:"你理想中的相处状态是？",a:["经常联系，确认彼此的重要性","亲密但独立，能分享也能独处","轻松自然，不需要时刻报备","互相尊重，承诺和行动一致"]},
{q:"如果关系进入平淡期，你会？",a:["担心感情变淡，想增加互动","尝试创造共同体验，也接受平淡","觉得平淡很正常，不必刻意改变","和对方讨论双方真正需要什么"]},
{q:"做出重要关系决定时，你通常？",a:["容易受当下情绪和对方态度影响","会结合感受与现实慢慢判断","需要较多独处时间确认想法","明确需求后主动沟通并作决定"]}
];
const types=[
{name:"温柔的确认者",desc:"你重视情感回应，也愿意认真经营关系。稳定、明确的表达能让你更安心。需要留意的是，别把对方每一次沉默都解释成关系的变化。",traits:["情感需求","重视回应","关系投入"]},
{name:"平衡的同行者",desc:"你倾向于在亲密与独立之间寻找平衡。你愿意靠近，也尊重彼此的节奏。关系中的持续沟通，能帮助你避免把克制误当成不需要。",traits:["自我稳定","边界感","双向理解"]},
{name:"自由的观察者",desc:"你需要空间，也更习惯先处理自己的感受。独立是你的力量，但当关系遇到困难时，适度表达需求能让对方更理解你。",traits:["独立自主","慢热谨慎","需要空间"]},
{name:"坦诚的行动派",desc:"你重视清晰、诚实和解决问题。你愿意面对矛盾，不喜欢猜测。记得在追求效率时，也给情绪留一点被理解的时间。",traits:["直接沟通","边界清晰","解决导向"]}
];
const adapter=window.EmotionTestSession.create("love-personality",{buildReport:buildReport});let answers={},current=0;
function buildReport(values){const scores=[0,0,0,0];Object.keys(values).forEach(k=>{const v=Number(values[k]);if(v>=0&&v<4)scores[v]++});let winner=0;scores.forEach((s,i)=>{if(s>scores[winner])winner=i});return{type:types[winner],scores:scores,completedAt:new Date().toISOString()}}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function intro(){app.innerHTML='<div class="eyebrow">LOVE PERSONALITY · 01</div><h1>你在亲密关系中，<br>习惯怎样去爱？</h1><p class="lead">用几分钟回答一些关于相处、情绪与边界的问题。没有标准答案，只有更靠近自己的观察。</p><button class="primary" id="start">开始探索</button><p class="small-note">共 8 道题 · 约 3 分钟 · 完成后生成专属结果</p>';document.getElementById("start").addEventListener("click",()=>{current=0;question()})}
function question(){const item=questions[current];app.innerHTML='<div class="progress-meta"><span>探索进行中</span><span>'+(current+1)+' / '+questions.length+'</span></div><div class="progress"><span style="width:'+((current+1)/questions.length*100)+'%"></span></div><div class="eyebrow">QUESTION '+String(current+1).padStart(2,"0")+'</div><h2 class="question">'+esc(item.q)+'</h2><div class="options">'+item.a.map((v,i)=>'<button class="option '+(answers[current]===i?"selected":"")+'" data-choice="'+i+'">'+esc(v)+'</button>').join("")+'</div><p class="small-note">选择最接近你真实反应的答案即可。</p>';
app.querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",async()=>{answers[current]=Number(b.dataset.choice);try{await adapter.saveAnswers(answers)}catch(e){error(e);return}if(current<questions.length-1){current++;question()}else finish()}))}
async function finish(){app.innerHTML='<div class="loading">正在整理你的测试结果…</div>';try{const s=await adapter.complete(answers);report(s.report)}catch(e){error(e)}}
function report(r){if(!r||!r.type){app.innerHTML='<p class="error">暂时无法读取报告，请刷新页面重试。</p>';return}app.innerHTML='<div class="eyebrow">YOUR LOVE PROFILE</div><h1>你的恋爱人格</h1><section class="report-card"><div class="eyebrow">测试结果</div><h2 class="report-type">'+esc(r.type.name)+'</h2><p class="report-copy">'+esc(r.type.desc)+'</p>'+r.type.traits.map((t,i)=>'<div class="trait"><span>特征 '+(i+1)+'</span><strong>'+esc(t)+'</strong></div>').join("")+'</section><p class="small-note">'+(adapter.mode==="demo"?"演示模式：结果仅保存在当前浏览器。正式售卖前需接入服务端，才能实现跨刷新/设备的云端锁定与报告保存。":"本次测试已完成。再次访问将展示本报告。")+'</p>'}
function error(e){app.innerHTML='<div class="error">'+esc(e.message||"发生错误，请稍后重试。")+'<p><button class="primary" id="retry">重新加载</button></p></div>';document.getElementById("retry").addEventListener("click",init)}
async function init(){try{const s=await adapter.initialize();if(s.status==="completed"){report(s.report);return}if(s.answers)answers=s.answers;if(s.status==="in_progress"&&Object.keys(answers).length){current=Math.min(Object.keys(answers).length,questions.length-1);question()}else intro()}catch(e){error(e)}}
init();
})();