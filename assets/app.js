// KokoroPolls — quiz + poll logic (English / Japanese)
// All questions and results are original content.

const DATA = {
  en: {
    qLabel: (a, b) => `Question ${a} of ${b}`,
    share: "Share my result",
    copied: "Result copied — paste it anywhere to share!",
    retake: "Retake quiz",
    yourResult: "Your result",
    pollThanks: "Thanks for voting!",
    pollNote: "Sample results shown for design preview. Connect a real vote counter before launch.",
    questions: [
      { q: "Pick a perfect weekend.", options: [
        ["A road trip with no fixed plan", "A"],
        ["Cooking at home with people you love", "B"],
        ["Solving an escape room with friends", "C"],
        ["A movie marathon and a long walk", "D"],
        ["Trying a brand-new hobby or gadget", "E"]]},
      { q: "In a group project, you are usually the one who…", options: [
        ["Pushes everyone to start and take risks", "A"],
        ["Makes sure nobody feels left out", "B"],
        ["Notices the details others miss", "C"],
        ["Keeps the mood calm and steady", "D"],
        ["Suggests the most original idea", "E"]]},
      { q: "Choose a superpower.", options: [
        ["Super speed", "A"],
        ["Healing others", "B"],
        ["Reading minds", "C"],
        ["Stopping time to enjoy a moment", "D"],
        ["Building any machine you imagine", "E"]]},
      { q: "Your friends would describe you as…", options: [
        ["Bold and energetic", "A"],
        ["Kind and loyal", "B"],
        ["Sharp and observant", "C"],
        ["Gentle and reliable", "D"],
        ["Curious and inventive", "E"]]},
      { q: "Pick an ending you love.", options: [
        ["The hero wins against all odds", "A"],
        ["Two people finally understand each other", "B"],
        ["A shocking truth is revealed", "C"],
        ["Everyday life continues, peacefully", "D"],
        ["A new world opens up", "E"]]}
    ],
    results: {
      A: ["🚀", "The Adventurer", "Action / shonen fan. You run toward challenges instead of away from them. Competition motivates you, and you would rather try and fail than sit still. Your strength is courage; your growth area is patience."],
      B: ["💗", "The Heart", "Romance / drama fan. Relationships are the center of your world. You notice feelings quickly and remember the small things people say. Your strength is empathy; your growth area is setting boundaries."],
      C: ["🔍", "The Detective", "Mystery / thriller fan. Your mind is always connecting clues and you rarely accept the first explanation. Your strength is logic under pressure; your growth area is trusting people sooner."],
      D: ["🍵", "The Calm Soul", "Slice-of-life fan. You find meaning in ordinary days — good food, quiet mornings, honest conversations. Your strength is emotional balance; your growth area is leaving your comfort zone."],
      E: ["🌌", "The Visionary", "Sci-fi / fantasy fan. New ideas, strange worlds, and “what if” questions excite you more than routine. Your strength is imagination; your growth area is finishing what you start."]
    },
    poll: {
      question: "Which anime genre do you rewatch the most?",
      choices: ["Action / Shonen", "Romance / Drama", "Mystery / Thriller", "Slice of Life", "Sci-Fi / Fantasy"],
      seed: [342, 218, 176, 264, 199] // demo numbers — replace with a real backend counter
    }
  },
  ja: {
    qLabel: (a, b) => `質問 ${a} / ${b}`,
    share: "結果をシェアする",
    copied: "結果をコピーしました。好きな場所に貼ってシェアできます！",
    retake: "もう一度診断する",
    yourResult: "あなたの結果",
    pollThanks: "投票ありがとうございます！",
    pollNote: "表示中の結果はデザイン確認用のサンプルです。公開前に実際の投票カウンターを接続してください。",
    questions: [
      { q: "理想の週末は？", options: [
        ["計画なしのドライブ旅行", "A"],
        ["大切な人と家で料理", "B"],
        ["友達と脱出ゲームに挑戦", "C"],
        ["映画を見て、ゆっくり散歩", "D"],
        ["新しい趣味やガジェットを試す", "E"]]},
      { q: "グループ作業であなたの役割は？", options: [
        ["みんなを引っ張って挑戦させる", "A"],
        ["誰も置いていかれないよう気配りする", "B"],
        ["他の人が見落とす細部に気づく", "C"],
        ["落ち着いた雰囲気を保つ", "D"],
        ["一番斬新なアイデアを出す", "E"]]},
      { q: "欲しい超能力は？", options: [
        ["超スピード", "A"],
        ["人を癒やす力", "B"],
        ["心を読む力", "C"],
        ["時間を止めて瞬間を味わう力", "D"],
        ["想像した機械を何でも作る力", "E"]]},
      { q: "友達からどう言われますか？", options: [
        ["大胆でエネルギッシュ", "A"],
        ["優しくて一途", "B"],
        ["鋭くて観察力がある", "C"],
        ["穏やかで頼りになる", "D"],
        ["好奇心旺盛で発想豊か", "E"]]},
      { q: "好きな結末は？", options: [
        ["主人公が逆境を乗り越えて勝つ", "A"],
        ["二人がようやく分かり合える", "B"],
        ["衝撃の真相が明らかになる", "C"],
        ["日常が穏やかに続いていく", "D"],
        ["新しい世界が開ける", "E"]]}
    ],
    results: {
      A: ["🚀", "冒険家タイプ", "アクション・少年漫画好き。困難から逃げるより真正面から挑むタイプです。強みは勇気、伸ばしたいのは忍耐力。友達の間では起爆剤のような存在です。"],
      B: ["💗", "ハートタイプ", "恋愛・ドラマ好き。人間関係が世界の中心で、人の気持ちの変化に敏感です。強みは共感力、課題は他人の感情を背負いすぎないことです。"],
      C: ["🔍", "探偵タイプ", "ミステリー・サスペンス好き。常に手がかりをつなぎ合わせて考えます。強みはプレッシャーの中での論理的思考、課題は人を早く信じることです。"],
      D: ["🍵", "穏やかタイプ", "日常系好き。普通の一日に意味を見いだし、周りの人を安心させます。強みは心のバランス、課題は大きなチャンスで一歩踏み出すことです。"],
      E: ["🌌", "ビジョナリータイプ", "SF・ファンタジー好き。新しいアイデアや不思議な世界に心が躍ります。強みは想像力、課題は最後までやり遂げることです。"]
    },
    poll: {
      question: "何度も見返してしまうアニメのジャンルは？",
      choices: ["アクション・少年漫画", "恋愛・ドラマ", "ミステリー・サスペンス", "日常系", "SF・ファンタジー"],
      seed: [342, 218, 176, 264, 199]
    }
  }
};

