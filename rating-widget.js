(function () {
  const firebaseApi = window.uptrendFirebase;
  const root = document.getElementById("siteRatingSection");
  if (!root || !firebaseApi) return;

  const avgEl = document.getElementById("siteRatingAverage");
  const countEl = document.getElementById("siteRatingCount");
  const statusEl = document.getElementById("siteRatingStatus");
  const stars = [...document.querySelectorAll("[data-rating-star]")];

  const setStatus = (message, tone) => {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.className = `support-text mt-4 account-status${tone ? ` ${tone}` : ""}`;
  };

  const paintStars = (filled) => {
    stars.forEach((button) => {
      const value = Number(button.getAttribute("data-rating-star"));
      const active = value <= filled;
      button.classList.toggle("active", active);
      const icon = button.querySelector("i");
      if (icon) icon.className = active ? "fa-solid fa-star" : "fa-regular fa-star";
    });
  };

  const sync = async () => {
    if (!firebaseApi.ready()) {
      if (avgEl) avgEl.textContent = "-";
      if (countEl) countEl.textContent = "Rating unavailable";
      paintStars(0);
      return;
    }

    const summary = await firebaseApi.loadSiteRatingSummary();
    if (avgEl) avgEl.textContent = summary.count ? summary.average.toFixed(1) : "0.0";
    if (countEl) countEl.textContent = summary.count ? `${summary.count} ratings` : "No ratings yet";
    paintStars(summary.currentUserRating || 0);

    if (firebaseApi.isSignedIn()) {
      setStatus(summary.currentUserRating ? `You rated UPTREND ${summary.currentUserRating}/5.` : "Pick 1 to 5 stars to rate UPTREND.", "");
    } else {
      setStatus("Log in to leave a rating. Everyone can still see the current score.", "");
    }
  };

  root.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-rating-star]");
    if (!button) return;
    if (!firebaseApi.isSignedIn()) {
      setStatus("Please log in before rating UPTREND.", "error");
      return;
    }

    const value = Number(button.getAttribute("data-rating-star"));
    paintStars(value);
    setStatus("Saving your rating...");
    try {
      const summary = await firebaseApi.submitSiteRating(value);
      if (avgEl) avgEl.textContent = summary.count ? summary.average.toFixed(1) : "0.0";
      if (countEl) countEl.textContent = summary.count ? `${summary.count} ratings` : "No ratings yet";
      setStatus(`Saved. You rated UPTREND ${value}/5.`, "success");
    } catch (error) {
      setStatus(error.message || "We couldn't save your rating.", "error");
      sync();
    }
  });

  window.addEventListener("uptrend-auth-changed", sync);
  window.addEventListener("uptrend-rating-changed", sync);
  sync();
})();
