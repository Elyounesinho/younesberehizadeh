const copy = {
en:{
navAbout:"About",navResearch:"Research",navContact:"Contact",eyebrow:"INDEPENDENT RESEARCHER · QUANTITATIVE FINANCE",
name:"Younes Berehi Zadeh",role:"Algorithmic Trading <em>&</em> Quantitative Finance",
intro:"Researching systematic trading methods through pattern recognition, analog forecasting, and integrated risk management.",
explore:'Explore research <span>↗</span>',contactMe:"Contact me",focusLabel:"CORE FOCUS",focusValue:"Systematic strategies · MT5 · MQL5 · Python",
marketsLabel:"MARKETS",marketsValue:"Liquid instruments · Gold · Medium-term",
aboutLabel:"PROFILE",aboutTitle:"Research with a systematic perspective.",
aboutText:"Younes Berehi Zadeh is an independent researcher in algorithmic trading and quantitative finance. He designs and evaluates trading systems based on pattern recognition and analog forecasting, with integrated risk management.",
aboutText2:"His work includes decision engines, Expert Advisors for MetaTrader 5, and custom backtesting tools built with MQL5 and Python. He focuses on liquid instruments, including gold, on medium-term timeframes.",
researchLabel:"METHODOLOGY",researchTitle:"Evidence over curve-fitting.",
researchIntro:"A disciplined research process prioritizes robustness, independent evaluation, and reproducible results.",
p1Title:"Out-of-sample testing",p1Text:"Assessing strategy performance on unseen data beyond the development sample.",
p2Title:"Overfitting control",p2Text:"Controlling model complexity and challenging assumptions under varied conditions.",
p3Title:"Reproducibility",p3Text:"Building transparent workflows and repeatable research procedures.",
toolsLabel:"TOOLKIT",toolsTitle:"Methods & technologies",contactLabel:"04 / GET IN TOUCH",
contactTitle:"Open to thoughtful<br>research conversations.",contactText:"For research discussions, technical collaboration, or professional inquiries.",
orcidNote:"Add profile link",footer:"Independent research · Quantitative finance",top:"Back to top ↑"
},
fa:{
navAbout:"درباره من",navResearch:"پژوهش",navContact:"تماس",eyebrow:"پژوهشگر مستقل · فایننس کمّی",
name:"یونس بریحی زاده",role:"معاملات الگوریتمیک و فایننس کمّی",
intro:"پژوهش و توسعه روش‌های معاملاتی سیستماتیک با استفاده از تشخیص الگو، پیش‌بینی آنالوگ و مدیریت ریسک یکپارچه.",
explore:'مشاهده پژوهش‌ها <span>↙</span>',contactMe:"تماس با من",focusLabel:"حوزه اصلی فعالیت",focusValue:"استراتژی سیستماتیک · MT5 · MQL5 · Python",
marketsLabel:"بازارها",marketsValue:"ابزارهای نقدشونده · طلا · میان‌مدت",
aboutLabel:"معرفی",aboutTitle:"پژوهش با نگاهی سیستماتیک.",
aboutText:"یونس بریحی زاده پژوهشگر مستقل معاملات الگوریتمیک و فایننس کمّی است. او سیستم‌های معاملاتی مبتنی بر تشخیص الگو و پیش‌بینی آنالوگ را با مدیریت ریسک یکپارچه طراحی و ارزیابی می‌کند.",
aboutText2:"کار او توسعه موتورهای تصمیم‌گیری، Expert Advisor برای MetaTrader 5 و ابزارهای بک‌تست اختصاصی با MQL5 و Python را در بر می‌گیرد. تمرکز او بر ابزارهای نقدشونده، از جمله طلا، در تایم‌فریم‌های میان‌مدت است.",
researchLabel:"روش‌شناسی",researchTitle:"تأکید بر شواهد، نه برازش بیش‌ازحد.",
researchIntro:"فرایند پژوهش منضبط، استحکام نتایج، ارزیابی مستقل و بازتولیدپذیری را در اولویت قرار می‌دهد.",
p1Title:"آزمون برون‌نمونه",p1Text:"ارزیابی عملکرد استراتژی با داده‌هایی خارج از نمونه توسعه و بهینه‌سازی.",
p2Title:"کنترل بیش‌برازش",p2Text:"کنترل پیچیدگی مدل و به چالش کشیدن فرضیه‌ها در شرایط متنوع.",
p3Title:"بازتولیدپذیری",p3Text:"ایجاد فرایندهای شفاف و روش‌های پژوهشی تکرارپذیر.",
toolsLabel:"ابزارها",toolsTitle:"روش‌ها و فناوری‌ها",contactLabel:"۰۴ / ارتباط",
contactTitle:"آماده گفت‌وگوهای<br>پژوهشی و حرفه‌ای هستم.",contactText:"برای گفت‌وگوهای پژوهشی، همکاری فنی یا مکاتبات حرفه‌ای.",
orcidNote:"افزودن لینک پروفایل",footer:"پژوهش مستقل · فایننس کمّی",top:"بازگشت به بالا ↑"
}};
let language="en";
const toggle=document.getElementById("langToggle");
function setLanguage(lang){
 language=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(copy[lang][key]!==undefined)el.innerHTML=copy[lang][key]});
 toggle.textContent=lang==="en"?"فارسی":"English";
}
toggle.addEventListener("click",()=>setLanguage(language==="en"?"fa":"en"));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("orcidLink").addEventListener("click",e=>{e.preventDefault();alert(language==="fa"?"لینک ORCID هنوز اضافه نشده است. پس از دریافت شناسه، آدرس پروفایل را در index.html قرار دهید.":"The ORCID profile URL has not been added yet. Insert your profile URL in index.html when available.")});
