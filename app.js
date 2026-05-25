const $ = (sel, root = document) => root.querySelector(sel);
const app = $("#app");
const today = () => new Date().toISOString().slice(0, 10);
const get = (k, d) => JSON.parse(localStorage.getItem(k) || JSON.stringify(d));
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const route = () => location.hash.replace("#", "") || "/";
const go = (path) => { location.hash = path; };

const tasks = [
  ["Sales","Find 3 people on Instagram or Reddit who already do what you want to do. Look at their most engaging post. Write down in one sentence what problem they are solving for people. That problem is your starting point.","You can't build something people want until you understand what they are already paying for. This is market research in 10 minutes, not 3 months."],
  ["Sales","Write your offer in one sentence using this format: 'I help [specific person] achieve [specific result] without [specific pain].' Don't show anyone. Just write it and save it.","If you can't say what you do in one sentence, you don't know what you do yet. This sentence is the foundation everything else is built on."],
  ["Marketing","Find 5 people who match your target customer on Instagram, Reddit, Facebook groups, or LinkedIn. Write down one thing each of them has complained about publicly related to your niche.","Real customers are already telling you what they want. You just have to listen before you start selling."],
  ["Communication","Write a message you would send to one of those 5 people. Do not pitch anything. Ask one genuine question about their experience with the problem you solve. Do not send it yet. Just write it.","The fastest way to validate an idea is a real conversation. This is the message that starts it."],
  ["Sales","Send that message to at least one person from your list. If they reply, ask what their biggest frustration is. Report what happened in tomorrow's check-in.","Every successful business started with one conversation. This is yours."],
  ["Financial Literacy","Decide what you will charge for the simplest version of your offer. Write a specific number, not a range. Then write one sentence justifying why someone would pay that.","Most people avoid pricing because it makes the idea feel real. That is exactly why you do it today."],
  ["Marketing","Write one post draft, do not publish yet, describing the problem your customer has in their own language. No selling. No mentioning your product. Just describe the pain vividly.","Content that describes a problem better than the reader can describe it themselves builds instant trust. That trust converts to customers."],
  ["Marketing","Post the content you wrote yesterday. Choose the platform where your target customer already is. Write the caption, post it, and report what happens.","Data from a real post is worth more than a week of planning the perfect post."],
  ["Sales","Reach out to 3 more potential customers using the message template from Day 4. Personalize each one. Track who replies.","Sales is a volume game at the start. You need data from multiple conversations before patterns emerge."],
  ["Discipline","Review everything from the first 9 days. Write down the one thing that felt most uncomfortable. Then do that exact thing again today, better than last time.","The thing you avoid most is usually the thing that moves you fastest. Leaning into it is how you separate from everyone who stops here."],
  ["Sales","Write out 5 objections someone might have to buying your offer. Then write a one-sentence response to each one that is honest and direct.","Every sale that doesn't happen is because an objection went unanswered. Knowing them in advance means you are always ready."],
  ["Marketing","Post a second piece of content. This time describe a success story, real or hypothetical, of someone who solved the exact problem you solve. Be specific.","Stories sell what features cannot. A specific story is worth a hundred feature lists."],
  ["Networking","Find one person online who has built something similar to what you are building. Follow their journey for a week. Today just identify them and read their last 10 posts.","The fastest education is studying someone who has already done what you are trying to do. You are not copying. You are compressing your timeline."],
  ["Communication","Write a 3-sentence pitch for your offer. Read it out loud. Record yourself on your phone reading it. Listen back and fix anything that sounds unclear or weak.","If you cannot say it clearly out loud you cannot sell it in person. This is the foundation of every future conversation."],
  ["Sales","Follow up with anyone who did not reply to your Day 5 or Day 9 outreach. One line: 'Hey, did you get a chance to see my last message?' That is the whole follow up.","80% of sales happen after the fifth contact. Most people give up after one. Following up is the easiest competitive advantage available."],
  ["Financial Literacy","Calculate what you need to earn in the next 30 days to consider this a success. Write the number. Then calculate how many customers at your Day 6 price gets you there.","Knowing your number makes everything concrete. Vague goals produce vague results."],
  ["Marketing","Post a third piece of content. This time make it controversial or opinion-based about something in your niche. Take a real stance.","Safe content gets ignored. A real opinion attracts the people who agree and filters out the people who would never buy anyway. Both outcomes help you."],
  ["Discipline","Look at your last 17 days. Identify the one habit that has helped your execution the most. Write down how to protect it and make it non-negotiable.","Systems beat motivation. What you protect consistently compounds. What you protect occasionally disappears."],
  ["Sales","Have one real sales conversation today, live, on a call, or in a DM thread. Your goal is not to close. Your goal is to get them to describe their problem in their own words.","Listening in a sales conversation is more powerful than pitching. The customer tells you exactly how to sell to them if you stop talking."],
  ["Networking","Join one online community where your target customer spends time. Do not promote anything. Answer one question genuinely and helpfully.","Being useful in a community builds credibility faster than any ad you could run. People buy from people they already trust."],
  ["Marketing","Review all your content from Days 7, 12, and 17. Which got the most engagement? Write a new post that follows the same structure as that one.","Double down on what works. Most people keep experimenting when the data is already telling them the answer."],
  ["Sales","Create a simple one-page offer document. What the customer gets, what it costs, how they get started. Nothing else. Send it to your next prospect.","A clear written offer removes ambiguity that kills deals in the follow-up phase. If they can read it later, they can say yes later."],
  ["Financial Literacy","Track every dollar that has come in or could come in from this business so far. Write it down with a date. Even if it is zero. Especially if it is zero.","You cannot grow what you do not measure. A business that does not track money is not a business. It is a hobby."],
  ["Discipline","Identify one thing you are spending time on daily that is not moving your business forward. Cut it or reduce it significantly starting today.","Growth requires subtraction as much as addition. The person you want to be does not waste time on what the person you are right now wastes time on."],
  ["Communication","Write a follow-up email or message to every person you have spoken to about your business. Update them on where you are. No pitch. Just an update.","Keeping conversations warm costs almost no time and keeps you top of mind when they are ready to buy."],
  ["Networking","Identify one person who could refer business to you. Not a customer. Someone who already talks to your customers. Reach out and offer value first.","A referral partner who trusts you can send you more business than any marketing campaign you can afford right now."],
  ["Marketing","Write a post that documents your last 26 days honestly. What worked, what did not, what you learned. No polish. Just truth.","Authenticity outperforms perfection every time. People follow the journey, not the highlight reel."],
  ["Sales","Make a list of every person who has shown any interest in what you are building. Reach out to each one today with a direct offer, not a question, an offer.","At some point you have to ask for the sale directly. Day 28 is that point."],
  ["Financial Literacy","Map out what this business looks like with 10 paying customers. What changes? What breaks? What do you need to build or hire to handle that?","Thinking about scale before you have scale reveals the holes in your model while they are still cheap to fix."],
  ["Discipline","Write down everything you have built in 30 days. Every task completed. Every conversation had. Every post published. Every dollar earned or pipeline built. Then decide: what is the goal for the next 30 days?","You started this with an idea and no plan. You now have 30 days of market data, real conversations, and proof of what you are capable of. The next 30 days start tonight."]
].map((t, i) => ({ day: i + 1, skill: t[0], task_text: t[1], why: t[2], completed: false, completed_at: null }));

