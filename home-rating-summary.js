(function () {
  const firebaseApi = window.uptrendFirebase;
  const valueEl = document.getElementById("homeRatingValue");
  const countEl = document.getElementById("homeRatingCount");
  const commentsEl = document.getElementById("homeTopComments");
  const sampleRatings = Array.isArray(window.UPTREND_SAMPLE_RATINGS) ? window.UPTREND_SAMPLE_RATINGS : [];
  if (!valueEl || !firebaseApi) return;

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const timeLabel = (iso) => {
    if (!iso) return "Just now";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "Just now";
    return date.toLocaleDateString();
  };

  const starIcons = (stars) =>
    Array.from({ length: 5 }, (_, index) => `<i class="${index < Number(stars) ? "fa-solid" : "fa-regular"} fa-star"></i>`).join("");

  const initialsFor = (rating) =>
    window.uptrendAvatar && window.uptrendAvatar.initialsFor
      ? window.uptrendAvatar.initialsFor(rating)
      : String(rating.nickname || rating.email || "U").trim().slice(0, 1).toUpperCase() || "U";

  const defaultAvatarUrl = (rating) =>
    window.uptrendAvatar && window.uptrendAvatar.defaultAvatarUrl
      ? window.uptrendAvatar.defaultAvatarUrl(rating)
      : "";

  const avatarStyle = (profile) => {
    const size = Math.max(28, Math.min(56, Number(profile.photoSize || 32)));
    return `width:${size}px;height:${size}px;flex-basis:${size}px;`;
  };

  const imageStyle = (profile) => {
    const fit = profile.photoFit === "contain" ? "contain" : "cover";
    const positions = ["center", "top", "bottom", "left", "right"];
    const position = positions.includes(profile.photoPosition) ? profile.photoPosition : "center";
    const zoom = Math.max(100, Math.min(180, Number(profile.photoZoom || 100))) / 100;
    return `object-fit:${fit};object-position:${position};transform:scale(${zoom});`;
  };

  const avatarMarkup = (rating) => {
    if (rating.photoURL) {
      return `<span class="comment-avatar" style="${escapeHtml(avatarStyle(rating))}" aria-hidden="true"><img src="${escapeHtml(rating.photoURL)}" alt="" style="${escapeHtml(imageStyle(rating))}" onerror="this.remove(); this.parentElement.textContent='${escapeHtml(initialsFor(rating))}';"></span>`;
    }
    const avatarUrl = defaultAvatarUrl(rating);
    return avatarUrl
      ? `<span class="comment-avatar default-avatar" style="${escapeHtml(avatarStyle(rating))}" aria-hidden="true"><img src="${escapeHtml(avatarUrl)}" alt="" onerror="this.remove(); this.parentElement.textContent='${escapeHtml(initialsFor(rating))}';"></span>`
      : `<span class="comment-avatar" aria-hidden="true">${escapeHtml(initialsFor(rating))}</span>`;
  };

  const ratingTime = (rating) => new Date(rating.updatedAt || rating.createdAt || 0).getTime() || 0;

  const combineRatings = (realRatings) =>
    [...realRatings, ...sampleRatings]
      .filter((entry) => Number(entry.stars) >= 1 && Number(entry.stars) <= 5)
      .sort((a, b) => ratingTime(b) - ratingTime(a));

  const summarizeRatings = (ratings) => {
    const count = ratings.length;
    const average = count ? ratings.reduce((sum, entry) => sum + Number(entry.stars), 0) / count : 0;
    return { average, count };
  };

  const renderComments = (ratings) => {
    if (!commentsEl) return;
    const comments = ratings
      .filter((rating) => String(rating.comment || "").trim())
      .slice(0, 5);

    if (!comments.length) {
      commentsEl.innerHTML = `
        <a class="home-comment-empty" href="ratings.html">
          <strong>No comments yet</strong>
          <span>Be the first to rate the website.</span>
        </a>
      `;
      return;
    }

    commentsEl.innerHTML = comments.map((rating) => `
      <a class="home-comment-card" href="ratings.html">
        <div class="comment-header">
          <div class="comment-author">
            ${avatarMarkup(rating)}
            <strong>${escapeHtml(rating.nickname || "UPTREND user")}</strong>
          </div>
          <span>${escapeHtml(timeLabel(rating.updatedAt || rating.createdAt))}</span>
        </div>
        <div class="rating-inline mt-2">
          ${starIcons(rating.stars)}
          <b>${Number(rating.stars).toFixed(1)}</b>
        </div>
        <p>${escapeHtml(rating.comment || "")}</p>
      </a>
    `).join("");
  };

  const sync = async () => {
    if (!firebaseApi.ready()) {
      const summary = summarizeRatings(sampleRatings);
      valueEl.textContent = `${summary.count ? summary.average.toFixed(1) : "0.0"} stars`;
      if (countEl) countEl.textContent = summary.count ? `${summary.count} ratings` : "No ratings yet";
      renderComments(sampleRatings);
      return;
    }
    const realRatings = await firebaseApi.loadSiteRatings(40);
    const ratings = combineRatings(realRatings);
    const summary = summarizeRatings(ratings);
    valueEl.textContent = `${summary.count ? summary.average.toFixed(1) : "0.0"} stars`;
    if (countEl) countEl.textContent = summary.count ? `${summary.count} ratings` : "No ratings yet";
    renderComments(ratings);
  };

  window.addEventListener("uptrend-rating-changed", sync);
  sync();
})();
