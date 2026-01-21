function hitungVektor() {
  const timur = Number(document.getElementById("timur").value);
  const barat = Number(document.getElementById("barat").value);
  const utara1 = Number(document.getElementById("utara1").value);
  const utara2 = Number(document.getElementById("utara2").value);

  const x = timur - barat;
  const y = utara1 + utara2;

  const besar = Math.sqrt(x * x + y * y);

  document.getElementById("output").innerHTML = `
    <b>Vektor Perpindahan:</b> v = (${x}, ${y})<br>
    <b>Besar Perpindahan:</b> ${besar.toFixed(2)} meter
  `;

  gambarGrafik(timur, utara1, barat, utara2, x, y);
}

function gambarGrafik(timur, utara1, barat, utara2, x, y) {
  const canvas = document.getElementById("grafik");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const skala = 30; // 1 meter = 30 px
  const max = 10;

  const tengahX = canvas.width / 2;
  const tengahY = canvas.height / 2;

  ctx.font = "12px Arial";

  // ===== GRID + ANGKA =====
  for (let i = -max; i <= max; i++) {
    ctx.beginPath();
    ctx.moveTo(tengahX + i * skala, 0);
    ctx.lineTo(tengahX + i * skala, canvas.height);
    ctx.strokeStyle = "#ddd";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, tengahY - i * skala);
    ctx.lineTo(canvas.width, tengahY - i * skala);
    ctx.stroke();

    if (i !== 0) {
      ctx.fillStyle = "#000";
      ctx.fillText(i, tengahX + i * skala - 5, tengahY + 15);
      ctx.fillText(i, tengahX + 5, tengahY - i * skala + 5);
    }
  }

  // ===== SUMBU =====
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, tengahY);
  ctx.lineTo(canvas.width, tengahY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(tengahX, 0);
  ctx.lineTo(tengahX, canvas.height);
  ctx.stroke();

  ctx.fillText("0", tengahX - 10, tengahY + 15);

  // ===== LINTASAN ROBOT (MERAH) =====
  let px = tengahX;
  let py = tengahY;

  ctx.strokeStyle = "red";
  ctx.lineWidth = 3;

  // Timur 4 m
  garis(px, py, px + timur * skala, py);
  px += timur * skala;

  // Utara 3 m
  garis(px, py, px, py - utara1 * skala);
  py -= utara1 * skala;

  // Barat 2 m
  garis(px, py, px - barat * skala, py);
  px -= barat * skala;

  // Utara 5 m
  garis(px, py, px, py - utara2 * skala);
  py -= utara2 * skala;

  // ===== VEKTOR PERPINDAHAN (BIRU) =====
  const akhirX = tengahX + x * skala;
  const akhirY = tengahY - y * skala;

  ctx.strokeStyle = "blue";
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.moveTo(tengahX, tengahY);
  ctx.lineTo(akhirX, akhirY);
  ctx.stroke();

  // Panah
  const sudut = Math.atan2(tengahY - akhirY, akhirX - tengahX);
  const panah = 12;

  ctx.beginPath();
  ctx.moveTo(akhirX, akhirY);
  ctx.lineTo(
    akhirX - panah * Math.cos(sudut - Math.PI / 6),
    akhirY + panah * Math.sin(sudut - Math.PI / 6),
  );
  ctx.lineTo(
    akhirX - panah * Math.cos(sudut + Math.PI / 6),
    akhirY + panah * Math.sin(sudut + Math.PI / 6),
  );
  ctx.closePath();
  ctx.fillStyle = "blue";
  ctx.fill();

  ctx.fillText(`(${x}, ${y})`, akhirX + 5, akhirY - 5);

  function garis(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
}
