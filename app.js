const places = [
 {name:"Mehribon dorixona",category:"Sog‘liq",city:"Qo‘qon",desc:"Dori vositalari va kundalik salomatlik mahsulotlari.",icon:"✚",access:"Kirish qulayligi haqida ma’lumot tasdiqlanmagan."},
 {name:"Ziyo o‘quv markazi",category:"Ta’lim",city:"Qo‘qon",desc:"Turli fanlar va zamonaviy ko‘nikmalar bo‘yicha ta’lim.",icon:"▣",access:"Lift va pandus haqida ma’lumot tasdiqlanmagan."},
 {name:"Usta xizmatlari",category:"Xizmatlar",city:"Farg‘ona",desc:"Uy-ro‘zg‘or ta’miri bo‘yicha xizmatlar katalogi.",icon:"⚒",access:"Xizmat ko‘rsatish hududini oldindan aniqlashtiring."},
 {name:"Texno savdo",category:"Savdo",city:"Toshkent",desc:"Elektronika va maishiy texnika mahsulotlari.",icon:"▤",access:"Kirish qulayligi haqida ma’lumot tasdiqlanmagan."},
 {name:"Oilaviy poliklinika",category:"Sog‘liq",city:"Toshkent",desc:"Birlamchi tibbiy xizmatlar haqida ma’lumot.",icon:"✚",access:"Nogironligi bo‘lganlar uchun sharoitlarni muassasadan tekshiring."},
 {name:"Shahar kutubxonasi",category:"Joylar",city:"Qo‘qon",desc:"Kitoblar, o‘qish va bilim olish uchun maskan.",icon:"▤",access:"Audio va jismoniy kirish imkoniyatlari tasdiqlanmagan."}
];
let category="all";
const results=document.getElementById("results"), searchInput=document.getElementById("searchInput"), regionSelect=document.getElementById("regionSelect");
function render(){
 const q=searchInput.value.trim().toLocaleLowerCase("uz");
 const filtered=places.filter(p=>(category==="all"||p.category===category)&&(regionSelect.value==="all"||p.city===regionSelect.value)&&(!q||[p.name,p.category,p.city,p.desc].join(" ").toLocaleLowerCase("uz").includes(q)));
 document.getElementById("resultCount").textContent=filtered.length+" ta natija";
 document.getElementById("emptyState").classList.toggle("hidden",filtered.length!==0);
 results.innerHTML=filtered.map(p=>`<article class="place-card"><div class="place-icon">${p.icon}</div><h3>${p.name}</h3><p>${p.desc}</p><span class="tag">${p.category}</span><div class="card-bottom"><small>⌖ ${p.city}</small><button class="details-btn" data-name="${p.name}">Batafsil →</button></div></article>`).join("");
}
document.getElementById("categoryChips").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render();});
searchInput.addEventListener("input",render);regionSelect.addEventListener("change",render);
results.addEventListener("click",e=>{const b=e.target.closest(".details-btn");if(!b)return;const p=places.find(x=>x.name===b.dataset.name);document.getElementById("detailContent").innerHTML=`<div class="detail-content"><span class="tag">${p.category}</span><h2>${p.name}</h2><p>${p.desc}</p><p><b>Hudud:</b> ${p.city}</p><p><b>Qulaylik:</b> ${p.access}</p><p><b>Eslatma:</b> Bu namuna katalog. Ma’lumotlar haqiqiy xizmat ko‘rsatuvchi tomonidan tasdiqlanmagan.</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+" "+p.city)}">Xaritadan qidirish ↗</a></div>`;document.getElementById("detailDialog").showModal();});
const access=document.getElementById("accessDialog"),detail=document.getElementById("detailDialog");
document.getElementById("accessOpen").onclick=()=>access.showModal();
document.getElementById("accessClose").onclick=()=>access.close();
document.getElementById("accessDone").onclick=()=>access.close();
document.getElementById("detailClose").onclick=()=>detail.close();
[access,detail].forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close();}));
render();
