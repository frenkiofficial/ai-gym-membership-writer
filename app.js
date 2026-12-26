// Built by @frenkiofficial — https://github.com/frenkiofficial
const G_FIELDS = ["gym","member","plan","coach","date","time","price","discount","months","msgType","channel","tone","perk","note"];
let gSelected = 0, gCopies = 0, gPreset = 0;
function gMoney(n){ return "$" + Number(n || 0).toFixed(2); }
function gFinalPrice(d){ return Math.max(0, Number(d.price || 0) * (1 - Math.min(100, Math.max(0, Number(d.discount || 0))) / 100)); }
function gPerMonth(d){ return gFinalPrice(d) / Math.max(1, Number(d.months || 1)); }
function gChecks(d){
  return [
    ["Gym named", !!d.gym.trim()], ["Member greeted by name", !!d.member.trim()],
    ["Plan clear", !!d.plan.trim()], ["Coach named", !!d.coach.trim()],
    ["Date included", !!d.date.trim()], ["Price shown", Number(d.price) >= 0 && d.price !== ""],
    ["Perk included", !!d.perk.trim()], ["Helpful note added", !!d.note.trim()],
    ["Validity set", Number(d.months) > 0],
    ["Easy reply action", ["WhatsApp","SMS","Email"].includes(d.channel)]
  ];
}
function gScore(d){ return gChecks(d).filter(c => c[1]).length * 10; }
function gVariants(d){
  const pay = gFinalPrice(d) === 0 ? "FREE" : gMoney(gFinalPrice(d));
  const deal = Number(d.discount) > 0 && Number(d.price) > 0 ? ` (${d.discount}% off ${gMoney(d.price)})` : "";
  const per = Number(d.months) > 1 && gFinalPrice(d) > 0 ? ` — ${gMoney(gPerMonth(d))}/month for ${d.months} months` : "";
  const when = `${d.date} at ${d.time}`;
  const optOut = d.channel === "Email" ? "\n\nPrefer fewer emails? Reply UNSUBSCRIBE." : "\nReply STOP to opt out.";
  const subject = d.channel === "Email" ? `Subject: Your ${d.plan} at ${d.gym} — ${d.date}\n\n` : "";
  const openings = {
    "Renewal reminder": [`Hi ${d.member}! Your ${d.gym} membership is up for renewal 💪`, `Hello ${d.member}, this is ${d.gym} with a renewal reminder.`, `Hi ${d.member} — keep your streak going at ${d.gym}!`],
    "Trial invitation": [`Hi ${d.member}! Come try ${d.gym} on us 🏋️`, `Hello ${d.member}, ${d.gym} would love to invite you in.`, `Hi ${d.member} — your first week at ${d.gym} is waiting.`],
    "We miss you": [`Hi ${d.member}, we miss you at ${d.gym} 👋`, `Hello ${d.member}, it has been a while — ${d.gym} would love to see you back.`, `Hi ${d.member} — your spot at ${d.gym} is still here.`]
  };
  const open = openings[d.msgType] || openings["Renewal reminder"];
  const action = d.msgType === "Renewal reminder"
    ? "Reply RENEW and we will sort it in one message — no queue at the desk."
    : "Reply BOOK and we will hold your spot.";
  const perk = d.perk.trim() ? `\nIncluded: ${d.perk.trim()}.` : "";
  const note = d.note.trim() ? `\nGood to know: ${d.note.trim()}` : "";
  if (d.tone === "Short & sweet") {
    return [
      `${subject}Hi ${d.member}, ${d.gym}: ${d.plan} with ${d.coach}, from ${when}. ${pay}${deal}${per}. ${action}${optOut}`,
      `${subject}${d.member}, your ${d.plan} at ${d.gym} starts ${when} with ${d.coach}. ${pay}${deal}. ${action}${optOut}`,
      `${subject}Hi ${d.member}! ${d.plan}, ${when}, coach ${d.coach} at ${d.gym}. ${pay}${deal}.${perk}\n${action}${optOut}`
    ];
  }
  const sign = d.tone === "Professional" ? `\n\nKind regards,\nThe ${d.gym} team` : `\n\nSee you on the floor,\n${d.gym}`;
  return [
    `${subject}${open[0]}\n\nYour ${d.plan} with coach ${d.coach} runs from ${when}. Total: ${pay}${deal}${per}.${perk}${note}\n\n${action}${sign}${optOut}`,
    `${subject}${open[1]}\n\n${d.plan} with ${d.coach} — from ${when}, ${pay}${deal}${per}.${perk}${note}\n\n${action}${sign}${optOut}`,
    `${subject}${open[2]}\n\nWe have you down for ${d.plan} with coach ${d.coach} from ${when}. You will pay ${pay}${deal}${per}.${perk}${note}\n\n${action}${sign}${optOut}`
  ];
}
function gRead(){ const d = {}; G_FIELDS.forEach(id => { d[id] = document.getElementById(id).value; }); return d; }
function gRender(){
  const d = gRead(), variants = gVariants(d), text = variants[gSelected];
  document.getElementById("statScore").textContent = gScore(d) + " / 100";
  document.getElementById("statPrice").textContent = gFinalPrice(d) === 0 ? "FREE" : gMoney(gFinalPrice(d));
  document.getElementById("statChars").textContent = text.length;
  document.getElementById("statCopies").textContent = gCopies;
  document.getElementById("previewTitle").textContent = `Preview — ${d.channel} · variant ${gSelected + 1} of 3`;
  document.getElementById("previewText").textContent = text;
  document.getElementById("previewMeta").textContent = `${d.msgType} · ${d.tone} · ${text.length} characters · member pays ${gFinalPrice(d) === 0 ? "FREE" : gMoney(gFinalPrice(d))}` + (Number(d.discount) > 0 ? ` after ${d.discount}% off` : "");
  document.getElementById("checklist").innerHTML = gChecks(d).map(c => `<li class="${c[1] ? "ok" : ""}">${c[1] ? "✓" : "○"} ${c[0]}</li>`).join("");
  document.getElementById("variants").innerHTML = variants.map((v, i) => `<button class="variant ${i === gSelected ? "active" : ""}" data-variant="${i}"><b>Variant ${i + 1} · ${v.length} characters</b>${v.replace(/</g, "&lt;")}</button>`).join("");
  document.querySelectorAll("[data-variant]").forEach(btn => btn.addEventListener("click", () => { gSelected = Number(btn.dataset.variant); gRender(); }));
  document.querySelectorAll("#presets button").forEach((btn, i) => btn.classList.toggle("active", i === gPreset));
}
function gApplyPreset(i){
  gPreset = i; gSelected = 0;
  const p = GYM_DATA.presets[i];
  G_FIELDS.forEach(id => { document.getElementById(id).value = p[id]; });
  document.getElementById("copyNote").textContent = "";
  gRender();
}
if (typeof document !== "undefined") {
  document.getElementById("presets").innerHTML = GYM_DATA.presets.map((p, i) => `<button data-preset="${i}">${p.label}</button>`).join("");
  document.querySelectorAll("[data-preset]").forEach(btn => btn.addEventListener("click", () => gApplyPreset(Number(btn.dataset.preset))));
  G_FIELDS.forEach(id => document.getElementById(id).addEventListener("input", gRender));
  document.getElementById("copyBtn").addEventListener("click", async () => {
    const text = gVariants(gRead())[gSelected];
    try { await navigator.clipboard.writeText(text); } catch (e) {}
    gCopies++; gRender();
    document.getElementById("copyNote").textContent = "Copied ✓ — ready to paste into " + gRead().channel + ".";
  });
  document.getElementById("resetBtn").addEventListener("click", () => { gCopies = 0; gApplyPreset(0); });
  gApplyPreset(0);
}
if (typeof module !== "undefined") module.exports = { gMoney, gFinalPrice, gPerMonth, gChecks, gScore, gVariants };
