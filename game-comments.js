(function () {
  const firebaseApi = window.uptrendFirebase;
  const panel = document.getElementById("gameCommentsPanel");
  if (!panel || !firebaseApi) return;

  const titleEl = document.getElementById("commentsGameTitle");
  const metaEl = document.getElementById("commentsGameMeta");
  const listEl = document.getElementById("commentsList");
  const statusEl = document.getElementById("commentsStatus");
  const emptyEl = document.getElementById("commentsEmpty");
  const textareaEl = document.getElementById("commentMessage");
  const postButton = document.getElementById("postCommentButton");
  const promptEl = document.getElementById("commentsLoginPrompt");

  let activeGame = null;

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

  const initialsFor = (comment) =>
    window.uptrendAvatar && window.uptrendAvatar.initialsFor
      ? window.uptrendAvatar.initialsFor(comment)
      : String(comment.nickname || comment.email || "U").trim().slice(0, 1).toUpperCase() || "U";

  const defaultAvatarUrl = (comment) =>
    window.uptrendAvatar && window.uptrendAvatar.defaultAvatarUrl
      ? window.uptrendAvatar.defaultAvatarUrl(comment)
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

  const avatarMarkup = (comment) => {
    if (comment.photoURL) {
      return `<span class="comment-avatar" style="${escapeHtml(avatarStyle(comment))}" aria-hidden="true"><img src="${escapeHtml(comment.photoURL)}" alt="" style="${escapeHtml(imageStyle(comment))}" onerror="this.remove(); this.parentElement.textContent='${escapeHtml(initialsFor(comment))}';"></span>`;
    }
    const avatarUrl = defaultAvatarUrl(comment);
    return avatarUrl
      ? `<span class="comment-avatar default-avatar" style="${escapeHtml(avatarStyle(comment))}" aria-hidden="true"><img src="${escapeHtml(avatarUrl)}" alt="" onerror="this.remove(); this.parentElement.textContent='${escapeHtml(initialsFor(comment))}';"></span>`
      : `<span class="comment-avatar" aria-hidden="true">${escapeHtml(initialsFor(comment))}</span>`;
  };

  const setStatus = (message, tone) => {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.className = `support-text mt-4 account-status${tone ? ` ${tone}` : ""}`;
  };

  const syncComposer = () => {
    const signedIn = firebaseApi.ready() && firebaseApi.isSignedIn();
    if (textareaEl) textareaEl.disabled = !signedIn || !activeGame;
    if (postButton) postButton.disabled = !signedIn || !activeGame;
    if (promptEl) {
      promptEl.textContent = signedIn
        ? "You are signed in, so you can leave a comment on this game."
        : "Log in to leave a comment. Everyone can still read the thread.";
    }
  };

  const renderComments = (comments) => {
    if (!listEl || !emptyEl) return;
    if (!comments.length) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    listEl.innerHTML = comments.map((comment) => `
      <article class="comment-card">
        <div class="comment-header">
          <div class="comment-author">
            ${avatarMarkup(comment)}
            <strong>${escapeHtml(comment.nickname || "UPTREND user")}</strong>
          </div>
          <span>${escapeHtml(timeLabel(comment.createdAt))}</span>
        </div>
        <p>${escapeHtml(comment.message)}</p>
      </article>
    `).join("");
  };

  const loadComments = async () => {
    if (!activeGame) return;
    setStatus("Loading comments...");
    const comments = await firebaseApi.loadGameComments(activeGame.id);
    renderComments(comments);
    setStatus(comments.length ? "Comments updated." : "No comments yet. Be the first one in.", comments.length ? "" : "");
  };

  const openForGame = async (game) => {
    activeGame = {
      id: game.id || (window.watchlistStore ? window.watchlistStore.buildId(game) : game.title),
      title: game.title,
      source: game.source || "?",
      sourceUrl: game.sourceUrl || "#"
    };
    titleEl.textContent = activeGame.title;
    metaEl.textContent = `${activeGame.source} comments`;
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
    syncComposer();
    await loadComments();
  };

  const readGameFromButton = (button) => ({
    id: button.dataset.gameId || button.dataset.watchId || "",
    title: button.dataset.gameTitle || "",
    source: button.dataset.gameSource || "",
    sourceUrl: button.dataset.gameSourceUrl || "#"
  });

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-open-comments]");
    if (!button) return;
    await openForGame(readGameFromButton(button));
  });

  if (postButton) {
    postButton.addEventListener("click", async () => {
      if (!activeGame) return;
      setStatus("Posting comment...");
      try {
        const comments = await firebaseApi.addGameComment(activeGame.id, activeGame, textareaEl.value);
        textareaEl.value = "";
        renderComments(comments);
        setStatus("Comment posted.", "success");
      } catch (error) {
        setStatus(error.message || "We couldn't post that comment.", "error");
      }
    });
  }

  window.addEventListener("uptrend-auth-changed", syncComposer);
  window.addEventListener("uptrend-comments-changed", (event) => {
    if (!activeGame || !event.detail || event.detail.gameId !== activeGame.id) return;
    renderComments(event.detail.comments || []);
  });

  syncComposer();
})();
