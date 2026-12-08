const nav=document.getElementById("nav");
document.getElementById("mobileMenu")?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const backdrop=document.getElementById("modalBackdrop"), titleEl=document.getElementById("modalTitle"), descEl=document.getElementById("modalDescription"), extraEl=document.getElementById("modalExtra"), topicEl=document.getElementById("formTopic");
const presets={
 mercury:["Merkuriy","Merkuriy — Quyoshga eng yaqin sayyora. Uning atmosferasi juda siyrak, yuzasida ko‘plab kraterlar mavjud.","Sayyoralar bo‘yicha savolingizni forma orqali yuborishingiz mumkin."],
 venus:["Venera","Venera qalin atmosfera va juda yuqori sirt harorati bilan tanilgan. Uning atmosferasida bulutlar va kuchli shamollar kuzatiladi.","Venera haqidagi savolingizni yozib yuboring."],
 jupiter:["Yupiter","Yupiter — Quyosh tizimidagi eng katta sayyora. U asosan vodorod va geliydan tashkil topgan gaz giganti.","Yupiter va uning yo‘ldoshlari haqida savol yuboring."],
 saturn:["Saturn","Saturn keng va yorqin halqalari bilan mashhur gaz giganti. Uning halqalari asosan muz va tosh bo‘laklaridan tashkil topgan.","Saturn haqidagi savolingizni yozing."],
 moonlab:["Oy fazalarini kuzatish","Oy fazalarini bir necha kun davomida kuzating. Har kuni sana, vaqt, ob-havo va Oy ko‘rinishini yozib boring. So‘ng kuzatuvlaringizdagi o‘zgarishlarni taqqoslang.","Hech qachon Quyoshga durbin yoki teleskop orqali himoyasiz qaramang."],
 cloudlab:["Bulutlarni kuzatish","Ochiq joydan bulutlarning ko‘rinishi va harakatini xavfsiz kuzating. Kuzatuvlaringizni daftar yoki jadvalga qayd eting.","Kuzatuv natijasi yoki savolingizni yuboring."],
 robotlab:["Robot qanday ishlaydi?","Robotlar sensorlar yordamida atrof-muhitdan ma’lumot oladi, boshqaruv tizimi esa shu ma’lumot asosida buyruqlarni bajaradi.","Qaysi robot turi sizni qiziqtirishini yozing."],
 astronom:["Astronom kasbi","Astronom osmon jismlarini teleskoplar, kuzatuv ma’lumotlari va matematik modellar yordamida o‘rganadi. Fizika, matematika va dasturlash bu sohada foydali.","Astronomiya bo‘yicha qaysi yo‘nalish qiziqtirishini yozing."],
 engineer:["Kosmik muhandis kasbi","Kosmik muhandislar sun’iy yo‘ldoshlar, raketa tizimlari, ilmiy asboblar va kosmik apparatlarni loyihalash hamda sinashda qatnashadi.","Muhandislikka oid savolingizni yuboring."],
 planetologist:["Planetolog kasbi","Planetolog sayyoralar, tabiiy yo‘ldoshlar, asteroidlar va ularning yuzasidagi jarayonlarni o‘rganadi.","Sayyoralar haqidagi qiziqishingizni yozing."],
 programmer:["Ilmiy dasturchi kasbi","Ilmiy dasturchilar katta hajmdagi kuzatuv ma’lumotlarini tahlil qilish, modellashtirish va robot qurilmalarini boshqarish uchun dasturlar yaratadi.","Dasturlash va kosmik fanlar bo‘yicha savolingizni yuboring."],
 contact:["ORBITA bilan bog‘lanish","Savolingiz, taklifingiz yoki hamkorlik bo‘yicha murojaatingizni yuboring. Xabaringiz Telegram bot orqali loyiha mas’uliga yetkaziladi.","Ismingiz va xabaringizni kiriting. Aloqa ma’lumoti ixtiyoriy."],

 about:["ORBITA haqida","ORBITA — kosmos, astronomiya, Yer fanlari va STEM yo‘nalishlarini o‘rganishga yordam beruvchi mustaqil ta’lim portali.","Bu loyiha NASA rasmiy sayti emas. Ta’limiy mavzular va ochiq kosmik tasvirlar asosida mustaqil ishlab chiqilgan."],
 missions:["Kosmik missiyalar","Kosmik missiyalar orqali insoniyat sayyoralar, Quyosh va uzoq koinot haqida yangi ma’lumotlarni o‘rganadi.","Qiziqqan missiyangiz yoki mavzuingizni xabarda yozib qoldiring."],
 students:["O‘quvchilar uchun","Astronomiya, sayyoralar, robototexnika va ilmiy kashfiyotlarni tushunarli materiallar orqali o‘rganing.","Yoshingiz yoki sinfingizni yozishingiz shart emas. Qaysi mavzu sizni qiziqtirishini bildiring."],
 educators:["Ustozlar uchun","Darslarda foydalanish mumkin bo‘lgan mavzular, tasvirlar va ilmiy manbalar bilan tanishing.","Qaysi fan yoki mavzu bo‘yicha material kerakligini xabarda yozing."],
 news1:["Uzoq koinotdan kelgan yorug‘lik","Kosmik teleskoplar turli to‘lqin uzunliklarida olamni kuzatadi. Bu kuzatuvlar yulduzlar va galaktikalar haqida yangi ma’lumot beradi.","Maqola mavzusi bo‘yicha savolingizni yuboring."],
 news2:["Orbita laboratoriyasidagi hayot","Xalqaro kosmik stansiya mikrogravitatsiya sharoitida ilmiy tajribalar o‘tkaziladigan orbital laboratoriyadir.","Kosmosdagi hayot haqida savolingiz bo‘lsa, yozing."],
 news3:["Robotlar bilan yangi olamlarni o‘rganish","Robotik tadqiqot qurilmalari boshqa sayyoralar yuzasini o‘rganib, ilmiy ma’lumotlarni Yerga uzatadi.","Robototexnika va kosmik missiyalar haqida murojaat qoldiring."]
};
function openModal(title,desc,extra=""){
 titleEl.textContent=title;descEl.textContent=desc;extraEl.textContent=extra;topicEl.value=title;
 document.getElementById("formStatus").textContent="";
 document.getElementById("modalForm").reset();
 backdrop.classList.add("open");backdrop.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");
 setTimeout(()=>document.querySelector(".modal input[name=name]")?.focus(),100);
}
function closeModal(){backdrop.classList.remove("open");backdrop.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open")}
document.getElementById("modalClose").addEventListener("click",closeModal);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.querySelectorAll("[data-open-modal]").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.openModal, p=presets[key]||presets.about;openModal(p[0],p[1],p[2]||"");
}));
document.querySelectorAll(".resource-card").forEach(card=>{
 const open=()=>openModal(card.dataset.title,card.dataset.description,"Ushbu mavzu bo‘yicha qo‘shimcha ma’lumot yoki savolingiz bo‘lsa, pastdagi formani to‘ldiring.");
 card.querySelector(".card-link").addEventListener("click",open);
 card.querySelector(".resource-image").addEventListener("click",open);
 card.querySelector(".resource-image").style.cursor="pointer";
});

