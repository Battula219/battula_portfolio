// Hero Typing
let text="Battula Prasanna Anjaneyulu",i=0;
(function type(){if(i<text.length){typed.innerHTML+=text[i++];setTimeout(type,80);}})();

// Scroll Reveal
const obs=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting&&x.target.classList.add("show"));});
document.querySelectorAll("section").forEach(s=>obs.observe(s));

// Helpers
const load=(k,d)=>JSON.parse(localStorage.getItem(k))||d;
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));

// Theme Toggle
themeBtn.onclick=()=>{document.body.classList.toggle("light");};

// Profile Photo
profilePhoto.onclick=()=>photoInput.click();
photoInput.onchange=e=>{
let r=new FileReader();
r.onload=()=>{profilePhoto.src=r.result;save("photo",r.result)};
r.readAsDataURL(e.target.files[0]);
};
let p=load("photo",null);if(p)profilePhoto.src=p;

// Resume
let resume;
resumeInput.onchange=e=>resume=e.target.files[0];
function downloadResume(){if(resume){let a=document.createElement("a");a.href=URL.createObjectURL(resume);a.download=resume.name;a.click();}}

// Scroll Function
function scrollTo(id){document.getElementById(id).scrollIntoView({behavior:"smooth"});}

// -------- CRUD SYSTEM --------

// Education
let edu=load("edu",[]),eduEdit=null;
function renderEdu(){
  eduList.innerHTML="";
  edu.forEach((e,i)=>{
    eduList.innerHTML+=`<div class="card"><b>${e.d}</b><p>${e.c}</p><small>${e.y}</small>
    <div class="card-btns"><button onclick="selectEdu(${i})">Edit</button><button onclick="delEdu(${i})">Delete</button></div></div>`;
  });
}
function addEducation(){edu.push({d:degree.value,c:college.value,y:year.value});save("edu",edu);renderEdu();}
function selectEdu(i){eduEdit=i;degree.value=edu[i].d;college.value=edu[i].c;year.value=edu[i].y;}
function updateEducation(){if(eduEdit!=null){edu[eduEdit]={d:degree.value,c:college.value,y:year.value};eduEdit=null;save("edu",edu);renderEdu();}}
function delEdu(i){edu.splice(i,1);save("edu",edu);renderEdu();}
renderEdu();

// Skills
let skills=load("skills",[]),skillEdit=null;
function renderSkills(){
  skillsList.innerHTML="";
  skills.forEach((s,i)=>{
    skillsList.innerHTML=`<div class="card"><b>${s.n}</b><div class="skillbar"><div class="fill" style="width:${s.l}%"></div></div>
    <div class="card-btns"><button onclick="selectSkill(${i})">Edit</button><button onclick="delSkill(${i})">Delete</button></div></div>`; 
  });
}
function addSkill(){skills.push({n:newSkill.value,l:skillLevel.value});save("skills",skills);renderSkills();}
function selectSkill(i){skillEdit=i;newSkill.value=skills[i].n;skillLevel.value=skills[i].l;}
function updateSkill(){if(skillEdit!=null){skills[skillEdit]={n:newSkill.value,l:skillLevel.value};skillEdit=null;save("skills",skills);renderSkills();}}
function delSkill(i){skills.splice(i,1);save("skills",skills);renderSkills();}
renderSkills();

// Projects
let projects=load("projects",[]),projEdit=null;
function renderProjects(){projectList.innerHTML="";projects.forEach((p,i)=>{
projectList.innerHTML+=`<div class="card"><b>${p.t}</b><br><a href="${p.l}" target="_blank">${p.l}</a>
<div class="card-btns"><button onclick="selectProject(${i})">Edit</button><button onclick="delProject(${i})">Delete</button></div></div>`;
});}
function addProject(){projects.push({t:newProject.value,l:projectLink.value});save("projects",projects);renderProjects();}
function selectProject(i){projEdit=i;newProject.value=projects[i].t;projectLink.value=projects[i].l;}
function updateProject(){if(projEdit!=null){projects[projEdit]={t:newProject.value,l:projectLink.value};projEdit=null;save("projects",projects);renderProjects();}}
function delProject(i){projects.splice(i,1);save("projects",projects);renderProjects();}
renderProjects();

// Experience
let exp=load("exp",[]),expEdit=null;
function renderExp(){expList.innerHTML="";exp.forEach((e,i)=>{
expList.innerHTML+=`<div class="card"><b>${e.r}</b> - ${e.o} (${e.y})
<div class="card-btns"><button onclick="selectExp(${i})">Edit</button><button onclick="delExp(${i})">Delete</button></div></div>`;
});}
function addExp(){exp.push({r:expRole.value,o:expOrg.value,y:expYear.value});save("exp",exp);renderExp();}
function selectExp(i){expEdit=i;expRole.value=exp[i].r;expOrg.value=exp[i].o;expYear.value=exp[i].y;}
function updateExp(){if(expEdit!=null){exp[expEdit]={r:expRole.value,o:expOrg.value,y:expYear.value};expEdit=null;save("exp",exp);renderExp();}}
function delExp(i){exp.splice(i,1);save("exp",exp);renderExp();}
renderExp();

// Particles
particlesJS("particles-js",{particles:{number:{value:60},color:{value:"#4facfe"},size:{value:3},move:{speed:2},line_linked:{enable:true}}});
