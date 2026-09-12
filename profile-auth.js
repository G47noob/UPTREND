(function () {
  const firebaseApi = window.uptrendFirebase;
  if (!firebaseApi || !firebaseApi.auth) return;

  const form = document.getElementById("accountForm");
  const nicknameEl = document.getElementById("accountNickname");
  const emailEl = document.getElementById("accountEmail");
  const passwordEl = document.getElementById("accountPassword");
  const statusEl = document.getElementById("accountStatus");
  const authBadge = document.getElementById("authBadge");
  const authSummary = document.getElementById("authSummary");
  const watchlistSummary = document.getElementById("authWatchlistSummary");
  const logoutButton = document.getElementById("logoutButton");
  const seedButton = document.getElementById("seedButton");
  const signupButton = document.querySelector('[data-account-action="signup"]');
  const loginButton = document.querySelector('[data-account-action="login"]');
  const profileSettings = document.getElementById("profileSettings");
  const userProfilePrompt = document.getElementById("userProfilePrompt");
  const profilePhotoFile = document.getElementById("profilePhotoFile");
  const profilePhotoFileName = document.getElementById("profilePhotoFileName");
  const profilePhotoSize = document.getElementById("profilePhotoSize");
  const profilePhotoSizeValue = document.getElementById("profilePhotoSizeValue");
  const profilePhotoZoom = document.getElementById("profilePhotoZoom");
  const profilePhotoZoomValue = document.getElementById("profilePhotoZoomValue");
  const profilePhotoFit = document.getElementById("profilePhotoFit");
  const profilePhotoPosition = document.getElementById("profilePhotoPosition");
  const profileNickname = document.getElementById("profileNickname");
  const profileBackground = document.getElementById("profileBackground");
  const userProfileCard = document.getElementById("userProfileCard");
  const profilePreviewName = document.getElementById("profilePreviewName");
  const profilePreviewEmail = document.getElementById("profilePreviewEmail");
  const profileAvatarPreview = document.getElementById("profileAvatarPreview");
  const saveProfileButton = document.getElementById("saveProfileButton");
  let pendingPhotoData = "";
  const allowedBackgrounds = ["midnight", "neon", "arcade", "forest", "sunset"];

  const normalizePhotoSettings = (settings = {}) => {
    const size = Math.max(28, Math.min(56, Number(settings.photoSize || 32)));
    const zoom = Math.max(100, Math.min(180, Number(settings.photoZoom || 100)));
    const fit = settings.photoFit === "contain" ? "contain" : "cover";
    const allowedPositions = ["center", "top", "bottom", "left", "right"];
    const position = allowedPositions.includes(settings.photoPosition) ? settings.photoPosition : "center";
    return { photoSize: size, photoZoom: zoom, photoFit: fit, photoPosition: position };
  };

  const currentPhotoSettings = () => normalizePhotoSettings({
    photoSize: profilePhotoSize ? profilePhotoSize.value : 32,
    photoZoom: profilePhotoZoom ? profilePhotoZoom.value : 100,
    photoFit: profilePhotoFit ? profilePhotoFit.value : "cover",
    photoPosition: profilePhotoPosition ? profilePhotoPosition.value : "center"
  });

  const normalizeUserBackground = (value) => allowedBackgrounds.includes(value) ? value : "midnight";

  const currentUserBackground = () => normalizeUserBackground(profileBackground ? profileBackground.value : "midnight");

  const paintUserCard = (profile = {}) => {
    const background = normalizeUserBackground(profile.userBackground);
    if (userProfileCard) {
      userProfileCard.className = `user-profile-card user-bg-${background}`;
    }
    if (profilePreviewName) {
      profilePreviewName.textContent = profile.nickname || profile.displayName || "UPTREND user";
    }
    if (profilePreviewEmail) {
      profilePreviewEmail.textContent = profile.email || "Customize your public look.";
    }
  };

  const syncPhotoControls = (profile = {}) => {
    const settings = normalizePhotoSettings(profile);
    if (profilePhotoSize) profilePhotoSize.value = settings.photoSize;
    if (profilePhotoSizeValue) profilePhotoSizeValue.textContent = `${settings.photoSize}px`;
    if (profilePhotoZoom) profilePhotoZoom.value = settings.photoZoom;
    if (profilePhotoZoomValue) profilePhotoZoomValue.textContent = `${settings.photoZoom}%`;
    if (profilePhotoFit) profilePhotoFit.value = settings.photoFit;
    if (profilePhotoPosition) profilePhotoPosition.value = settings.photoPosition;
    if (profileBackground) profileBackground.value = normalizeUserBackground(profile.userBackground);
    return settings;
  };

  const setStatus = (message, tone) => {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.className = `support-text mt-4 account-status${tone ? ` ${tone}` : ""}`;
  };

  const syncAuthView = () => {
    const user = firebaseApi.getUser();
    const profile = firebaseApi.getUserProfile ? firebaseApi.getUserProfile() : null;
    if (authBadge) {
      authBadge.textContent = user ? "Signed in" : "Guest mode";
      authBadge.className = `pill ${user ? "pill-green" : "pill-blue"}`;
    }
    if (authSummary) {
      authSummary.textContent = user
        ? `${user.email || "Signed in"} is connected to Firebase for watchlists and trend data.`
        : "Create an account or log in to sync watchlists and game signals.";
    }
    if (logoutButton) {
      logoutButton.hidden = !user;
    }
    if (watchlistSummary) {
      const localCount = window.watchlistStore ? window.watchlistStore.getAll().length : 0;
      watchlistSummary.textContent = user
        ? `${localCount} saved games linked to this account`
        : `${localCount} saved games currently stored in browser cookies`;
    }
    if (profileSettings) {
      profileSettings.hidden = !user || document.body.dataset.authMode !== "user";
    }
    if (userProfilePrompt) {
      userProfilePrompt.hidden = document.body.dataset.authMode !== "user" || Boolean(user);
    }
    if (profileNickname) {
      profileNickname.value = profile ? (profile.nickname || "") : "";
    }
    const settings = syncPhotoControls(profile || {});
    const cardProfile = { ...(profile || user || {}), ...settings, userBackground: profileBackground ? profileBackground.value : "midnight" };
    paintUserCard(cardProfile);
    paintAvatar(cardProfile);
  };

  const initialsFor = (profile) => {
    if (window.uptrendAvatar && window.uptrendAvatar.initialsFor) {
      return window.uptrendAvatar.initialsFor(profile);
    }
    const label = profile.nickname || profile.displayName || profile.email || "U";
    return String(label).trim().slice(0, 1).toUpperCase() || "U";
  };

  const defaultAvatarUrl = (profile) =>
    window.uptrendAvatar && window.uptrendAvatar.defaultAvatarUrl
      ? window.uptrendAvatar.defaultAvatarUrl(profile)
      : "";

  const paintDefaultAvatar = (profile) => {
    const avatarUrl = defaultAvatarUrl(profile || {});
    const settings = normalizePhotoSettings(profile || {});
    const previewSize = Math.max(68, Math.min(96, Math.round(settings.photoSize * 1.7)));
    profileAvatarPreview.textContent = avatarUrl ? "" : initialsFor(profile || {});
    profileAvatarPreview.style.backgroundImage = avatarUrl ? `url("${avatarUrl}")` : "";
    profileAvatarPreview.style.backgroundSize = "cover";
    profileAvatarPreview.style.backgroundPosition = "center";
    profileAvatarPreview.style.width = `${previewSize}px`;
    profileAvatarPreview.style.height = `${previewSize}px`;
    profileAvatarPreview.style.flexBasis = `${previewSize}px`;
  };

  const paintAvatar = (profile) => {
    if (!profileAvatarPreview) return;
    const photoURL = profile && profile.photoURL ? profile.photoURL : "";
    const settings = normalizePhotoSettings(profile || {});
    const previewSize = Math.max(68, Math.min(96, Math.round(settings.photoSize * 1.7)));
    profileAvatarPreview.innerHTML = "";
    paintDefaultAvatar(profile || {});
    if (photoURL) {
      const image = new Image();
      image.onload = () => {
        profileAvatarPreview.textContent = "";
        profileAvatarPreview.style.backgroundImage = `url("${photoURL.replace(/"/g, "%22")}")`;
        profileAvatarPreview.style.backgroundSize = settings.photoFit === "contain" ? `${settings.photoZoom}% auto` : `${settings.photoZoom}%`;
        profileAvatarPreview.style.backgroundPosition = settings.photoPosition;
        profileAvatarPreview.style.width = `${previewSize}px`;
        profileAvatarPreview.style.height = `${previewSize}px`;
        profileAvatarPreview.style.flexBasis = `${previewSize}px`;
      };
      image.onerror = () => {
        paintDefaultAvatar(profile || {});
      };
      image.src = photoURL;
    }
  };

  const readProfileImage = (file) => new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }
    if (!file.type || !file.type.startsWith("image/")) {
      reject(new Error("Choose an image file for your profile picture."));
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      reject(new Error("That image is too large. Try one under 6 MB."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("We couldn't read that image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("We couldn't load that image preview."));
      image.onload = () => {
        const maxSize = 320;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  const createAccount = async () => {
    if (!emailEl || !passwordEl) return;
    const nickname = nicknameEl.value.trim() || "UPTREND user";
    const email = emailEl.value.trim();
    const password = passwordEl.value;

    if (!email || !password) {
      setStatus("Email and password are both needed before we create the account.", "error");
      return;
    }

    setStatus("Creating your account...");
    try {
      const result = await firebaseApi.auth.createUserWithEmailAndPassword(email, password);
      if (result.user) {
        await result.user.updateProfile({ displayName: nickname });
        try {
          await result.user.getIdToken(true);
          await firebaseApi.ensureUserProfile(result.user, { nickname });
          if (window.watchlistStore) {
            await firebaseApi.syncLocalWatchlistToRemote(window.watchlistStore.getLocalOnly());
          }
          setStatus("Account created and connected to Firebase.", "success");
        } catch (syncError) {
          setStatus("Account created, but Firestore blocked profile sync. Publish the updated firestore.rules file in Firebase Console.", "error");
        }
      }
    } catch (error) {
      setStatus(error.message || "We hit a snag while creating the account.", "error");
    }
  };

  const login = async () => {
    if (!emailEl || !passwordEl) return;
    const email = emailEl.value.trim();
    const password = passwordEl.value;

    if (!email || !password) {
      setStatus("Email and password are both needed to log in.", "error");
      return;
    }

    setStatus("Signing you in...");
    try {
      const result = await firebaseApi.auth.signInWithEmailAndPassword(email, password);
      if (result.user) {
        await result.user.getIdToken(true);
        try {
          if (window.watchlistStore) {
            await firebaseApi.syncLocalWatchlistToRemote(window.watchlistStore.getLocalOnly());
          }
          setStatus("Signed in. Your watchlist and trend data can now sync.", "success");
        } catch (syncError) {
          setStatus("Signed in, but Firestore blocked data sync. Publish the updated firestore.rules file in Firebase Console.", "error");
        }
      }
    } catch (error) {
      setStatus(error.message || "We couldn't sign you in.", "error");
    }
  };

  const logout = async () => {
    setStatus("Signing out...");
    try {
      await firebaseApi.auth.signOut();
      setStatus("Signed out. Cookie watchlist still stays on this browser.", "success");
    } catch (error) {
      setStatus(error.message || "We couldn't sign you out.", "error");
    }
  };

  const saveProfile = async () => {
    if (!firebaseApi.updateUserProfile) return;
    setStatus("Saving your profile...");
    try {
      const profile = await firebaseApi.updateUserProfile({
        nickname: profileNickname ? profileNickname.value : "",
        photoURL: pendingPhotoData || (firebaseApi.getUserProfile ? (firebaseApi.getUserProfile()?.photoURL || "") : ""),
        ...currentPhotoSettings(),
        userBackground: currentUserBackground()
      });
      pendingPhotoData = "";
      if (profilePhotoFile) profilePhotoFile.value = "";
      if (profilePhotoFileName) profilePhotoFileName.textContent = "No file selected";
      paintAvatar(profile);
      setStatus("Profile picture and display name saved.", "success");
      syncAuthView();
    } catch (error) {
      setStatus(error.message || "We couldn't save your profile.", "error");
    }
  };

  const seedFirebase = async () => {
    setStatus("Seeding Firebase game and trend data...");
    try {
      const result = await firebaseApi.seedTrendData();
      setStatus(`Firebase seeded with ${result.seeded} trend records.`, "success");
      window.dispatchEvent(new CustomEvent("uptrend-seed-complete", { detail: result }));
    } catch (error) {
      setStatus(error.message || "Seeding Firebase didn't finish cleanly.", "error");
    }
  };

  if (form) {
    form.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-account-action]");
      if (!button) return;
      const action = button.getAttribute("data-account-action");
      if (action === "signup") await createAccount();
      if (action === "login") await login();
    });
  } else {
    if (signupButton) signupButton.addEventListener("click", createAccount);
    if (loginButton) loginButton.addEventListener("click", login);
  }

  if (logoutButton) logoutButton.addEventListener("click", logout);
  if (saveProfileButton) saveProfileButton.addEventListener("click", saveProfile);
  if (profilePhotoFile) {
    profilePhotoFile.addEventListener("change", async () => {
      const file = profilePhotoFile.files && profilePhotoFile.files[0];
      if (!file) return;
      if (profilePhotoFileName) profilePhotoFileName.textContent = file.name;
      setStatus("Preparing profile picture...");
      try {
        pendingPhotoData = await readProfileImage(file);
        paintAvatar({
          nickname: profileNickname ? profileNickname.value : "",
          email: firebaseApi.getUser() ? firebaseApi.getUser().email : "",
          photoURL: pendingPhotoData,
          ...currentPhotoSettings(),
          userBackground: currentUserBackground()
        });
        setStatus("Profile picture ready. Save your profile to keep it.", "success");
      } catch (error) {
        pendingPhotoData = "";
        profilePhotoFile.value = "";
        if (profilePhotoFileName) profilePhotoFileName.textContent = "No file selected";
        setStatus(error.message || "We couldn't use that profile picture.", "error");
      }
    });
  }
  [profilePhotoSize, profilePhotoZoom, profilePhotoFit, profilePhotoPosition, profileBackground, profileNickname].forEach((control) => {
    if (!control) return;
    control.addEventListener("input", () => {
      const profile = firebaseApi.getUserProfile ? (firebaseApi.getUserProfile() || {}) : {};
      const settings = currentPhotoSettings();
      if (profilePhotoSizeValue) profilePhotoSizeValue.textContent = `${settings.photoSize}px`;
      if (profilePhotoZoomValue) profilePhotoZoomValue.textContent = `${settings.photoZoom}%`;
      const previewProfile = {
        ...profile,
        photoURL: pendingPhotoData || profile.photoURL || "",
        nickname: profileNickname ? profileNickname.value : profile.nickname,
        email: firebaseApi.getUser() ? firebaseApi.getUser().email : profile.email,
        ...settings,
        userBackground: currentUserBackground()
      };
      paintUserCard(previewProfile);
      paintAvatar(previewProfile);
    });
  });
  if (seedButton) seedButton.addEventListener("click", seedFirebase);

  window.addEventListener("uptrend-auth-changed", syncAuthView);
  window.addEventListener("uptrend-profile-changed", syncAuthView);
  window.addEventListener("uptrend-auth-mode-changed", syncAuthView);
  window.addEventListener("watchlist:changed", syncAuthView);
  syncAuthView();
})();