let category="all";
const search=document.getElementById("searchInput"), cards=[...document.querySelectorAll(".resource-card")];
function filterCards(){const q=search.value.toLocaleLowerCase();let count=0;cards.forEach(c=>{const okCat=category==="all"||c.dataset.category===category;const okText=(c.dataset.search+" "+c.dataset.title).toLocaleLowerCase().includes(q);c.hidden=!(okCat&&okText);if(!c.hidden)count++});document.getElementById("noResults").hidden=count>0;}
document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(c=>c.classList.remove("selected"));chip.classList.add("selected");category=chip.dataset.category;filterCards()}));
search.addEventListener("input",filterCards);
document.getElementById("openSearch").addEventListener("click",()=>{document.getElementById("resources").scrollIntoView();search.focus()});
document.getElementById("loadMore").addEventListener("click",()=>openModal("Qo‘shimcha resurslar","Yangi o‘quv mavzulari va resurslar bo‘yicha taklifingizni yuboring.","Qaysi mavzuni kutayotganingizni yozib qoldiring."));

async function loadNasaImages(){
 const imgs=[...document.querySelectorAll("img[data-nasa]")];
 for(const img of imgs){
  const q=img.dataset.nasa;
  try{
   const res=await fetch("https://images-api.nasa.gov/search?q="+encodeURIComponent(q)+"&media_type=image&page_size=8");
   const data=await res.json();
   const items=data.collection?.items||[];
   const item=items.find(x=>x.links?.some(l=>l.rel==="preview"))||items[0];
   const link=item?.links?.find(l=>l.rel==="preview")?.href;
   if(link)img.src=link;
  }catch(e){/* NASA API vaqtincha ishlamasa mavjud zaxira tasvirlar saqlanadi */}
 }
}
loadNasaImages();

document.getElementById("modalForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget,status=document.getElementById("formStatus");
 if(!form.querySelector('[name=consent]').checked){status.textContent="Yuborish uchun rozilik belgilang.";status.classList.add("error");return;}
 const values=Object.fromEntries(new FormData(form).entries());
 status.textContent="Yuborilmoqda...";status.classList.remove("error");
 const endpoint=location.hostname.endsWith("netlify.app")?"/.netlify/functions/telegram":"/api/telegram";
 try{
  const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:values.name,contact:values.contact||"",message:values.message,topic:values.topic,consent:true})});
  const result=await r.json();if(!r.ok||!result.ok)throw new Error();
  status.textContent="Murojaatingiz Telegram botga yuborildi. Rahmat!";form.reset();topicEl.value=titleEl.textContent;
 }catch(err){status.textContent="Xabar yuborilmadi. Telegram bot sozlamalarini tekshiring.";status.classList.add("error")}
});