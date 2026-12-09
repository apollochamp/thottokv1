// UI rendering and updates
function updateHeader() {
  document.getElementById("week").textContent = state.week;
  document.getElementById("followers").textContent = formatNum(state.followers);
  document.getElementById("reputation").textContent = Math.floor(state.reputation);
  document.getElementById("intensity-bar").style.width = Math.min(100, state.intensity) + "%";

  if (state.followers >= 1000000) {
    document.getElementById("final-week").textContent = state.week;
    document.getElementById("win").style.display = "flex";
  }
}

function renderFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = state.posts.map(p => {
    const deltaClass = p.followersDelta >= 0 ? "good" : "bad";
    const deltaText = (p.followersDelta >= 0 ? "+" : "") + formatNum(p.followersDelta);
    const badge = p.outcome === "viral" ? " \ud83d\udd25 Viral" : p.outcome === "flop" ? " \ud83d\udcc9 Flop" : "";
    return `
      <div class="post">
        <div class="avatar"></div>
        <div class="post-content">
          <div class="post-header">
            <span class="username">Your Influencer</span>
            <span class="handle">@thottokstar</span>
            <span class="time">\u00b7 Week ${p.week}</span>
          </div>
          <div class="caption">${p.caption}${badge}</div>
          <div class="media ${p.type}">${p.emoji}</div>
          <div class="actions">
            <div class="action likes">\u2665 ${formatNum(p.likes)}</div>
            <div class="action ${deltaClass}">${deltaText} followers</div>
            <div class="action">\u2197</div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function updateUI() {
  updateHeader();
  renderFeed();
}

// Initial render
updateUI();
