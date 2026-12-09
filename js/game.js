// Core game state and logic
const EMOJIS = {
  casual: ["\u2615", "\ud83d\udcf8", "\ud83c\udf3f", "\ud83d\ude0a"],
  trend: ["\ud83d\udd25", "\u26a1", "\ud83c\udfaf", "\ud83d\ude80"],
  sponsored: ["\u2728", "\ud83d\udce6", "\ud83d\udc8e", "\ud83d\udecd\ufe0f"],
  controversial: ["\ud83d\udca5", "\ud83d\udce2", "\u26a0\ufe0f", "\ud83d\udde3\ufe0f"]
};

let state = {
  week: 1,
  followers: 100,
  intensity: 0,
  reputation: 80,
  posts: []
};

function formatNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return Math.floor(n).toString();
}

function getDefaultCaption(type) {
  const d = {
    casual: ["Just living my best life \u2600\ufe0f", "Morning coffee and good vibes", "Simple days are the best days"],
    trend: ["Trying the new challenge everyone is talking about", "This was way harder than it looked", "Jumping on the trend"],
    sponsored: ["Loving this new product \u2728 #ad", "Partnered with a brand I actually use", "Check the link in bio"],
    controversial: ["Unpopular opinion incoming...", "Nobody is talking about this enough", "Hot take:"]
  };
  return d[type][Math.floor(Math.random() * d[type].length)];
}

function calculateOutcome(type) {
  const variance = 0.5 + Math.random() * 1.0;
  let baseGain = 0, intensityGain = 0, repChange = 0, flopChance = 0.15;

  if (type === "casual") {
    baseGain = 60 + Math.random() * 80;
    intensityGain = 2 + Math.random() * 4;
    repChange = 1;
    flopChance = 0.12;
  } else if (type === "trend") {
    baseGain = 200 + Math.random() * 250;
    intensityGain = 6 + Math.random() * 8;
    repChange = Math.random() > 0.6 ? -1 : 1;
    flopChance = 0.22;
  } else if (type === "sponsored") {
    baseGain = 500 + Math.random() * 400;
    intensityGain = 10 + Math.random() * 8;
    repChange = -4 - Math.random() * 5;
    flopChance = 0.28;
  } else if (type === "controversial") {
    baseGain = 1200 + Math.random() * 1000;
    intensityGain = 15 + Math.random() * 12;
    repChange = -7 - Math.random() * 10;
    flopChance = 0.38;
  }

  const repMod = 0.6 + (state.reputation / 160);
  let followersDelta = Math.floor(baseGain * variance * repMod * (1 + state.intensity / 250));
  let likes = Math.floor(Math.abs(followersDelta) * (0.4 + Math.random() * 0.5));

  let outcome = "normal";
  if (Math.random() < flopChance) {
    followersDelta = -Math.floor(Math.abs(followersDelta) * (0.3 + Math.random() * 0.5));
    likes = Math.floor(Math.abs(likes) * 0.3);
    outcome = "flop";
  } else if (Math.random() < 0.08) {
    followersDelta = Math.floor(followersDelta * 2.5);
    likes = Math.floor(likes * 2.2);
    outcome = "viral";
  }

  return { followersDelta, likes, intensityGain, repChange, outcome };
}

function makePost() {
  const type = document.getElementById("post-type").value;
  let caption = document.getElementById("caption").value.trim();
  if (!caption) caption = getDefaultCaption(type);

  const emojis = EMOJIS[type];
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  const result = calculateOutcome(type);

  state.followers = Math.max(0, state.followers + result.followersDelta);
  state.intensity = Math.min(100, state.intensity + result.intensityGain);
  state.reputation = Math.max(0, Math.min(100, state.reputation + result.repChange));
  state.week++;

  state.posts.unshift({
    caption,
    type,
    emoji,
    likes: result.likes,
    followersDelta: result.followersDelta,
    outcome: result.outcome,
    week: state.week - 1
  });
  if (state.posts.length > 25) state.posts.pop();

  document.getElementById("caption").value = "";
  updateUI();
}