const nav = () => `<nav class="bottom-nav">${[
  ["/dashboard","⌂","Home"],["/checkin","✓","Today"],["/community","◦◦","Community"],["/plan","▦","Plan"],["/coach","↗","Coach"]
].map(([p,i,l])=>`<a class="${route()===p?"active":""}" href="#${p}"><span class="icon">${i}</span><span>${l}</span></a>`).join("")}</nav>`;
const appbar = () => { const u = get("thesauce_user", {}), s = get("thesauce_streak", {count:0}); return `<header class="appbar"><div class="wrap appbar-inner"><div class="brand">TheSauce</div><div class="streak">🔥 ${s.count}</div><div class="avatar">${(u.name||"B")[0]}</div></div></header>`; };
const cardTask = (task, allow = true) => `<div class="card hot"><span class="skill">${task.skill}</span><p class="task-text">${task.task_text}</p><details class="why"><summary>Why this matters</summary><p>${task.why}</p></details>${allow ? `<button class="btn complete" data-day="${task.day}">${task.completed ? "Completed ✓" : "Mark Complete ✓"}</button>` : ""}</div>`;

function complete(day) {
  const list = get("thesauce_tasks", tasks);
  const task = list.find(t => t.day === Number(day));
  if (!task || task.completed) return;
  task.completed = true; task.completed_at = new Date().toISOString();
  set("thesauce_tasks", list);
  const u = get("thesauce_user", {});
  u.execution_score = Math.min(100, (u.execution_score || 0) + 4);
  u.current_day = Math.min(30, Math.max(u.current_day || 1, Number(day) + 1));
  set("thesauce_user", u);
  const skills = get("thesauce_skills", {sales:0,communication:0,marketing:0,financial_literacy:0,networking:0,discipline:0});
  const key = task.skill.toLowerCase().replaceAll(" ", "_");
  skills[key] = (skills[key] || 0) + 1; set("thesauce_skills", skills);
  render();
}

function guard() {
  const r = route(), u = get("thesauce_user", null);
  const protectedRoutes = ["/dashboard","/checkin","/plan","/community","/coach","/upgrade"];
  if (u && r === "/") return go("/dashboard"), false;
  if (!u && protectedRoutes.includes(r)) return go("/"), false;
  if (u && !u.is_pro && u.current_day > 7 && !["/","/onboarding","/generating","/upgrade"].includes(r)) return go("/upgrade"), false;
  return true;
}

