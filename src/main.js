
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<header>
  <div class="brand">
    <div class="logo">M</div>
    <div><b>AI Marketing Studio</b><small>Studio konten promosi</small></div>
  </div>
  <span class="tag">HYBRID STUDIO</span>
</header>

<main>
  <section class="hero">
    <p class="eyebrow">AI MARKETING STUDIO 2.0</p>
    <h1>Ubah produk dan usaha menjadi konten promosi.</h1>
    <p class="muted">Buat naskah, poster, dan video promosi langsung dari HP.</p>
  </section>

  <section class="panel">
    <div class="section-title"><span>01</span><div><h2>Materi promosi</h2><p>Masukkan informasi produk atau usaha.</p></div></div>
    <div class="choices">
      <button class="choice active" data-kind="affiliate">Produk affiliate</button>
      <button class="choice" data-kind="business">Usaha / tempat</button>
    </div>
    <label id="nameLabel">Nama produk</label>
    <input id="name" placeholder="Contoh: botol minum stainless">
    <label id="detailLabel">Keunggulan produk</label>
    <textarea id="detail" rows="3" placeholder="Tuliskan keunggulan produk atau layanan"></textarea>
    <div class="two">
      <div><label>Target penonton</label><input id="target" placeholder="Pelajar, pekerja, dll"></div>
      <div><label>Gaya promosi</label>
        <select id="tone">
          <option value="soft">Natural</option>
          <option value="energetic">Enerjik</option>
          <option value="premium">Premium</option>
          <option value="fun">Santai dan lucu</option>
        </select>
      </div>
    </div>
    <label>Foto produk atau tempat</label>
    <input id="photo" type="file" accept="image/*">
    <div id="photoPreview" class="photo-preview">Foto akan tampil di sini</div>
    <button id="generate" class="primary">Buat materi promosi</button>
  </section>

  <section id="result" class="panel hidden">
    <div class="section-title"><span>02</span><div><h2>Materi konten</h2><p>Hasil dapat diedit sebelum digunakan.</p></div></div>
    <label>Hook / pembuka</label><textarea id="hook" rows="2"></textarea>
    <label>Naskah video</label><textarea id="script" rows="6"></textarea>
    <label>Caption</label><textarea id="caption" rows="4"></textarea>
    <label>Hashtag</label><textarea id="hashtags" rows="2"></textarea>
    <div class="actions">
      <button id="copy" class="secondary">Salin semua teks</button>
      <button id="poster" class="primary">Buat poster</button>
    </div>
    <div id="posterWrap" class="poster-wrap hidden">
      <canvas id="posterCanvas" width="1080" height="1350"></canvas>
      <button id="downloadPoster" class="secondary">Unduh poster</button>
    </div>
  </section>

  <section class="panel" id="videoSection">
    <div class="section-title"><span>03</span><div><h2>Video Creator</h2><p>Buat video promosi dari foto.</p></div></div>

    <div class="video-tabs">
      <button class="choice active" data-video="photo">Video dari foto</button>
      <button class="choice" data-video="model">Model AI</button>
    </div>

    <div id="photoMode">
      <p class="muted">Gunakan foto yang sudah diunggah atau pilih foto lain.</p>
      <label>Foto untuk video</label>
      <input id="videoPhoto" type="file" accept="image/*">
      <label>Teks judul video</label>
      <input id="videoTitle" placeholder="Contoh: Temukan produk pilihanmu">
      <label>Teks pendukung</label>
      <input id="videoSubtitle" placeholder="Contoh: Praktis, menarik, dan berkualitas">
      <div class="two">
        <div>
          <label>Durasi</label>
          <select id="duration">
            <option value="8">8 detik</option>
            <option value="12" selected>12 detik</option>
            <option value="15">15 detik</option>
            <option value="20">20 detik</option>
          </select>
        </div>
        <div>
          <label>Gerakan foto</label>
          <select id="motion">
            <option value="zoom">Zoom perlahan</option>
            <option value="pan">Geser perlahan</option>
            <option value="zoomout">Zoom keluar</option>
          </select>
        </div>
      </div>
      <label>Format video</label>
      <select id="videoFormat">
        <option value="vertical">Vertikal 9:16 (TikTok/Reels)</option>
        <option value="square">Kotak 1:1</option>
        <option value="landscape">Landscape 16:9</option>
      </select>
      <button id="previewVideo" class="secondary">Lihat pratinjau</button>
      <div class="video-preview">
        <canvas id="videoCanvas" width="360" height="640"></canvas>
      </div>
      <p id="videoStatus" class="muted">Pilih foto untuk mulai membuat video.</p>
      <button id="exportVideo" class="primary">Buat dan unduh video</button>
      <a id="videoDownload" class="download-link hidden">Unduh video hasil</a>
    </div>

    <div id="modelMode" class="hidden">
      <div class="model-placeholder">
        <h3>AI Model Creator</h3>
        <p>Siapkan konsep model virtual untuk iklan produk.</p>
        <label>Deskripsi model</label>
        <textarea id="modelPrompt" rows="3" placeholder="Contoh: Model pria dewasa memakai kaos hitam, gaya iklan fashion profesional"></textarea>
        <label>Jenis adegan</label>
        <select id="modelScene">
          <option>Model memperkenalkan produk</option>
          <option>Model menggunakan produk</option>
          <option>Model berjalan seperti iklan fashion</option>
          <option>Model berdiri di tempat usaha</option>
        </select>
        <p class="muted">Integrasi generator gambar dan video AI eksternal belum aktif. Deskripsi ini dapat disiapkan untuk layanan AI pada tahap berikutnya.</p>
        <button id="saveModelPrompt" class="secondary">Simpan konsep model</button>
        <p id="modelStatus" class="muted"></p>
      </div>
    </div>
  </section>

  <section class="note">
    <b>Keterangan fitur</b>
    <p>Video dari foto menggunakan animasi lokal. Ekspor menggunakan format yang didukung browser HP. AI model dan video generatif memerlukan integrasi layanan eksternal.</p>
  </section>
