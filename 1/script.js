
function hitungInvers() {
  // Ambil nilai input
  let A = [
    [Number(a00.value), Number(a01.value), Number(a02.value)],
    [Number(a10.value), Number(a11.value), Number(a12.value)],
    [Number(a20.value), Number(a21.value), Number(a22.value)]
  ];

  // Matriks identitas
  let I = [
    [1,0,0],
    [0,1,0],
    [0,0,1]
  ];

  // Gabung A | I
  let M = A.map((row, i) => [...row, ...I[i]]);

  // Gauss–Jordan
  for (let i = 0; i < 3; i++) {
    let pivot = M[i][i];

    if (pivot === 0) {
      document.getElementById("output").innerHTML =
        "<b>Matriks tidak memiliki invers</b>";
      return;
    }

    // Pivot = 1
    for (let j = 0; j < 6; j++) {
      M[i][j] /= pivot;
    }

    // Nolkan kolom lain
    for (let k = 0; k < 3; k++) {
      if (k !== i) {
        let faktor = M[k][i];
        for (let j = 0; j < 6; j++) {
          M[k][j] -= faktor * M[i][j];
        }
      }
    }
  }

  // Ambil A^-1
  let inv = M.map(row => row.slice(3));

  // Tampilkan hasil
  let html = "<h3>Hasil A<sup>-1</sup></h3><table>";
  inv.forEach(r => {
    html += "<tr>";
    r.forEach(v => {
      html += `<td>${v.toFixed(2)}</td>`;
    });
    html += "</tr>";
  });
  html += "</table>";

  document.getElementById("output").innerHTML = html;
}
