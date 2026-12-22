// ▼ 1. 新着AI楽曲（mp3 / wav / mp4）
const musicData = [
  {
    id: "m1",
    title: "サンプル曲：名言集リミックス",
    author: "〇〇",
    tags: "#AI楽曲 #名言集",
    file: "song1.mp3",
    type: "audio", // 音声なら "audio"、動画なら "video"
    lyrics: "【歌詞・元ネタ】\nここに歌詞の書き起こしや\n元ネタの解説を書けます。"
  },
  {
    id: "m2",
    title: "サンプル動画：神回クリップ",
    author: "△△",
    tags: "#AI楽曲 #神回",
    file: "video1.mp4",
    type: "video",
    lyrics: "【解説】\n2026年12月の伝説のシーン。"
  }
];

// ▼ 2. 新着YouTube（限定公開URLのIDを入れる）
const youtubeData = [
  {
    id: "y1",
    title: "限定公開YouTubeのタイトル",
    author: "□□",
    tags: "#神回",
    youtubeId: "dQw4w9WgXcQ", // YouTubeのURL「v=〇〇」の〇〇部分だけ貼る
    memo: "YouTube限定公開動画の補足メモ。"
  }
];

// ▼ 3. ギャラリー（画像）
const galleryData = [
  {
    id: "g1",
    title: "currysary ロゴ原画",
    author: "管理人",
    tags: "#名言集",
    file: "sauru1.png"
  }
];

// ▼ 4. 内輪Wiki（用語辞典）
const wikiData = [
  {
    term: "がっかりじゃ",
    desc: "非常用カレーを残した際に発動する伝説のフレーズ。当サイトの合言葉でもある。"
  },
  {
    term: "currysary（カリーサリー）",
    desc: "LINEの保存期限切れを防ぐために設立された秘密のアーカイブ基地。"
  }
];
