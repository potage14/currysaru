// 1. 合言葉ロック画面の制御
const SECRET = "がっかりじゃ";
if (localStorage.getItem("currysary_unlocked") === "true") {
  document.getElementById("lockScreen").style.display = "none";
}
function checkPass() {
  const val = document.getElementById("passInput").value.trim();
  if (val === SECRET) {
    localStorage.setItem("currysary_unlocked", "true");
    document.getElementById("lockScreen").style.display = "none";
  } else {
    document.getElementById("lockError").innerText = "合言葉が違います";
  }
}

// 2. data.js から画面を自動生成
let likes = JSON.parse(localStorage.getItem('currysary_likes') || '[]');

function renderAll() {
  // AI楽曲・動画
  const musicList = document.getElementById('musicList');
  musicData.forEach(item => {
    const isLiked = likes.includes(item.id);
    const mediaTag = item.type === 'video' 
      ? `<video controls playsinline src="${item.file}"></video>`
      : `<audio controls src="${item.file}"></audio>`;
    musicList.innerHTML += `
      <div class="media-card item" data-id="${item.id}" data-tag="${item.tags}">
        <div class="media-title">${item.title}</div>
        <div class="media-meta">投稿者：${item.author} / ${item.tags}</div>
        ${mediaTag}
        <div class="card-actions">
          <button class="action-btn" onclick="toggleLyrics(this)">歌詞・解説</button>
          <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${item.id}', this)">${isLiked ? '♥ いいね済' : '♡ いいね'}</button>
          <a class="action-btn" href="${item.file}" download>保存</a>
        </div>
        <div class="lyrics-box">${item.lyrics}</div>
      </div>`;
  });

  // YouTube
  const youtubeList = document.getElementById('youtubeList');
  youtubeData.forEach(item => {
    const isLiked = likes.includes(item.id);
    youtubeList.innerHTML += `
      <div class="media-card item" data-id="${item.id}" data-tag="${item.tags}">
        <div class="media-title">${item.title}</div>
        <div class="media-meta">投稿者：${item.author} / ${item.tags}</div>
        <div class="youtube-wrapper">
          <iframe src="https://youtube.com{item.youtubeId}" allowfullscreen></iframe>
        </div>
        <div class="card-actions">
          <button class="action-btn" onclick="toggleLyrics(this)">メモ</button>
          <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${item.id}', this)">${isLiked ? '♥ いいね済' : '♡ いいね'}</button>
        </div>
        <div class="lyrics-box">${item.memo}</div>
      </div>`;
  });

  // ギャラリー
  const galleryList = document.getElementById('galleryList');
  galleryData.forEach(item => {
    const isLiked = likes.includes(item.id);
    galleryList.innerHTML += `
      <div class="media-card item" data-id="${item.id}" data-tag="${item.tags}">
        <div class="media-title">${item.title}</div>
        <div class="media-meta">投稿者：${item.author} / ${item.tags}</div>
        <img class="gallery-img" src="${item.file}" onclick="zoomImage('${item.file}')">
        <div class="card-actions">
          <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${item.id}', this)">${isLiked ? '♥ いいね済' : '♡ いいね'}</button>
          <a class="action-btn" href="${item.file}" download>保存</a>
        </div>
      </div>`;
  });

  // 内輪Wiki
  const wikiList = document.getElementById('wikiList');
  wikiData.forEach(w => {
    wikiList.innerHTML += `
      <div class="wiki-item">
        <div class="wiki-term">${w.term}</div>
        <div class="wiki-desc">${w.desc}</div>
      </div>`;
  });
}
renderAll();

// 3. 各種ボタン操作
function toggleMenu() {
  document.getElementById('navMenu').classList.toggle('open');
}
function toggleLyrics(btn) {
  const box = btn.closest('.media-card').querySelector('.lyrics-box');
  box.classList.toggle('open');
}
function toggleLike(id, btn) {
  if (likes.includes(id)) {
    likes = likes.filter(i => i !== id);
    btn.classList.remove('liked');
    btn.innerText = '♡ いいね';
  } else {
    likes.push(id);
    btn.classList.add('liked');
    btn.innerText = '♥ いいね済';
  }
  localStorage.setItem('currysary_likes', JSON.stringify(likes));
}
function filterMedia() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.item').forEach(item => {
    item.style.display = item.innerText.toLowerCase().includes(input) ? '' : 'none';
  });
}
function filterByTag(tag, btn) {
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.item').forEach(item => {
    const itemTags = item.getAttribute('data-tag') || '';
    item.style.display = (tag === 'all' || itemTags.includes(tag)) ? '' : 'none';
  });
  toggleMenu();
}
function filterFavorites(btn) {
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.item').forEach(item => {
    const id = item.getAttribute('data-id');
    item.style.display = likes.includes(id) ? '' : 'none';
  });
  toggleMenu();
}
function pickRandom() {
  const items = Array.from(document.querySelectorAll('.item'));
  const target = items[Math.floor(Math.random() * items.length)];
  target.style.display = '';
  target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
  toggleMenu();
}
function openWiki() {
  document.getElementById('wikiModal').style.display = 'flex';
  toggleMenu();
}
function closeWiki() {
  document.getElementById('wikiModal').style.display = 'none';
}
function zoomImage(src) {
  document.getElementById('zoomedImg').src = src;
  document.getElementById('imgModal').style.display = 'flex';
}