</main>
<footer>AI Marketing Studio · Versi 2.0</footer>
`;

let kind = 'affiliate';
let imageData = null;
let videoImage = null;
let videoUrl = null;
let animationFrame = null;

const $ = id => document.getElementById(id);

document.querySelectorAll('[data-kind]').forEach(btn => {
  btn.addEventListener('click', () => {
    kind = btn.dataset.kind;
    document.querySelectorAll('[data-kind]').forEach(x =>
      x.classList.toggle('active', x === btn)
    );
    $('nameLabel').textContent = kind === 'affiliate' ? 'Nama produk' : 'Nama usaha / tempat';
    $('detailLabel').textContent = kind === 'affiliate' ? 'Keunggulan produk' : 'Layanan atau keunggulan usaha';
  });
});

function readImage(file, callback) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

$('photo').addEventListener('change', e => {
  readImage(e.target.files[0], data => {
    imageData = data;
    $('photoPreview').innerHTML = '';
    const img = new Image();
    img.src = data;
    img.alt = 'Foto pilihan';
    $('photoPreview').append(img);
    if (!videoImage) videoImage = img;
  });
});

function makeContent() {
  const name = $('name').value.trim();
  const detail = $('detail').value.trim();
  const target = $('target').value.trim() || 'semua kalangan';
  const tone = $('tone').value;

  if (!name) return alert('Isi nama produk atau usaha terlebih dahulu.');

  const benefits = detail || 'pilihan praktis untuk kebutuhan sehari-hari';
  const openers = {
    soft: `Lagi cari ${name}? Simak informasi ini.`,
    energetic: `Jangan lewatkan ${name}!`,
    premium: `Kenali ${name}, pilihan yang menarik.`,
    fun: `Eh, sudah kenal ${name} belum?`
  };

  $('hook').value = openers[tone];
  $('script').value =
`ADEGAN 1 - PEMBUKA
Tampilkan ${name}.
Narasi: "${openers[tone]}"

