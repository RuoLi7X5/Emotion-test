(function(global){"use strict";
function create(testSlug,options){const config=options||{},apiBase=config.apiBase||"",key="emotion-test:demo:"+testSlug;
function read(){try{return JSON.parse(localStorage.getItem(key)||"null")}catch(_){return null}}
function write(v){localStorage.setItem(key,JSON.stringify(v))}
async function request(path,init){const response=await fetch(apiBase+path,Object.assign({credentials:"include",headers:{"Content-Type":"application/json"}},init||{}));if(!response.ok)throw new Error("服务暂时不可用，请稍后重试。");return response.json()}
return{mode:apiBase?"server":"demo",
async initialize(){if(apiBase)return request("/api/v1/tests/"+encodeURIComponent(testSlug)+"/sessions",{method:"POST"});let s=read();if(!s){s={status:"started",answers:{},report:null,createdAt:Date.now()};write(s)}return s},
async saveAnswers(answers){if(apiBase)return request("/api/v1/sessions/current/answers",{method:"PUT",body:JSON.stringify({answers})});const s=read()||{status:"started",answers:{},report:null};if(s.status==="completed")return s;s.answers=answers;s.status="in_progress";write(s);return s},
async complete(answers){if(apiBase)return request("/api/v1/sessions/current/complete",{method:"POST",body:JSON.stringify({answers})});const s=read()||{status:"started",answers:{},report:null};if(s.status==="completed")return s;s.answers=answers;s.report=config.buildReport(answers);s.status="completed";s.completedAt=Date.now();write(s);return s}}}
global.EmotionTestSession={create:create};
})(window);