function home() {
  app.innerHTML = `<div class="app"><div class="wrap top-simple"><div class="brand">TheSauce</div></div><main>
    <section class="wrap hero"><div><h1>Stop sitting on it.</h1><p class="muted" style="max-width:480px;font-size:20px">You have the idea. We build the plan. You execute. Every single day.</p><p><a class="btn" href="#/onboarding">Get My Free Plan →</a></p><p class="muted">5 questions. No credit card. No BS.</p></div></section>
    <div class="proof"><strong>4,891 plans built this week</strong><div class="avatars">${["M","P","J","A","T"].map(x=>`<span class="avatar">${x}</span>`).join("")}</div><span class="muted">Join people who stopped overthinking</span></div>
    <section class="section wrap" style="text-align:center"><p style="font-size:clamp(28px,5vw,52px);max-width:820px;margin:auto">You've watched the videos. Read the threads. Saved the posts. Made the Notion doc. And nothing has actually moved.</p><p class="muted" style="max-width:620px;margin:24px auto">Not because you're lazy. Because nobody showed you what to do FIRST, specifically, for your situation, today.</p></section>
    <section class="section wrap grid three">${["Answer 5 questions|Goal, blockers, target, situation, and skills.","Get your execution plan|Specific, sequenced, and built around your constraints.","Do today's task|One thing. Come back tomorrow."].map((s,i)=>{const [a,b]=s.split("|");return `<div><div style="color:var(--accent);font:800 48px 'Plus Jakarta Sans'">0${i+1}</div><h3>${a}</h3><p class="muted">${b}</p></div>`}).join("")}</section>
    <section class="section wrap"><div class="caps">People who stopped waiting</div><div class="grid three">${["Jordan • Houston • Day 31 • Landed first client","Priya • London • Day 19 • First product sold — $127","Marcus • Atlanta • Day 45 • Replaced his 9-5 income","Aaliyah • Miami • Day 14 • Got first 3 paying customers","Tyler • Phoenix • Day 8 • Launched and made first sale","Sam • Austin • Day 22 • Hit $2K in a single month"].map(x=>`<div class="card hot">${x}<br><span class="skill">Verified on TheSauce</span></div>`).join("")}</div></section>
    <section class="section wrap"><h2>Before you talk yourself out of it</h2>${["Is this just another AI chatbot?|No. ChatGPT gives you answers. TheSauce gives you a system that holds you to them.","What if I don't have time?|Daily tasks take under 10 minutes. You have 10 minutes. You're spending them on this right now.","What if I don't have money to start?|Most of the first tasks cost nothing. We work with what you have.","What if my idea isn't good enough?|We'll tell you honestly. That's the point.","Is this free?|First 7 days completely free. No card needed."].map((x,i)=>{const [q,a]=x.split("|");return `<div class="faq ${i===0?"open":""}"><button>${q}<span>+</span></button><p>${a}</p></div>`}).join("")}</section>
    <section class="section wrap"><h2>Your idea has been waiting long enough.</h2><a class="btn" href="#/onboarding">Get My Free Plan →</a><p class="muted">Start in 60 seconds.</p></section>
    <footer class="section wrap muted"><div class="brand" style="color:var(--text)">TheSauce</div><p>TheSauce provides AI-generated coaching for educational and motivational purposes only. We do not guarantee specific financial outcomes. Results vary based on effort, circumstances, and execution.</p></footer>
    <div class="live"><span class="dot"></span><span></span></div></main></div>`;
  const live = $(".live"), msgs = ["Marcus from Atlanta just got his plan. He's moving.","Day 21. Someone in Chicago is still going.","Priya from London landed her first client.","3 people started this in the last hour.","Jordan from Houston just posted a commitment.","Someone hit Day 7. Streak alive.","Aaliyah from Miami just unlocked her next task.","Tyler just joined. He's already on task one."];
  setTimeout(()=>{live.classList.add("show"); $(".live span:last-child").textContent = msgs[Math.floor(Math.random()*msgs.length)]; setTimeout(()=>live.classList.remove("show"),7000);}, 4000);
  document.querySelectorAll(".faq button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));
  document.querySelectorAll('a[href="#/onboarding"]').forEach(a=>a.onclick=e=>{e.preventDefault(); go("/onboarding");});
}

function onboarding() {
  let data = {}, step = 0;
  const steps = [
    ["goal","What do you want to build or make money from?","Be specific. The more real this is, the better your plan.","idea"],
    ["situation","What does your current life actually look like?","No judgment. This shapes everything.","single"],
    ["time","Where does your time actually go every day?","Pick everything that eats your time.","time"],
    ["blockers","What has actually stopped you before?","Pick all that are true. This is between you and the coach.","multi"],
    ["self","Be honest about yourself.","This affects how we build your daily tasks.","self"],
    ["assets","What do you already have going for you?","Even small things count.","assets"],
    ["info","Last thing.","No spam. Just your plan.","info"]
  ];
  const opts = {
    situation:["Full time job - drained by evening","Part time job - some room to work","Student - flexible but broke","Unemployed - time but no money","Self-employed - need more income"],
    time_thieves:["Long work or commute hours","Family or kids","Social media - more than I admit","TV, YouTube, gaming","I genuinely don't know","Overthinking and planning","Social life and going out"],
    daily_time:["15-30 min","30-60 min","1-2 hrs","2+ hrs"],
    blockers:["I don't know where to start","I start but always stop","I'm scared it won't work","I don't have money to invest","I can't stay consistent","I don't believe I can do it","People around me don't get it","I get overwhelmed and freeze"],
    money:["$0","Under $100","$100-500","$500+"],
    fear:["Wasting time on nothing","People thinking I failed","Losing money","Starting and stopping again"],
    belief:["Recently - I do finish things","A while ago","Honestly can't remember","Never really have"],
    assets:["A skill someone would pay for","An existing audience or following","Industry knowledge or experience","A network I haven't used yet","Time - just no direction","Nothing yet - starting from zero"]
  };
  const followups = () => {
    const b = data.blockers || [];
    const screens = [];
    if (b.includes("I don't have money to invest")) screens.push(["budget","How much could you put in right now if you had to?","The first tasks cost nothing. We build around what you actually have.","money"]);
    if (b.includes("I'm scared it won't work")) screens.push(["fear_type","What specifically are you most afraid of?","","fear"]);
    if (b.includes("I don't believe I can do it")) screens.push(["belief_level","When did you last try something new and actually follow through?","","belief"]);
    return screens;
  };
  const flow = () => [...steps.slice(0, 4), ...followups(), ...steps.slice(4)];
  const countFor = key => ({goal:1,situation:2,time:3,blockers:4,self:5,assets:6,info:7}[key] || 4);
  const draw = () => {
    const current = flow(), s = current[step], key = s[0], count = countFor(key), val = data[key];
    app.innerHTML = `<div class="app screen"><div class="progress"><span style="width:${Math.min(100, count/7*100)}%"></span></div><div class="screen-head"><button class="chip back" ${step===0?"style='visibility:hidden'":""}>?</button><span class="muted">${count} of 7</span></div><div class="question"><h2>${s[1]}</h2><p class="muted">${s[2]||""}</p><div id="field"></div></div><div class="fixed-action"><button class="btn next" disabled>Continue ?</button></div></div>`;
    const f = $("#field");
    if (s[3] === "idea") f.innerHTML = `<textarea placeholder="e.g. Start a clothing brand, freelance video editing, sell beats online...">${val||""}</textarea><div class="chips">${["Ecommerce","Freelancing","Content Creator","Real Estate","Service Business","SaaS","Side Income","Coaching"].map(c=>`<button class="chip">${c}</button>`).join("")}</div>`;
    if (s[3] === "single") f.innerHTML = `<div class="grid">${opts[key].map(o=>`<button class="option ${val===o?"selected":""}">${o}</button>`).join("")}</div>`;
    if (s[3] === "multi") f.innerHTML = `<div class="grid two">${opts[key].map(o=>`<button class="option ${(val||[]).includes(o)?"selected":""}">${o}</button>`).join("")}</div>`;
    if (["money","fear","belief"].includes(s[3])) f.innerHTML = `<div class="grid">${opts[s[3]].map(o=>`<button class="option ${val===o?"selected":""}">${o}</button>`).join("")}</div>${s[2]?`<p class="muted">${s[2]}</p>`:""}`;
    if (s[3] === "time") f.innerHTML = `<div class="grid two">${opts.time_thieves.map(o=>`<button class="option ${(data.time_thieves||[]).includes(o)?"selected":""}" data-kind="time_thieves">${o}</button>`).join("")}</div><p style="margin-top:22px">How much time can you realistically protect daily for this - honestly?</p><div class="chips">${opts.daily_time.map(o=>`<button class="chip ${data.daily_time===o?"selected":""}" data-kind="daily_time">${o}</button>`).join("")}</div>`;
    if (s[3] === "self") f.innerHTML = [["self_discipline","How disciplined are you right now?",["Low","Medium","High"]],["phone_habit","How often do you reach for your phone out of boredom?",["Constantly","Sometimes","Rarely"]],["works_out","Do you work out regularly?",["Never","Sometimes","Yes"]],["stress_response","How do you handle things going wrong?",["Shut down","Push through","Depends"]]].map(([k,q,choices])=>`<div style="margin:0 0 18px"><p>${q}</p><div class="chips">${choices.map(c=>`<button class="chip self-chip ${data[k]===c?"selected":""}" data-key="${k}">${c}</button>`).join("")}</div></div>`).join("");
    if (s[3] === "assets") f.innerHTML = `<div class="grid two">${opts.assets.map(o=>`<button class="option ${(data.assets||[]).includes(o)?"selected":""}">${o}</button>`).join("")}</div><textarea id="assets-note" placeholder="e.g. I edit video, I know Excel, I have 800 followers..." style="margin-top:14px">${data.assets_note||""}</textarea>`;
    if (s[3] === "info") f.innerHTML = `<div class="grid"><input id="name" placeholder="First name" value="${data.info?.name||""}"><input id="email" type="email" placeholder="Email" value="${data.info?.email||""}"><input id="city" placeholder="City" value="${data.info?.city||""}"></div><p class="muted">No spam. Just your plan.</p><p class="muted" style="font-size:12px">TheSauce is for informational purposes only. Results vary.</p>`;
    const valid = () => key==="goal" ? (data.goal||"").length >= 10 : key==="time" ? (data.time_thieves||[]).length && data.daily_time : key==="self" ? data.self_discipline && data.phone_habit && data.works_out && data.stress_response : key==="assets" ? (data.assets||[]).length : key==="info" ? data.info?.name && data.info?.email?.includes("@") && data.info?.city : (Array.isArray(data[key]) ? data[key].length : data[key]);
    const update = () => $(".next").disabled = !valid();
    f.oninput = e => { if (s[3]==="idea" && e.target.matches("textarea")) data.goal=e.target.value; if (s[3]==="assets" && e.target.id==="assets-note") data.assets_note=e.target.value; if (key==="info") data.info = {name:$("#name").value,email:$("#email").value,city:$("#city").value}; update(); };
    f.onclick = e => {
      if(e.target.classList.contains("chip") && s[3]==="idea") { data.goal=e.target.textContent; $("textarea").value=data.goal; update(); }
      if(e.target.dataset.kind==="daily_time") { data.daily_time=e.target.textContent; draw(); }
      if(e.target.dataset.kind==="time_thieves") { data.time_thieves=data.time_thieves||[]; data.time_thieves=data.time_thieves.includes(e.target.textContent)?data.time_thieves.filter(x=>x!==e.target.textContent):[...data.time_thieves,e.target.textContent]; draw(); }
      if(e.target.classList.contains("self-chip")) { data[e.target.dataset.key]=e.target.textContent; draw(); }
      if(e.target.classList.contains("option")) { if(["multi","assets"].includes(s[3])){ data[key]=data[key]||[]; data[key]=data[key].includes(e.target.textContent)?data[key].filter(x=>x!==e.target.textContent):[...data[key],e.target.textContent]; } else data[key]=e.target.textContent; draw(); }
    };
    $(".back").onclick = () => { step--; draw(); };
    $(".next").onclick = () => { if(step < flow().length-1){ step++; draw(); } else { const info=data.info; set("thesauce_user",{...info, goal:data.goal, blockers:data.blockers||[], time_thieves:data.time_thieves||[], daily_time:data.daily_time, budget:data.budget||"$0", ninety_day_target:"Make progress in 90 days", current_situation:data.situation, existing_skills:data.assets_note||"", self_discipline:data.self_discipline, phone_habit:data.phone_habit, works_out:data.works_out, stress_response:data.stress_response, assets:data.assets||[], assets_note:data.assets_note||"", fear_type:data.fear_type||null, belief_level:data.belief_level||null, current_day:1, is_pro:false, execution_score:0, onboarding_complete:true, plan_summary_seen:false, joined_at:new Date().toISOString()}); set("thesauce_streak",{count:0,longest:0,last_checkin_date:null}); set("thesauce_skills",{sales:0,communication:0,marketing:0,financial_literacy:0,networking:0,discipline:0}); go("/generating"); } };
    update();
  };
  draw();
}
function personalizedTasks(user) {
  const plan = tasks.map(t => ({...t}));
  if ((user.assets || []).includes("An existing audience or following")) {
    plan[0].task_text = "Look at your existing audience or following. Find 3 people who already engage with your content or know your work. Write down the problem they seem closest to paying you to solve.";
    plan[0].why = "You are not starting from zero. Existing attention is leverage, and today's job is to turn that attention into a clear customer signal.";
  }
  if (user.phone_habit === "Constantly") {
    plan[1].task_text = "Before writing your one-sentence offer, delete or block one app that usually steals your focus for the next 24 hours. Then write the offer using: 'I help [specific person] achieve [specific result] without [specific pain].'";
    plan[1].why = "A distracted brain builds distracted offers. You need one clean window of attention before the market gets your best thinking.";
  }
  if (user.self_discipline === "Low") {
    plan.slice(0, 5).forEach(t => t.task_text = `${t.task_text} Set a 15-minute timer and stop when it ends.`);
  }
  if ((user.current_situation || "").startsWith("Unemployed")) {
    plan[0].why += " You have urgency, so we use it correctly: fast market contact, not panic.";
  }
  return plan;
}

function generating() {
  const user = get("thesauce_user", {});
  set("thesauce_tasks", personalizedTasks(user));
  const lines = ["Reading your goal...","Identifying what's blocking you...","Building your execution sequence...","Calibrating to your schedule...","Writing your first tasks...","Locking in your 90-day target...","Your plan is ready."];
  app.innerHTML = `<div class="app screen" style="align-items:center;justify-content:center;text-align:center"><div class="coach lg"></div><p id="gen">Reading your goal...</p><div style="height:3px;background:var(--border);width:min(360px,80vw)"><span id="bar" style="display:block;height:100%;width:0;background:var(--accent);transition:width 10s ease-in-out"></span></div><button class="btn" id="see" style="margin-top:24px;opacity:0">See your plan →</button></div>`;
  setTimeout(()=>$("#bar").style.width="100%",50);
  lines.forEach((l,i)=>setTimeout(()=>$("#gen").textContent=l,i*1400));
  setTimeout(()=>{$("#see").style.opacity=1; $("#see").onclick=()=>go("/dashboard");}, 10000);
}

function dashboard() {
  const u=get("thesauce_user",{}), list=get("thesauce_tasks",tasks), task=list.find(t=>t.day===u.current_day)||list[0], skills=get("thesauce_skills",{});
  app.innerHTML = `<div class="app">${appbar()}<main class="wrap main"><p class="muted">Good ${new Date().getHours()<12?"morning":"evening"}, ${u.name}.</p><h2>Today's task is simple. Simple doesn't mean optional.</h2><div class="grid two"><div>${cardTask(task)}</div><div class="card"><div class="ring" style="--score:${u.execution_score||0}"><div>${u.execution_score||0}</div></div><p class="muted" style="text-align:center">Execution Score</p></div></div><section class="section"><div class="caps">Skills</div><div class="grid three">${Object.entries(skills).map(([k,v])=>`<div class="card"><strong>${k.replaceAll("_"," ")}</strong><p class="muted">${v||0} tasks completed</p><div style="height:6px;background:var(--border)"><span style="display:block;height:100%;width:${Math.min(100,(v||0)*16)}%;background:var(--accent)"></span></div></div>`).join("")}</div></section><section><div class="caps">What's happening</div><div class="grid three">${seedCommunity().slice(0,3).map(p=>`<div class="card">${p.name} • ${p.city}<p class="muted">${p.content}</p></div>`).join("")}</div></section></main>${nav()}</div>`;
  bindComplete();
  if(!u.plan_summary_seen) summary(u);
}
function summary(u){ document.body.insertAdjacentHTML("beforeend",`<div class="overlay"><div class="modal"><div class="coach lg"></div><h3 style="text-align:center">Here's your plan, ${u.name}.</h3><p class="card hot">${u.goal}</p><p>First, we remove the fog. Then we make you talk to the market. Then we build around what responds.</p><div class="chips">${["Sales","Communication","Marketing","Financial Literacy","Networking","Discipline"].map(s=>`<span class="chip">${s}</span>`).join("")}</div><p class="muted">This plan does not guarantee income. It gives you the next action. You still have to execute.</p><button class="btn" id="start1">Start Day 1 →</button></div></div>`); $("#start1").onclick=()=>{u.plan_summary_seen=true; set("thesauce_user",u); $(".overlay").remove();};}

function checkin() {
  const u=get("thesauce_user",{}), checks=get("thesauce_checkins",[]);
  if(checks.some(c=>c.date===today())) { app.innerHTML = `<div class="app">${appbar()}<main class="wrap main" style="text-align:center"><div class="coach lg"></div><h2>Already done today.</h2><p class="muted">${get("thesauce_streak",{count:0}).count}-day streak. Come back tomorrow.</p><a class="btn" href="#/dashboard">Back to dashboard</a></main>${nav()}</div>`; return; }
  app.innerHTML = `<div class="app screen"><div class="question" style="text-align:center"><div class="coach lg"></div><h2>Did you complete yesterday's task?</h2><div class="grid"><button class="option yes">Yes, I did it ✓</button><button class="option no">Not yet</button></div></div></div>`;
  $(".yes").onclick=()=>finishCheck(true); $(".no").onclick=()=>finishCheck(false);
}
function finishCheck(done) {
  const checks=get("thesauce_checkins",[]); checks.push({date:today(),task_completed:done,blocker:done?null:"Not done yet",mood:null,note:null}); set("thesauce_checkins",checks);
  const st=get("thesauce_streak",{count:0,longest:0,last_checkin_date:null}); if(done){st.count++; st.longest=Math.max(st.longest,st.count);} st.last_checkin_date=today(); set("thesauce_streak",st);
  if(done){ const u=get("thesauce_user",{}); complete(Math.max(1,(u.current_day||1)-1)); return; }
  go("/dashboard");
}

function plan() {
  const u=get("thesauce_user",{}), list=get("thesauce_tasks",tasks);
  app.innerHTML = `<div class="app">${appbar()}<main class="wrap main"><h2>Your 30-Day Plan</h2><p class="muted">Day ${u.current_day} of 30.</p><div class="timeline">${list.map(t=>`<div class="timeline-row ${t.day>u.current_day?"locked":""}"><div><div class="day-dot ${t.completed?"done":t.day===u.current_day?"today":""}"></div><div class="muted">Day ${t.day}</div></div><div class="card ${t.day===u.current_day?"hot":""}"><span class="skill">${t.skill}</span><p class="task-text">${t.task_text}</p>${t.day>u.current_day?`<p class="muted">Locked. Complete today's task first.</p>`: t.completed?`<span class="skill" style="color:var(--success)">✓ Completed</span>`:`<button class="btn complete" data-day="${t.day}">Mark Complete ✓</button>`}</div></div>${[7,14,21,28].includes(t.day)?`<div class="card hot"><span class="caps">Milestone</span><p>${{7:"Foundation complete. You understand your customer and have a written offer.",14:"Validation underway. You've had real conversations and posted real content.",21:"Momentum building. You know what works and you're doing more of it.",28:"Systems forming. You're building something that runs beyond you."}[t.day]}</p></div>`:""}`).join("")}</div></main>${nav()}</div>`;
  bindComplete();
}

function seedCommunity(){ let c=get("thesauce_community",[]); if(c.length>=5) return c; const names=["Marcus|Houston|milestone|Day 21. Still moving.|Ecommerce","Priya|London|win|First client booked. They found me through Instagram.|Freelancing","Jordan|Chicago|commitment|I will launch my landing page by Friday.|SaaS","Aaliyah|Miami|win|Got first 3 paying customers.|Service Business","Tyler|Phoenix|milestone|Day 8. First sale made.|Content Creator","Sam|Austin|win|Hit $2K in a single month.|Real Estate","Nia|Atlanta|commitment|I will send 10 DMs by Thursday.|Coaching","Omar|Dallas|milestone|Day 14. Offer finally clear.|Ecommerce"]; c=Array.from({length:20},(_,i)=>{const p=names[i%names.length].split("|"); return {id:crypto.randomUUID(),name:p[0],city:p[1],type:p[2],content:p[3],niche:p[4],timestamp:Date.now()-i*7*3600000,reactions:{fire:i+2,flex:i%6,bolt:i%4},status:p[2]==="commitment"?"open":undefined};}); set("thesauce_community",c); return c;}
function community() {
  const u=get("thesauce_user",{}); let posts=seedCommunity();
  app.innerHTML = `<div class="app">${appbar()}<main class="wrap main"><h2>Community</h2><button class="chip anon">You: ${u.community_anonymous?"Anonymous":u.name} → ${u.community_anonymous?u.name:"Anonymous"}</button><div class="tabs"><button class="active">My City</button><button>My Niche</button></div><button class="btn post">+ Post a commitment</button><div class="grid" id="feed" style="margin-top:16px">${posts.map(p=>communityCard(p)).join("")}</div></main>${nav()}</div>`;
  $(".anon").onclick=()=>{u.community_anonymous=!u.community_anonymous; set("thesauce_user",u); render();};
  $(".post").onclick=()=>modalPost(u);
  document.querySelectorAll("[data-react]").forEach(b=>b.onclick=()=>{posts=get("thesauce_community",[]); const p=posts.find(x=>x.id===b.dataset.id); p.reactions[b.dataset.react]++; set("thesauce_community",posts); render();});
}
function communityCard(p){return `<div class="card"><strong>${p.name} • ${p.city}</strong><p>${p.content}</p><p class="muted">${p.niche} • ${new Date(p.timestamp).toLocaleDateString()}</p><button class="chip" data-react="fire" data-id="${p.id}">🔥 ${p.reactions.fire}</button><button class="chip" data-react="flex" data-id="${p.id}">💪 ${p.reactions.flex}</button><button class="chip" data-react="bolt" data-id="${p.id}">⚡ ${p.reactions.bolt}</button></div>`}
function modalPost(u){document.body.insertAdjacentHTML("beforeend",`<div class="overlay"><div class="modal"><h3>Post a commitment</h3><input id="commit" placeholder="I will..."><input id="date" type="date"><button class="btn" id="postit">Post it</button></div></div>`); $("#postit").onclick=()=>{const c=get("thesauce_community",[]); c.unshift({id:crypto.randomUUID(),name:u.community_anonymous?`Builder#${Math.floor(1000+Math.random()*9000)}`:u.name,city:u.city,type:"commitment",content:`I will ${$("#commit").value} by ${$("#date").value}`,niche:detectNiche(u.goal),timestamp:Date.now(),reactions:{fire:0,flex:0,bolt:0},status:"open"}); set("thesauce_community",c); $(".overlay").remove(); render();};}
const detectNiche = g => /shop|commerce|product/i.test(g)?"Ecommerce":/freelance|client/i.test(g)?"Freelancing":/saas|software/i.test(g)?"SaaS":/estate|property/i.test(g)?"Real Estate":"Service Business";

function coach() {
  const history=get("thesauce_chat_history",[]);
  app.innerHTML = `<div class="app">${appbar()}<main class="chat"><div class="messages">${history.map(m=>`<div class="msg ${m.role}">${m.content}<div class="muted" style="font-size:11px;margin-top:6px">${new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</div></div>`).join("") || `<div class="card">Your coach knows your goal, blockers, current day, and current task. Ask what matters.</div>`}</div><div class="chips" style="padding:10px 18px">${get("thesauce_coach_chips_dismissed",false)?"":["I'm stuck on today's task","I'm losing motivation","Is my idea actually viable?","How do I get my first customer?","I don't know what to do next"].map(x=>`<button class="chip suggest">${x}</button>`).join("")}</div><div class="chatbar"><textarea id="chatinput" placeholder="Ask your coach..."></textarea><button class="btn send">➜</button></div></main>${nav()}</div>`;
  $(".send").onclick=sendCoach; document.querySelectorAll(".suggest").forEach(b=>b.onclick=()=>{$("#chatinput").value=b.textContent; sendCoach();});
}
function coachReply(text){
  const u=get("thesauce_user",{}), t=text.toLowerCase();
  const lowDiscipline = u.self_discipline === "Low" ? " Keep it smaller than your ego wants. One clean action." : "";
  const noWorkout = u.works_out === "Never" ? " Your physical state affects execution, so protect your energy like it matters." : "";
  const shutdown = u.stress_response === "Shut down" ? " No spiral. Name the problem, shrink the task, move one step." : "";
  const urgency = (u.current_situation||"").startsWith("Unemployed") ? " You have urgency. Use it for action, not panic." : "";
  const groups=[
    [/stuck|confused|lost|help|no idea/,`What specifically is the wall? Name the exact step you cannot move past. Vague problems get vague answers.${shutdown}`],
    [/scared|nervous|fear|fail|risk/,`Name the worst realistic outcome. Not the catastrophic one. The actual worst realistic one. Say it out loud, then do the task anyway.${shutdown}`],
    [/time|busy|overwhelmed|schedule/,`You said you have ${u.daily_time||"protected time"}. Today's task can fit inside that. Do it before the day fills up.`],
    [/money|broke|afford|funding|capital|cost/,`The first 10 tasks cost nothing. A conversation costs nothing. A post costs nothing. What specifically requires money?${urgency}`],
    [/motivation|quit|give up|stop|feel like/,`The best version of ${u.name} is doing the task right now. Motivation is not the requirement. Execution is.${lowDiscipline}${noWorkout}`],
    [/idea|viable|worth|valid|work/,"The market will tell you. Stop asking if it is good and ask if someone will pay for it. Go get data."],
    [/customer|client|sale|sell/,"Your first customer is probably already in your network. Pick one specific person with the problem and start a direct conversation today."]
  ];
  return (groups.find(g=>g[0].test(t))||[0,`Where are you stuck exactly? Be specific. I can't help with everything. I can help with one thing.${lowDiscipline}`])[1].replace("[GOAL]",u.goal).replace("[DAY]",u.current_day);
}
function sendCoach(){ const input=$("#chatinput"), text=input.value.trim(); if(!text) return; set("thesauce_coach_chips_dismissed",true); const h=get("thesauce_chat_history",[]); h.push({role:"user",content:text}); set("thesauce_chat_history",h); input.value=""; coach(); setTimeout(()=>{const h2=get("thesauce_chat_history",[]); h2.push({role:"coach",content:coachReply(text)}); set("thesauce_chat_history",h2); coach();},800); }

function upgrade() {
  const u=get("thesauce_user",{}), st=get("thesauce_streak",{count:0});
  app.innerHTML = `<div class="app screen" style="text-align:center"><div class="question"><div style="font:800 42px 'Plus Jakarta Sans';color:var(--accent)">🔥 ${st.count}-Day Streak</div><p class="muted">Don't lose it.</p><h2>Keep Your Momentum</h2><p class="muted">Your plan has been adapting to you. Your coach knows your blockers, your schedule, your goal. Don't let that go to waste.</p><div class="grid two"><div class="card" style="opacity:.6"><h3>Stop Here</h3><p class="muted">✕ Daily adapted tasks<br>✕ Streak continuation<br>✕ Skill tracking<br>✕ Community access<br>✕ Coach conversations</p><button class="btn ghost wipe">Lose my progress</button></div><div class="card hot"><span class="skill">RECOMMENDED</span><h3>Keep Moving</h3><div style="font:800 34px 'Plus Jakarta Sans'">$24 / month</div><p class="muted">Cancel anytime</p><button class="btn pro">Keep My Momentum →</button></div></div><p class="muted">Save 30% with annual — $16.80/month billed yearly</p></div></div>`;
  $(".pro").onclick=()=>{u.is_pro=true; set("thesauce_user",u); go("/dashboard");};
  $(".wipe").onclick=()=>{Object.keys(localStorage).filter(k=>k.startsWith("thesauce_")).forEach(k=>localStorage.removeItem(k)); go("/");};
}

function showFeedback(card, task, originalDay) {
  card.className = "card hot fade-in";
  card.dataset.taskCard = "";
  card.dataset.day = task.day;
  card.innerHTML = `<h3>How did it go?</h3><div class="grid">
    <button class="option feedback-choice" data-option="completed">Got it done ✓</button>
    <button class="option feedback-choice" data-option="completed_with_issue">Done but ran into something</button>
    <button class="option feedback-choice" data-option="partial">Only partially done</button>
  </div><textarea id="feedback-note" placeholder="Any notes? What happened, what you learned, what got in the way... (optional)" style="margin-top:14px"></textarea><button class="btn feedback-next" disabled style="width:100%;margin-top:14px">Get tomorrow's task →</button>`;
  let selected = "";
  card.querySelectorAll(".feedback-choice").forEach(button => button.onclick = () => {
    selected = button.dataset.option;
    card.querySelectorAll(".feedback-choice").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    card.querySelector(".feedback-next").disabled = false;
  });
  card.querySelector(".feedback-next").onclick = () => finishFeedback(card, task, originalDay, selected, card.querySelector("#feedback-note").value || "");
}

function coachFeedback(option, note, nextDay) {
  const streak = get("thesauce_streak", {count:0}).count;
  if (option === "completed") {
    return ["Good. Here's what's next.", `Day ${nextDay}. Keep it moving.`, "That's how it's done. Next:", `${streak}-day streak. Don't stop now.`][Math.floor(Math.random() * 4)];
  }
  if (/time|busy|rushed|fast/i.test(note)) return "Time pressure is real. Tomorrow's task is designed for your window. Do it first before the day fills up.";
  if (/confused|unclear|didn't understand|not sure/i.test(note)) return "If it felt unclear, do it again differently. The point is contact with the task, not perfection.";
  if (/scared|nervous|awkward|uncomfortable|weird/i.test(note)) return "Discomfort is the signal you're doing something real. The next task continues from exactly where you are.";
  if (/no response|no reply|ignored|nothing/i.test(note)) return "No response is data, not failure. Tomorrow you reach more people. Volume solves what one message can't.";
  return "Noted. Something got in the way. That's the game. Tomorrow's task picks up from where you are.";
}

function finishFeedback(card, task, originalDay, selected, note) {
  const checks = get("thesauce_checkins", []);
  checks.push({date: today(), task_completed: selected !== "partial", blocker: selected === "partial" ? "Partial" : null, mood: null, note, selected_option: selected, feedback_note: note});
  set("thesauce_checkins", checks);

  let user = get("thesauce_user", {});
  let list = get("thesauce_tasks", tasks);
  let shownDay = user.current_day || Math.min(30, task.day + 1);
  let message = coachFeedback(selected, note, shownDay);

  if (selected === "partial") {
    const current = list.find(t => t.day === task.day);
    if (current) { current.completed = false; current.completed_at = null; }
    set("thesauce_tasks", list);
    user.current_day = originalDay;
    user.execution_score = Math.max(0, (user.execution_score || 0) - 4);
    set("thesauce_user", user);
    const skills = get("thesauce_skills", {sales:0,communication:0,marketing:0,financial_literacy:0,networking:0,discipline:0});
    const skillKey = task.skill.toLowerCase().replaceAll(" ", "_");
    skills[skillKey] = Math.max(0, (skills[skillKey] || 0) - 1);
    set("thesauce_skills", skills);
    shownDay = task.day;
    message = "Partial counts. Finish it today before moving to the next one. Here it is again:";
  }

  const shownTask = list.find(t => t.day === shownDay) || list[list.length - 1];
  const preview = list.find(t => t.day === shownDay + 1);
  card.className = "card hot fade-in";
  card.innerHTML = `<p class="muted" style="font-style:italic">${message}</p>${cardTask(shownTask)}${preview ? `<div class="card locked" style="margin-top:14px"><span class="skill">${preview.skill}</span><p class="task-text">${preview.task_text}</p><p class="muted">Preview. Finish the current task to unlock it.</p></div>` : ""}<p><a class="muted" href="#/plan">See full plan →</a></p>`;
  bindComplete();
}

function complete(day, sourceButton = null) {
  const list = get("thesauce_tasks", tasks);
  const task = list.find(t => t.day === Number(day));
  if (!task || task.completed) return;
  const u = get("thesauce_user", {});
  const originalDay = u.current_day || 1;
  task.completed = true; task.completed_at = new Date().toISOString();
  set("thesauce_tasks", list);
  u.execution_score = Math.min(100, (u.execution_score || 0) + 4);
  u.current_day = Math.min(30, Math.max(u.current_day || 1, Number(day) + 1));
  set("thesauce_user", u);
  const skills = get("thesauce_skills", {sales:0,communication:0,marketing:0,financial_literacy:0,networking:0,discipline:0});
  const key = task.skill.toLowerCase().replaceAll(" ", "_");
  skills[key] = (skills[key] || 0) + 1; set("thesauce_skills", skills);
  const card = sourceButton ? sourceButton.closest(".card") : document.querySelector(`.complete[data-day="${day}"]`)?.closest(".card");
  if (!card) return render();
  card.classList.add("complete-flash");
  if (sourceButton) {
    sourceButton.disabled = true;
    sourceButton.textContent = "Completed ✓";
  }
  setTimeout(() => showFeedback(card, task, originalDay), 800);
}

function guard() {
  const r = route(), u = get("thesauce_user", null);
  const protectedRoutes = ["/dashboard","/checkin","/plan","/community","/coach","/upgrade"];
  if (!u) return protectedRoutes.includes(r) ? (go("/"), false) : true;
  if (!u.onboarding_complete) return r === "/onboarding" ? true : (go("/onboarding"), false);
  if (!u.is_pro && u.current_day > 7 && !["/","/onboarding","/generating","/upgrade"].includes(r)) return go("/upgrade"), false;
  if (r === "/") return go(u.is_pro || u.current_day <= 7 ? "/dashboard" : "/upgrade"), false;
  return true;
}

function bindComplete(){ document.querySelectorAll(".complete").forEach(b=>b.onclick=()=>complete(b.dataset.day, b)); }
function render(){ if(!guard()) return; const r=route(); ({"/":home,"/onboarding":onboarding,"/generating":generating,"/dashboard":dashboard,"/checkin":checkin,"/plan":plan,"/community":community,"/coach":coach,"/upgrade":upgrade}[r]||home)(); }
addEventListener("hashchange", render);
render();