ADEGAN 2 - KEUNGGULAN
Sorot ${benefits}.
Narasi: "${name} menawarkan ${benefits}. Cocok untuk ${target}."

ADEGAN 3 - AJAKAN
Tampilkan detail produk atau tempat.
Narasi: "Cari tahu lebih lanjut dan sesuaikan dengan kebutuhanmu."`;

  $('caption').value =
`Sedang mencari ${name}?

${name} menawarkan ${benefits}.
Pilihan untuk ${target}.
${kind === 'business' ? 'Datang dan kenali layanan kami.' : 'Cek informasi produk melalui tautan yang tersedia.'}`;

  $('hashtags').value = '#rekomendasi #promosi #kontenjualan ' +
    (kind === 'business' ? '#usahalokal #bisnislokal' : '#affiliate #reviewproduk');

  $('videoTitle').value = openers[tone];
  $('videoSubtitle').value = benefits;
  $('result').classList.remove('hidden');
  $('result').scrollIntoView({ behavior: 'smooth' });
}

$('generate').addEventListener('click', makeContent);

$('copy').addEventListener('click', async () => {
  const text = [$('hook').value, $('script').value, $('caption').value, $('hashtags').value].join('\n\n');
  try {
    await navigator.clipboard.writeText(text);
    alert('Materi promosi disalin.');
  } catch {
    alert('Salin teks secara manual.');
  }
});

$('poster').addEventListener('click', () => {
  const canvas = $('posterCanvas');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#17283d';
  ctx.fillRect(0, 0, 1080, 1350);

  function draw() {
    ctx.fillStyle = '#9fd7ce';
    ctx.font = 'bold 32px Arial';
    ctx.fillText('AI MARKETING STUDIO', 70, 930);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 65px Arial';
    ctx.fillText($('name').value.trim().slice(0, 22), 70, 1030);
    ctx.font = '30px Arial';
    ctx.fillText($('detail').value.slice(0, 45), 70, 1110);
  }

  if (imageData) {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(900 / img.width, 750 / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (1080-w)/2, 80, w, h);
      draw();
    };
    img.src = imageData;
  } else draw();

  $('posterWrap').classList.remove('hidden');
});

$('downloadPoster').addEventListener('click', () => {
  const a = document.createElement('a');
  a.download = 'poster-promosi.png';
  a.href = $('posterCanvas').toDataURL('image/png');
  a.click();
});

document.querySelectorAll('[data-video]').forEach(btn => {
  btn.addEventListener('click', () => {
    const model = btn.dataset.video === 'model';
    document.querySelectorAll('[data-video]').forEach(x =>
      x.classList.toggle('active', x === btn)
    );
    $('photoMode').classList.toggle('hidden', model);
    $('modelMode').classList.toggle('hidden', !model);
  });
});

$('videoPhoto').addEventListener('change', e => {
  readImage(e.target.files[0], data => {
    const img = new Image();
    img.onload = () => {
      videoImage = img;
      $('videoStatus').textContent = 'Foto siap digunakan.';
      drawVideoFrame(0);
    };
    img.src = data;
  });
});

function dimensions() {
  const format = $('videoFormat').value;
  if (format === 'square') return [640, 640];
  if (format === 'landscape') return [640, 360];
  return [360, 640];
}

function drawVideoFrame(progress) {
  const canvas = $('videoCanvas');
  const ctx = canvas.getContext('2d');
  const [w, h] = dimensions();
  canvas.width = w;
  canvas.height = h;

  ctx.fillStyle = '#101827';
  ctx.fillRect(0, 0, w, h);

  if (videoImage) {
    const scale = Math.max(w / videoImage.width, h / videoImage.height);
    const baseW = videoImage.width * scale;
    const baseH = videoImage.height * scale;
    let zoom = 1 + progress * 0.14;
    if ($('motion').value === 'zoomout') zoom = 1.14 - progress * 0.14;
    const dw = baseW * zoom;
    const dh = baseH * zoom;
    const shift = $('motion').value === 'pan' ? progress * (dw - w) : (dw - w) / 2;
    ctx.drawImage(videoImage, -shift, -(dh - h) / 2, dw, dh);
  }

  const gradient = ctx.createLinearGradient(0, h * 0.45, 0, h);
  gradient.addColorStop(0, 'transparent');
  gradient.addColorStop(1, '#000d');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.shadowColor = '#000';
  ctx.shadowBlur = 8;
  ctx.font = `bold ${Math.max(22, w * 0.065)}px Arial`;
  wrapText(ctx, $('videoTitle').value || $('name').value || 'PROMOSI PRODUK', w / 2, h * 0.76, w * 0.84, Math.max(28, w * 0.08));
  ctx.font = `${Math.max(14, w * 0.035)}px Arial`;
  wrapText(ctx, $('videoSubtitle').value || $('detail').value || 'Kenali lebih lanjut', w / 2, h * 0.88, w * 0.82, Math.max(20, w * 0.05));
  ctx.shadowBlur = 0;
  ctx.textAlign = 'start';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  const lines = [];
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  lines.slice(0, 3).forEach((item, i) => ctx.fillText(item, x, y + i * lineHeight));
}

$('videoFormat').addEventListener('change', () => drawVideoFrame(0));
$('previewVideo').addEventListener('click', () => {
  if (!videoImage) return alert('Pilih foto video terlebih dahulu.');
  drawVideoFrame(0.35);
  $('videoStatus').textContent = 'Pratinjau siap. Tekan Buat dan unduh video untuk merekam.';
});

$('exportVideo').addEventListener('click', async () => {
  if (!videoImage) return alert('Pilih foto video terlebih dahulu.');
  if (!window.MediaRecorder || !$('videoCanvas').captureStream) {
    return alert('Browser HP ini belum mendukung perekaman video. Coba gunakan Chrome terbaru.');
  }

  const canvas = $('videoCanvas');
  const [w, h] = dimensions();
  canvas.width = w;
  canvas.height = h;

  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']
    .find(type => MediaRecorder.isTypeSupported(type));

  if (!mime) return alert('Format rekaman video tidak didukung browser ini.');

  const stream = canvas.captureStream(30);
  let recorder;
  const chunks = [];

  try {
    recorder = new MediaRecorder(stream, { mimeType: mime });
  } catch {
    stream.getTracks().forEach(t => t.stop());
    return alert('Tidak dapat memulai perekaman di perangkat ini.');
  }

  recorder.ondataavailable = e => {
    if (e.data.size) chunks.push(e.data);
  };

  recorder.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    const blob = new Blob(chunks, { type: mime });
    videoUrl = URL.createObjectURL(blob);
    const link = $('videoDownload');
    link.href = videoUrl;
    link.download = 'ai-marketing-promo.webm';
    link.classList.remove('hidden');
    link.textContent = 'Unduh video promosi';
    $('videoStatus').textContent = `Video selesai dibuat (${(blob.size / 1024 / 1024).toFixed(2)} MB). Format WebM.`;
    $('exportVideo').disabled = false;
    $('exportVideo').textContent = 'Buat ulang video';
  };

  $('exportVideo').disabled = true;
  $('exportVideo').textContent = 'Sedang membuat video...';
  $('videoDownload').classList.add('hidden');
  $('videoStatus').textContent = 'Perekaman sedang berlangsung. Jangan tutup aplikasi.';
  recorder.start(250);

  const duration = Number($('duration').value) * 1000;
  const start = performance.now();

  function render(now) {
    const progress = Math.min((now - start) / duration, 1);
    drawVideoFrame(progress);
    if (progress < 1) {
      animationFrame = requestAnimationFrame(render);
    } else {
      recorder.stop();
    }
  }
  animationFrame = requestAnimationFrame(render);
});

$('saveModelPrompt').addEventListener('click', () => {
  const prompt = $('modelPrompt').value.trim();
  if (!prompt) return alert('Isi deskripsi model terlebih dahulu.');
  $('modelStatus').textContent = 'Konsep model tersimpan sementara di halaman ini. Generator AI belum terhubung.';
});
