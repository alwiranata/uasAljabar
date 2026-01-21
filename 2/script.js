
function hitungEigen() {
  let a = Number(document.getElementById("a").value);
  let b = Number(document.getElementById("b").value);
  let c = Number(document.getElementById("c").value);
  let d = Number(document.getElementById("d").value);

  // Persamaan karakteristik:
  // λ² - (a + d)λ + (ad - bc) = 0
  let A = 1;
  let B = -(a + d);
  let C = (a * d) - (b * c);

  let diskriminan = B * B - 4 * A * C;

  if (diskriminan < 0) {
    output.innerHTML = "Tidak memiliki nilai eigen real";
    return;
  }

  let lambda1 = (-B + Math.sqrt(diskriminan)) / (2 * A);
  let lambda2 = (-B - Math.sqrt(diskriminan)) / (2 * A);

  output.innerHTML = `
    <b>Persamaan Karakteristik:</b><br>
    λ² ${B >= 0 ? "+" : ""}${B}λ ${C >= 0 ? "+" : ""}${C} = 0
    <br><br>
    <b>Nilai Eigen:</b><br>
    λ₁ = ${lambda1}<br>
    λ₂ = ${lambda2}
  `;
}
