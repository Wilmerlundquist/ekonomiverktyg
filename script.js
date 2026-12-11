/* ===== Gemensamma hjälpfunktioner för alla sidor ===== */

// Är rörelse på? Folk som stängt av animationer i sin telefon eller dator ska slippa dem.
const harRorelse = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Kommer ihåg senaste värdet för varje tal, så att det kan räkna upp från det.
const foregaende = {};

function formatKr(tal) {
  return Math.round(tal).toLocaleString("sv-SE") + " kr";
}

// Visar ett belopp i ett element. Räknar mjukt upp från förra värdet om animera är sant.
function visaTal(el, till, nyckel, animera) {
  if (animera === undefined) { animera = true; }
  const fran = foregaende[nyckel] === undefined ? till : foregaende[nyckel];
  foregaende[nyckel] = till;

  if (!animera || !harRorelse || fran === till) {
    el.textContent = formatKr(till);
    return;
  }

  // Börjar på förra värdet direkt så att rutan aldrig är tom mellan två bilder.
  el.textContent = formatKr(fran);
  const start = performance.now();
  const tid = 450;
  function steg(nu) {
    const t = Math.min(1, (nu - start) / tid);
    const mjuk = 1 - Math.pow(1 - t, 3);
    el.textContent = formatKr(fran + (till - fran) * mjuk);
    if (t < 1 && el.isConnected) { requestAnimationFrame(steg); }
  }
  requestAnimationFrame(steg);
}

// Firande: regnar konfetti över skärmen. Används när ett sparmål nås.
function konfetti() {
  if (!harRorelse) { return; }
  const ruta = document.createElement("div");
  ruta.className = "konfetti";
  const farger = ["#f4a9a8", "#8fc2b2", "#a62b38", "#e9c46a", "#14332b"];
  for (let i = 0; i < 70; i++) {
    const bit = document.createElement("i");
    bit.className = "bit";
    bit.style.left = Math.random() * 100 + "%";
    bit.style.background = farger[i % farger.length];
    bit.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    bit.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
    bit.style.animationDuration = (1.6 + Math.random() * 1.6) + "s";
    bit.style.animationDelay = (Math.random() * 0.4) + "s";
    ruta.appendChild(bit);
  }
  document.body.appendChild(ruta);
  setTimeout(function () { ruta.remove(); }, 4200);
}
