(function () {
  const firebaseApi = window.uptrendFirebase;
  const pfp = document.getElementById("teamProfilePfp");
  if (!pfp || !firebaseApi) return;

  const positions = {
    center: "center",
    top: "center top",
    bottom: "center bottom",
    left: "left center",
    right: "right center"
  };

  const applyFallback = () => {
    pfp.style.backgroundImage = "";
    pfp.style.backgroundPosition = "";
    pfp.style.backgroundSize = "";
  };

  const applyUserProfile = () => {
    const profile = firebaseApi.getUserProfile ? firebaseApi.getUserProfile() : null;
    if (!profile || !profile.photoURL) {
      applyFallback();
      return;
    }

    const zoom = Math.max(100, Math.min(180, Number(profile.photoZoom || 100)));
    const fit = profile.photoFit === "contain" ? "contain" : "cover";
    const position = positions[profile.photoPosition] || "center";
    pfp.style.backgroundImage = `url("${String(profile.photoURL).replace(/"/g, "%22")}")`;
    pfp.style.backgroundPosition = position;
    pfp.style.backgroundSize = fit === "contain" ? `${zoom}% auto` : `${zoom}%`;
  };

  window.addEventListener("uptrend-auth-changed", applyUserProfile);
  window.addEventListener("uptrend-profile-changed", applyUserProfile);
  applyUserProfile();
})();