const lang = document.documentElement.lang === "ja" ? "ja" : "en";
const t = DATA[lang];

/* ---------- Quiz ---------- */
const quizBox = document.getElementById("quiz");
if (quizBox) {
  let step = 0;
  const score = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  function renderQuestion() {
    const item = t.questions[step];
    quizBox.innerHTML = `
      <div class="progress"><i style="width:${(step / t.questions.length) * 100}%"></i></div>
      <div class="qcount">${t.qLabel(step + 1, t.questions.length)}</div>
      <p class="question">${item.q}</p>
      <div class="options">
        ${item.options.map(([label, key]) =>
          `<button class="option" data-key="${key}">${label}</button>`).join("")}
      </div>`;
    quizBox.querySelectorAll(".option").forEach(btn => {
      btn.addEventListener("click", () => {
        score[btn.dataset.key]++;
        step++;
        step < t.questions.length ? renderQuestion() : renderResult();
      });
    });
  }

  function renderResult() {
    const winner = Object.keys(score).sort((a, b) => score[b] - score[a])[0];
    const [emoji, title, text] = t.results[winner];
    quizBox.innerHTML = `
      <div class="progress"><i style="width:100%"></i></div>
      <div class="result">
        <div class="qcount">${t.yourResult}</div>
        <div class="emoji">${emoji}</div>
        <h3>${title}</h3>
        <p>${text}</p>
        <div class="actions">
          <button class="btn" id="shareBtn">${t.share}</button>
          <button class="btn secondary" id="retakeBtn">${t.retake}</button>
        </div>
        <p class="note" id="shareNote"></p>
      </div>`;
    document.getElementById("retakeBtn").addEventListener("click", () => {
      step = 0;
      Object.keys(score).forEach(k => score[k] = 0);
      renderQuestion();
    });
    document.getElementById("shareBtn").addEventListener("click", async () => {
      const shareText = `${emoji} ${title} — KokoroPolls`;
      const url = location.href;
      if (navigator.share) {
        try { await navigator.share({ title: "KokoroPolls", text: shareText, url }); } catch (e) {}
      } else {
        await navigator.clipboard.writeText(`${shareText} ${url}`);
        document.getElementById("shareNote").textContent = t.copied;
      }
    });
  }

  renderQuestion();
}

/* ---------- Poll ---------- */
const pollBox = document.getElementById("poll");
if (pollBox) {
  const storageKey = "kokoropolls-vote-" + lang;
  const voted = localStorage.getItem(storageKey);

  function renderPoll(myVote) {
    const counts = t.poll.seed.slice();
    if (myVote !== null) counts[myVote]++;
    const total = counts.reduce((a, b) => a + b, 0);
    pollBox.innerHTML = `
      <p class="question">${t.poll.question}</p>
      ${myVote === null
        ? `<div class="options">${t.poll.choices.map((c, i) =>
            `<button class="option" data-i="${i}">${c}</button>`).join("")}</div>`
        : `<p><strong>${t.pollThanks}</strong></p>` +
          counts.map((n, i) => {
            const pct = Math.round((n / total) * 100);
            return `<div class="poll-bar">
              <div class="row"><span>${t.poll.choices[i]}${i === myVote ? " ✓" : ""}</span><span>${pct}%</span></div>
              <div class="track"><div class="fill" style="width:${pct}%"></div></div>
            </div>`;
          }).join("") +
          `<p class="note">${t.pollNote}</p>`}`;
    pollBox.querySelectorAll(".option").forEach(btn => {
      btn.addEventListener("click", () => {
        localStorage.setItem(storageKey, btn.dataset.i);
        renderPoll(Number(btn.dataset.i));
      });
    });
  }

  renderPoll(voted === null ? null : Number(voted));
}
