
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<header>
  <div class="brand">
    <div class="logo">M</div>
    <div><b>AI Marketing Studio</b><small>Studio konten promosi</small></div>
  </div>
  <span class="tag">BETA GRATIS</span>
</header>

<main>
<section class="hero">
  <p class="eyebrow">BUAT KONTEN LEBIH CEPAT</p>
  <h1>Ubah produk atau usaha jadi materi promosi.</h1>
  <p class="muted">Susun ide iklan, caption, dan poster sederhana langsung dari HP.</p>
</section>

<section class="panel">
  <div class="section-title">
    <span>01</span>
    <div><h2>Jenis promosi</h2><p>Pilih kebutuhan konten.</p></div>
  </div>

  <div class="choices">
    <button class="choice active" data-kind="affiliate">Produk affiliate</button>
    <button class="choice" data-kind="business">Usaha / tempat</button>
  </div>

  <label id="nameLabel">Nama produk</label>
  <input id="name" placeholder="Contoh: botol minum stainless">

  <label id="detailLabel">Keunggulan produk</label>
  <textarea id="detail" rows="3" placeholder="Contoh: tahan panas, tidak mudah bocor"></textarea>

  <div class="two">
    <div>
      <label>Target penonton</label>
      <input id="target" placeholder="Contoh: pekerja dan pelajar">
    </div>
    <div>
      <label>Gaya promosi</label>
      <select id="tone">
        <option value="soft">Natural dan meyakinkan</option>
        <option value="energetic">Enerjik dan menarik</option>
        <option value="premium">Premium dan elegan</option>
        <option value="fun">Santai dan lucu</option>
      </select>
    </div>
  </div>

  <label>Foto produk / tempat</label>
  <input id="photo" type="file" accept="image/*">
  <div id="photoPreview" class="photo-preview">Foto akan tampil di sini</div>

  <button id="generate" class="primary">Buat materi promosi →</button>
</section>

<section id="result" class="panel hidden">
  <div class="section-title">
    <span>02</span>
    <div><h2>Hasil promosi</h2><p>Edit dan salin materi.</p></div>
  </div>

  <label>Hook / kalimat pembuka</label>
  <textarea id="hook" rows="2"></textarea>

  <label>Naskah video singkat</label>
  <textarea id="script" rows="6"></textarea>

  <label>Caption media sosial</label>
  <textarea id="caption" rows="4"></textarea>

  <label>Hashtag</label>
  <textarea id="hashtags" rows="2"></textarea>

  <div class="actions">
    <button id="copy" class="secondary">Salin semua teks</button>
    <button id="poster" class="primary">Buat poster</button>
  </div>

  <div id="posterWrap" class="poster-wrap hidden">
    <canvas id="posterCanvas" width="1080" height="1350"></canvas>
    <button id="download" class="secondary">Unduh poster</button>
  </div>
</section>

<section class="note">
  <b>Catatan versi pertama</b>
  <p>Generator naskah menggunakan template lokal. Fitur AI video, model AI, dan suara otomatis akan dikembangkan berikutnya.</p>
</section>
</main>
<footer>AI Marketing Studio · Versi 1.0</footer>
`;

let kind = 'affiliate';
let imageData = null;
const $ = id => document.getElementById(id);

document.querySelectorAll('.choice').forEach(btn => {
  btn.addEventListener('click', () => {
    kind = btn.dataset.kind;
    document.querySelectorAll('.choice').forEach(x =>
      x.classList.toggle('active', x === btn)
    );

    $('nameLabel').textContent = kind === 'affiliate'
      ? 'Nama produk' : 'Nama usaha / tempat';

    $('detailLabel').textContent = kind === 'affiliate'
      ? 'Keunggulan produk'
      : 'Layanan, suasana, atau keunggulan usaha';
  });
});

$('photo').addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    imageData = reader.result;
    $('photoPreview').innerHTML =
      `<img src="${imageData}" alt="Foto pilihan">`;
  };
  reader.readAsDataURL(file);
});

function makeContent() {
  const name = $('name').value.trim();
  const detail = $('detail').value.trim();
  const target = $('target').value.trim() || 'kamu';
  const tone = $('tone').value;

  if (!name) {
    alert('Isi nama produk atau usaha terlebih dahulu.');
    return;
  }

  const business = kind === 'business';
  const benefits = detail || 'pilihan praktis untuk kebutuhan sehari-hari';

  const openers = {
    soft: `Lagi cari ${name}? Coba simak ini dulu.`,
    energetic: `Jangan lewatkan ${name}! Ini alasan kamu perlu tahu.`,
    premium: `Kenali ${name}, pilihan untuk pengalaman lebih berkelas.`,
    fun: `Eh, kamu sudah tahu ${name} belum? Cek dulu!`
  };

  $('hook').value = openers[tone];

  $('script').value =
`ADEGAN 1 - PEMBUKA
Tampilkan ${name} dengan gambar menarik.
Narasi: "${openers[tone]}"

ADEGAN 2 - KEUNGGULAN
Sorot ${benefits}.
Narasi: "${name} menawarkan ${benefits}. Cocok untuk ${target}."

ADEGAN 3 - AJAKAN
Tampilkan detail produk atau suasana tempat.
Narasi: "Cari tahu lebih lanjut dan sesuaikan dengan kebutuhanmu."

Pastikan semua klaim sesuai kondisi sebenarnya.`;

  $('caption').value =
`Sedang mencari ${name.toLowerCase()}?

${name} menawarkan ${benefits}.
Bisa jadi pilihan untuk ${target}.

${business
  ? 'Datang dan kenali layanan kami lebih dekat.'
  : 'Cek informasi produk melalui tautan yang tersedia.'}`;

  $('hashtags').value =
    '#rekomendasi #promosi #kontenjualan ' +
    (business ? '#usahalokal #bisnislokal' : '#affiliate #reviewproduk');

  $('result').classList.remove('hidden');
  $('result').scrollIntoView({ behavior: 'smooth' });
}

$('generate').addEventListener('click', makeContent);

$('copy').addEventListener('click', async () => {
  const all = [
    $('hook').value,
    $('script').value,
    $('caption').value,
    $('hashtags').value
  ].join('\n\n');

  try {
    await navigator.clipboard.writeText(all);
    alert('Materi promosi disalin.');
  } catch {
    alert('Silakan salin teks secara manual.');
  }
});

$('poster').addEventListener('click', () => {
  const canvas = $('posterCanvas');
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#17283d';
  ctx.fillRect(0, 0, 1080, 1350);

  if (imageData) {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(900 / img.width, 600 / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (1080-w)/2, 80, w, h);
      drawText();
    };
    img.src = imageData;
  } else {
    drawText();
  }

  function drawText() {
    ctx.fillStyle = '#9fd7ce';
    ctx.font = 'bold 32px Arial';
    ctx.fillText('AI MARKETING STUDIO', 80, 850);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 70px Arial';
    ctx.fillText($('name').value.trim().slice(0, 22), 80, 980);

    ctx.font = '32px Arial';
    ctx.fillText(($('detail').value || 'Kenali lebih lanjut').slice(0, 45), 80, 1080);
  }

  $('posterWrap').classList.remove('hidden');
});

$('download').addEventListener('click', () => {
  const a = document.createElement('a');
  a.download = 'poster-promosi.png';
  a.href = $('posterCanvas').toDataURL('image/png');
  a.click();
});
