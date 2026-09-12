(function () {
  const firebaseApi = window.uptrendFirebase;
  const avgEl = document.getElementById("ratingsAverage");
  const countEl = document.getElementById("ratingsCount");
  const statusEl = document.getElementById("ratingsStatus");
  const listEl = document.getElementById("ratingsList");
  const emptyEl = document.getElementById("ratingsEmpty");
  const safetyFilterEl = document.getElementById("commentSafetyFilter");
  const safetyMetaEl = document.getElementById("commentSafetyMeta");
  const promptEl = document.getElementById("ratingsLoginPrompt");
  const textareaEl = document.getElementById("ratingComment");
  const postButton = document.getElementById("postRatingButton");
  const stars = [...document.querySelectorAll("[data-rating-star]")];
  const sampleRatings = Array.isArray(window.UPTREND_SAMPLE_RATINGS) ? window.UPTREND_SAMPLE_RATINGS : [];

  let selectedStars = 0;
  let allRatings = [];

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
    return date.toLocaleString();
  };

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
    const label = escapeHtml(rating.nickname || "UPTREND user");
    if (rating.photoURL) {
      return `<span class="comment-avatar" style="${escapeHtml(avatarStyle(rating))}" aria-hidden="true"><img src="${escapeHtml(rating.photoURL)}" alt="" style="${escapeHtml(imageStyle(rating))}" onerror="this.remove(); this.parentElement.textContent='${escapeHtml(initialsFor(rating))}';"></span>`;
    }
    const avatarUrl = defaultAvatarUrl(rating);
    return avatarUrl
      ? `<span class="comment-avatar default-avatar" style="${escapeHtml(avatarStyle(rating))}" aria-hidden="true"><img src="${escapeHtml(avatarUrl)}" alt="" onerror="this.remove(); this.parentElement.textContent='${escapeHtml(initialsFor(rating))}';"></span>`
      : `<span class="comment-avatar" aria-hidden="true">${escapeHtml(initialsFor(rating))}</span>`;
  };

  const setStatus = (message, tone) => {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.className = `support-text mt-4 account-status${tone ? ` ${tone}` : ""}`;
  };

  const paintStars = (filled) => {
    selectedStars = filled;
    stars.forEach((button) => {
      const value = Number(button.getAttribute("data-rating-star"));
      const active = value <= filled;
      button.classList.toggle("active", active);
      const icon = button.querySelector("i");
      if (icon) icon.className = active ? "fa-solid fa-star" : "fa-regular fa-star";
    });
  };

  const ratingTime = (rating) => new Date(rating.updatedAt || rating.createdAt || 0).getTime() || 0;

  const unsafeWords = ["trash", "garbage", "hate", "stupid", "dumb", "idiot", "sucks", "worst"];

  const isSafeComment = (rating) => {
    if (rating.safe === false) return false;
    const text = String(rating.comment || "").toLowerCase();
    return !unsafeWords.some((word) => text.includes(word));
  };

  const combinedSummary = (ratings, currentUserRating = 0) => {
    const validRatings = ratings.filter((entry) => Number(entry.stars) >= 1 && Number(entry.stars) <= 5);
    const count = validRatings.length;
    const average = count ? validRatings.reduce((sum, entry) => sum + Number(entry.stars), 0) / count : 0;
    return { average, count, currentUserRating };
  };

  const combineRatings = (realRatings) =>
    [...realRatings, ...sampleRatings]
      .filter((entry) => Number(entry.stars) >= 1 && Number(entry.stars) <= 5)
      .sort((a, b) => ratingTime(b) - ratingTime(a));

  const visibleRatings = () => {
    const mode = safetyFilterEl ? safetyFilterEl.value : "safe";
    return mode === "both" ? allRatings : allRatings.filter(isSafeComment);
  };

  const syncSafetyMeta = (visible) => {
    if (!safetyMetaEl) return;
    const flaggedCount = allRatings.filter((rating) => !isSafeComment(rating)).length;
    const mode = safetyFilterEl ? safetyFilterEl.value : "safe";
    safetyMetaEl.textContent = mode === "both"
      ? `Showing ${visible.length} comments, including ${flaggedCount} flagged.`
      : `Showing ${visible.length} safe comments. ${flaggedCount} flagged hidden.`;
  };

  const renderList = () => {
    if (!listEl || !emptyEl) return;
    const ratings = visibleRatings();
    const currentUser = firebaseApi && firebaseApi.getUser ? firebaseApi.getUser() : null;
    const isAdmin = firebaseApi && firebaseApi.isAdmin && firebaseApi.isAdmin();
    syncSafetyMeta(ratings);
    if (!ratings.length) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    listEl.innerHTML = ratings.map((rating) => `
      <article class="comment-card${isSafeComment(rating) ? "" : " flagged-comment"}">
        <div class="comment-header">
          <div class="comment-author">
            ${avatarMarkup(rating)}
            <strong>${escapeHtml(rating.nickname || "UPTREND user")}</strong>
          </div>
          <span>${escapeHtml(timeLabel(rating.updatedAt || rating.createdAt))}</span>
        </div>
        <div class="rating-inline mt-3">
          ${Array.from({ length: 5 }, (_, index) => `<i class="${index < Number(rating.stars) ? "fa-solid" : "fa-regular"} fa-star"></i>`).join("")}
          <b>${Number(rating.stars).toFixed(1)}</b>
          ${isSafeComment(rating) ? '<span class="pill pill-green">Safe</span>' : '<span class="pill pill-rose">Flagged</span>'}
        </div>
        <p>${escapeHtml(rating.comment || "")}</p>
        ${!rating.sample && (isAdmin || (currentUser && rating.id === currentUser.uid)) ? `
          <div class="result-actions mt-4">
            <button class="result-link rating-delete-button" type="button" data-delete-rating-id="${escapeHtml(rating.id)}">
              <i class="fa-solid fa-trash"></i> Delete comment
            </button>
          </div>
        ` : ""}
      </article>
    `).join("");
  };

  const load = async () => {
    let realRatings = [];
    let currentUserRating = 0;

    if (firebaseApi && firebaseApi.ready()) {
      const [summary, ratings] = await Promise.all([
        firebaseApi.loadSiteRatingSummary(),
        firebaseApi.loadSiteRatings()
      ]);
      realRatings = ratings;
      currentUserRating = summary.currentUserRating || 0;
    }

    allRatings = combineRatings(realRatings);
    const summary = combinedSummary(allRatings, currentUserRating);
    if (avgEl) avgEl.textContent = summary.count ? `${summary.average.toFixed(1)} stars` : "0.0 stars";
    if (countEl) countEl.textContent = summary.count ? `${summary.count} ratings` : "No ratings yet";
    renderList();
    paintStars(summary.currentUserRating || 0);
    if (promptEl) {
      promptEl.textContent = firebaseApi && firebaseApi.isSignedIn()
        ? "You're signed in, so you can leave a star rating and a comment."
        : "Log in to leave a rating and comment. Everyone can still read what people wrote.";
    }
    if (textareaEl) textareaEl.disabled = !(firebaseApi && firebaseApi.isSignedIn());
    if (postButton) postButton.disabled = !(firebaseApi && firebaseApi.isSignedIn());
    setStatus(firebaseApi && firebaseApi.isSignedIn() ? "Pick a star rating and add your comment." : "Viewing is open to everyone.", "");
  };

  stars.forEach((button) => {
    button.addEventListener("click", () => {
      if (!firebaseApi || !firebaseApi.isSignedIn()) {
        setStatus("Please log in before rating UPTREND.", "error");
        return;
      }
      paintStars(Number(button.getAttribute("data-rating-star")));
    });
  });

  if (postButton) {
    postButton.addEventListener("click", async () => {
      if (!firebaseApi || !firebaseApi.isSignedIn()) {
        setStatus("Please log in before rating UPTREND.", "error");
        return;
      }
      setStatus("Saving your rating...");
      try {
        await firebaseApi.submitSiteRating(selectedStars, textareaEl.value);
        if (textareaEl) textareaEl.value = "";
        setStatus("Rating and comment saved.", "success");
        await load();
      } catch (error) {
        setStatus(error.message || "We couldn't save your rating.", "error");
      }
    });
  }

  if (safetyFilterEl) safetyFilterEl.addEventListener("input", renderList);

  if (listEl) {
    listEl.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-delete-rating-id]");
      if (!button) return;
      if (!firebaseApi || !firebaseApi.deleteSiteRating) return;
      if (!window.confirm("Delete this rating comment?")) return;
      setStatus("Deleting rating comment...");
      try {
        await firebaseApi.deleteSiteRating(button.dataset.deleteRatingId);
        setStatus("Rating comment deleted.", "success");
        await load();
      } catch (error) {
        setStatus(error.message || "We couldn't delete that rating comment.", "error");
      }
    });
  }

  window.addEventListener("uptrend-auth-changed", load);
  window.addEventListener("uptrend-rating-changed", load);
  load();
})();
