function makeCalendar(el, booked, onPick) {
  const now = new Date(), iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  let month = new Date(now.getFullYear(), now.getMonth(), 1);
  function draw() {
    const y = month.getFullYear(), m = month.getMonth(), today = iso(now);
    let h = `<div class="cal-head"><button data-step="-1" aria-label="Previous month">‹</button><h3>${month.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</h3><button data-step="1" aria-label="Next month">›</button></div><div class="grid">`;
    h += ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=>`<b>${d}</b>`).join("") + "<span></span>".repeat((month.getDay()+6)%7);
    for (let n = 1; n <= new Date(y,m+1,0).getDate(); n++) {
      const k = iso(new Date(y,m,n)), past = k < today, full = booked.has(k);
      h += `<button class="day ${past?"past":full?"full":"free"}" data-date="${k}" ${past||!onPick?"disabled":""} aria-label="${n}, ${past?"past":full?"fully booked":"available"}">${n}</button>`;
    }
    el.innerHTML = h + `</div><p class="key"><i class="free"></i> Available <i class="full"></i> Fully booked</p>`;
  }
  el.onclick = e => {
    const { step, date } = e.target.dataset;
    if (step) month = new Date(month.getFullYear(), month.getMonth() + +step, 1);
    else if (date && onPick) onPick(date);
    else return;
    draw();
  };
  draw();
}
