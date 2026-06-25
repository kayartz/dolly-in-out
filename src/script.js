/* ============================================================
   Exp 2 — Dolly Shots Variants · Dolly In/Out
   Each card links to one YouTube clip and opens it on YouTube
   (new tab) when clicked. Edit `id` per card for its own clip.
   Caption types:
     - normal: model + (with camera movement term "term" in prompt)
     - preset: model + ( preset: <preset> )      ← e.g. Higgsfield
   `fail: true` shows a red FAIL marker after the caption.
   ============================================================ */

const YT_ID1 = "iIVwY80-sQc";
const YT_ID2 = "6Yy1wE3exq0";
const YT_ID3 = "fyV9n0XpetA";
const YT_ID4 = "gWC8X1p7y2c";
const YT_ID5 = "ENtM2svQXM8";
const YT_ID6 = "clTJHHzLgzU";
const YT_ID7 = "SY3eaVZlN6s";
const YT_ID8 = "IDU-nx54KgE";
const YT_ID9 = "CltajFpMWTM";
const YT_ID10 = "tW0FCLBBi20";
const YT_ID11 = "ndNHeLtCQOU";
const YT_ID12 = "LEtJC5Xc-Zo";
const YT_ID13 = "TBdZ48TNhHw";
const YT_ID14 = "iG1j0LKvnVs";
// shared link for all boxes

const videos = [
  { title: "CSV Dolly In Word",          model: "Cinematic Studio Video_V1.5", term: "Dolly In", id: YT_ID1 },
  { title: "CSV Dolly Out Word",   model: "Cinematic Studio Video_V1.5", term: "Dolly Out",    id: YT_ID2 },
  { title: "CSV DollyInModel",     model: "Cinematic Studio Video_V1.5 ", preset: " Dolly In model" , id: YT_ID3 },
  { title: "CSV DollyOutModel",          model: "Cinematic Studio Video_V1.5", preset: " Dolly Out model", fail: true, id: YT_ID4 },

  { title: "Higgsfield DoP DollyInModelOnly",      model: "Higgsfield DoP_", preset: " Dolly In model",  id: YT_ID5 },
  { title: "Higgsfield DoP DollyOutModelOnly", model: "Higgsfield DoP_", preset: " Dolly Out model",  id: YT_ID6 },
   { title: "Kling2 6 DollyInWord", model: "Kling2.6_General Model", term: " Dolly In ", fail: true,id: YT_ID7 },
  { title: "Kling2 6 DollyOutWord", model: "Kling2.6_General Model", term: " Dolly Out ", fail: true, id: YT_ID8 },
  
    { title: "Veo 3 1 Dolly In FAIL",      model: "Veo 3.1 _General Model", term: "Dolly In",fail: true,  id: YT_ID9 },
  { title: "Veo 3 1 Dolly Out", model: "Veo 3.1 _General Model", term: " Dolly Out ", id: YT_ID10 },
   { title: "Seedance1 5 Dolly In", model: "Seedance 1.5 _General Model", term: " Dolly In ", id: YT_ID11 },
  { title: "Seedance1 5 Dolly Out", model: "Seedance 1.5 _General Model", term: " Dolly Out ", id: YT_ID12 },
  
  { title: "Minimax Hailuo2 3 Dolly In", model: "Minimax Hailuo 2.3 _General Model", term: " Dolly In ", id: YT_ID13 },
  { title: "Minimax Hailuo2 3 Dolly Out FAIL", model: "Minimax Hailuo 2.3 _General Model", term: " Dolly Out ",fail: true, id: YT_ID14 },
];

const grid = document.getElementById("grid");

videos.forEach((v) => {
  const card = document.createElement("article");
  card.className = "vcard";

  const watchUrl = `https://www.youtube.com/watch?v=${v.id}`;
  const thumbUrl = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
  const failMark = v.fail ? ` <span class="failmark">FAIL</span>` : ``;

  // build the caption: preset style vs camera-movement-term style
  let caption;
  if (v.preset) {
    caption = `${v.model} ( preset: ${v.preset} )${failMark}`;
  } else {
    caption =
      `${v.model}<span class="redhint">(with camera movement term</span> ` +
      `"<span class="term">${v.term}</span>" in prompt )${failMark}`;
  }

  card.innerHTML = `
    <a class="vthumb" href="${watchUrl}" target="_blank" rel="noopener"
       style="background-image:url('${thumbUrl}');background-size:cover;background-position:center;"
       aria-label="Open on YouTube: ${v.title}">
      <div class="vbar">
        <span class="vavatar">k</span>
        <span class="vtitle">${v.title}</span>
      </div>
      <span class="vchannel">kayAI</span>
      <span class="vplay" aria-hidden="true"></span>
    </a>
    <p class="vcap">${caption}</p>
  `;

  grid.appendChild(card);
});
