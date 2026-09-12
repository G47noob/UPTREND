(function () {
  const config = window.UPTREND_FIREBASE_CONFIG;
  const meta = window.UPTREND_FIREBASE_META || {};
  const seed = window.UPTREND_FIREBASE_SEED || { games: [] };

  const state = {
    ready: false,
    authReady: false,
    user: null,
    userProfile: null,
    authError: "",
    dbError: "",
    remoteWatchlist: [],
    remoteWatchlistLoaded: false
  };

  const ADMIN_EMAIL = "wuutt123@gmail.com";
  const ADMIN_EMAIL_NORMALIZED = ADMIN_EMAIL.toLowerCase();
  const RATING_COOLDOWN_MS = 10 * 60 * 1000;
  const BIG_RATING_CHANGE_COOLDOWN_MS = 6 * 60 * 60 * 1000;
  const LOCAL_RATING_GUARD_KEY = "uptrend_rating_guard_v1";
  const INACTIVE_NOTICE_MS = 365 * 24 * 60 * 60 * 1000;
  const DEACTIVATE_AFTER_NOTICE_MS = 30 * 24 * 60 * 60 * 1000;
  const clone = (value) => JSON.parse(JSON.stringify(value));

  const normalizeTrendDoc = (game) => ({
    id: game.id,
    title: game.title,
    genre: game.genre || "?",
    trajectory: game.trajectory || "stable",
    breakoutLabel: game.breakoutLabel || "",
    sourceUrl: game.sourceUrl || "#",
    imageUrl: game.imageUrl || "",
    sourceMix: Array.isArray(game.sourceMix) ? game.sourceMix : [],
    weeklyChangePct: Number(game.weeklyChangePct || 0),
    monthlyChangePct: Number(game.monthlyChangePct || 0),
    confidence: game.confidence || "Medium",
    rank: Number(game.rank || 0),
    updatedAt: new Date().toISOString()
  });

  const api = {
    state,
    ready: () => state.ready,
    authReady: () => state.authReady,
    getUser: () => state.user,
    getUserProfile: () => state.userProfile ? clone(state.userProfile) : null,
    isSignedIn: () => Boolean(state.user),
    isAdmin: () => Boolean(state.user && String(state.user.email || "").toLowerCase() === ADMIN_EMAIL_NORMALIZED),
    getAuthError: () => state.authError,
    getDbError: () => state.dbError,
    getSeedGames: () => clone(seed.games || []),
    getRemoteWatchlist: () => clone(state.remoteWatchlist || []),
    isRemoteWatchlistLoaded: () => state.remoteWatchlistLoaded
  };

  const emit = (name, detail) => {
    window.dispatchEvent(new CustomEvent(name, { detail }));
  };

  if (!config || typeof firebase === "undefined") {
    state.authError = "Firebase scripts are unavailable.";
    window.uptrendFirebase = api;
    return;
  }

  try {
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(config);
    const auth = firebase.auth();
    const db = firebase.firestore();

    state.ready = true;
    api.app = app;
    api.auth = auth;
    api.db = db;

    const normalizePhotoSettings = (data = {}) => {
      const size = Math.max(28, Math.min(56, Number(data.photoSize || 32)));
      const zoom = Math.max(100, Math.min(180, Number(data.photoZoom || 100)));
      const fit = data.photoFit === "contain" ? "contain" : "cover";
      const allowedPositions = ["center", "top", "bottom", "left", "right"];
      const position = allowedPositions.includes(data.photoPosition) ? data.photoPosition : "center";
      return { photoSize: size, photoZoom: zoom, photoFit: fit, photoPosition: position };
    };

    const normalizeUserBackground = (value) => {
      const allowed = ["midnight", "neon", "arcade", "forest", "sunset"];
      return allowed.includes(value) ? value : "midnight";
    };

    const normalizePlatformConnections = (value = {}) => {
      const allowed = ["steam", "epic", "xbox", "playstation", "nintendo"];
      return Object.fromEntries(allowed.map((id) => {
        const item = value && value[id] ? value[id] : {};
        return [id, {
          connected: item.connected === true,
          handle: String(item.handle || "").trim().slice(0, 120)
        }];
      }));
    };

    const normalizeOwnedGames = (value = []) => {
      const seen = new Set();
      return (Array.isArray(value) ? value : [])
        .map((item) => String(item || "").trim())
        .filter(Boolean)
        .filter((item) => {
          const key = item.toLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, 1000);
    };

    const normalizeProfileDoc = (uid, data) => ({
      uid,
      email: data.email || "",
      nickname: data.nickname || data.displayName || "UPTREND user",
      photoURL: data.photoURL || "",
      ...normalizePhotoSettings(data),
      userBackground: normalizeUserBackground(data.userBackground),
      banned: data.banned === true,
      bannedReason: data.bannedReason || "",
      deactivationStatus: data.deactivationStatus || "active",
      deactivationNoticeSentAt: data.deactivationNoticeSentAt || null,
      deactivatedAt: data.deactivatedAt || null
    });

    const adminShield = () => {
      const userEmail = String(state.user && state.user.email || "").toLowerCase();
      return Boolean(state.user && userEmail === ADMIN_EMAIL_NORMALIZED);
    };

    const requireAdmin = () => {
      if (!adminShield()) {
        throw new Error("Admin shield blocked this action. Admin access is limited to wuutt123@gmail.com.");
      }
    };

    const ensureNotBanned = () => {
      if (state.userProfile && state.userProfile.banned) {
        throw new Error("This account is banned from posting on UPTREND.");
      }
    };

    const normalizeReviewText = (value) =>
      String(value || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const localRatingGuard = () => {
      try {
        return JSON.parse(localStorage.getItem(LOCAL_RATING_GUARD_KEY) || "{}");
      } catch (error) {
        return {};
      }
    };

    const saveLocalRatingGuard = () => {
      localStorage.setItem(LOCAL_RATING_GUARD_KEY, JSON.stringify({ lastSubmitAt: Date.now() }));
    };

    const runReviewBombShield = async ({ safeStars, cleanComment, existingDoc }) => {
      if (api.isAdmin()) return { flagged: false, reasons: [] };

      const reasons = [];
      const now = Date.now();
      const localGuard = localRatingGuard();
      if (localGuard.lastSubmitAt && now - Number(localGuard.lastSubmitAt) < RATING_COOLDOWN_MS) {
        throw new Error("Review shield: please wait a few minutes before editing your rating again.");
      }

      if (safeStars <= 2 && cleanComment.length < 20) {
        throw new Error("Review shield: low ratings need a specific comment so they do not look like review bombing.");
      }

      const userCreatedAt = state.user && state.user.metadata && state.user.metadata.creationTime
        ? new Date(state.user.metadata.creationTime).getTime()
        : 0;
      if (safeStars <= 2 && userCreatedAt && now - userCreatedAt < 2 * 60 * 1000) {
        throw new Error("Review shield: brand-new accounts must wait a few minutes before posting a very low rating.");
      }

      if (existingDoc && existingDoc.exists) {
        const existing = existingDoc.data() || {};
        const previousStars = Number(existing.stars || 0);
        const previousUpdatedAt = existing.updatedAt && existing.updatedAt.toMillis ? existing.updatedAt.toMillis() : 0;
        if (previousUpdatedAt && now - previousUpdatedAt < RATING_COOLDOWN_MS) {
          throw new Error("Review shield: please wait before changing your rating again.");
        }
        if (previousUpdatedAt && Math.abs(previousStars - safeStars) >= 2 && now - previousUpdatedAt < BIG_RATING_CHANGE_COOLDOWN_MS) {
          throw new Error("Review shield: large rating changes are limited for a few hours.");
        }
      }

      const normalizedComment = normalizeReviewText(cleanComment);
      if (normalizedComment.length >= 12) {
        const recentSnapshot = await db.collection(meta.collections.siteRatings).orderBy("updatedAt", "desc").limit(30).get();
        const duplicate = recentSnapshot.docs.some((doc) => {
          if (doc.id === state.user.uid) return false;
          return normalizeReviewText((doc.data() || {}).comment) === normalizedComment;
        });
        if (duplicate) throw new Error("Review shield: this comment is too similar to another recent review.");
      }

      if (safeStars <= 2) reasons.push("low-rating-watch");
      if (/bot|spam|raid|fake/i.test(cleanComment)) reasons.push("manual-review-keyword");
      return { flagged: reasons.length > 0, reasons };
    };

    const ensureUserProfile = async (user, extra = {}) => {
      if (!user) return null;
      const ref = db.collection(meta.collections.users).doc(user.uid);
      const existing = await ref.get();
      const existingData = existing.exists ? existing.data() : {};
      const payload = {
        uid: user.uid,
        email: user.email || "",
        nickname: extra.nickname || existingData.nickname || user.displayName || "UPTREND user",
        photoURL: extra.photoURL || existingData.photoURL || user.photoURL || "",
        ...normalizePhotoSettings({ ...existingData, ...extra }),
        userBackground: normalizeUserBackground(extra.userBackground || existingData.userBackground),
        lastSeenAt: firebase.firestore.FieldValue.serverTimestamp(),
        createdAt: existing.exists ? (existingData.createdAt || firebase.firestore.FieldValue.serverTimestamp()) : firebase.firestore.FieldValue.serverTimestamp()
      };

      if (existingData.deactivationStatus === "pending-deactivation") {
        payload.deactivationStatus = "active";
        payload.deactivationNoticeSentAt = firebase.firestore.FieldValue.delete();
        payload.deactivationNoticeMailId = firebase.firestore.FieldValue.delete();
      }

      await ref.set(payload, { merge: true });
      state.userProfile = normalizeProfileDoc(user.uid, { ...existingData, ...payload });
      return payload;
    };

    const loadUserProfile = async () => {
      if (!state.user) {
        state.userProfile = null;
        return null;
      }
      const doc = await db.collection(meta.collections.users).doc(state.user.uid).get();
      if (!doc.exists) return ensureUserProfile(state.user);
      state.userProfile = normalizeProfileDoc(state.user.uid, doc.data());
      return clone(state.userProfile);
    };

    const syncPublicProfileRecords = async ({ nickname, photoURL, photoSettings }) => {
      if (!state.user) return { ratingChanged: false, commentsUpdated: 0 };
      const publicProfile = {
        email: state.user.email || "",
        nickname,
        photoURL,
        ...photoSettings,
        profileUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      let ratingChanged = false;
      let commentsUpdated = 0;

      const ratingRef = db.collection(meta.collections.siteRatings).doc(state.user.uid);
      const ratingDoc = await ratingRef.get();
      if (ratingDoc.exists) {
        await ratingRef.set(publicProfile, { merge: true });
        ratingChanged = true;
      }

      try {
        const commentsSnapshot = await db.collectionGroup("comments").where("uid", "==", state.user.uid).get();
        let batch = db.batch();
        let batchCount = 0;
        for (const doc of commentsSnapshot.docs) {
          batch.set(doc.ref, publicProfile, { merge: true });
          batchCount += 1;
          commentsUpdated += 1;
          if (batchCount >= 450) {
            await batch.commit();
            batch = db.batch();
            batchCount = 0;
          }
        }
        if (batchCount) await batch.commit();
      } catch (error) {
        state.dbError = error.message || "Profile saved, but older game comments could not all be updated.";
      }

      return { ratingChanged, commentsUpdated };
    };

    const updateUserProfile = async ({ nickname, photoURL, photoSize, photoZoom, photoFit, photoPosition, userBackground } = {}) => {
      if (!state.user) throw new Error("Please log in before updating your profile.");
      ensureNotBanned();
      const cleanNickname = String(nickname || "").trim() || "UPTREND user";
      const cleanPhotoURL = String(photoURL || "").trim();
      const photoSettings = normalizePhotoSettings({ photoSize, photoZoom, photoFit, photoPosition });
      const cleanUserBackground = normalizeUserBackground(userBackground);
      if (cleanPhotoURL && !/^https?:\/\//i.test(cleanPhotoURL) && !/^data:image\//i.test(cleanPhotoURL)) {
        throw new Error("Profile picture must be an uploaded image or a full http/https image URL.");
      }
      if (cleanPhotoURL.length > 900000) throw new Error("Profile picture file is too large. Try a smaller image.");

      await state.user.updateProfile({ displayName: cleanNickname });
      await db.collection(meta.collections.users).doc(state.user.uid).set({
        uid: state.user.uid,
        email: state.user.email || "",
        nickname: cleanNickname,
        photoURL: cleanPhotoURL,
        ...photoSettings,
        userBackground: cleanUserBackground,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastSeenAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      state.userProfile = {
        uid: state.user.uid,
        email: state.user.email || "",
        nickname: cleanNickname,
        photoURL: cleanPhotoURL,
        ...photoSettings,
        userBackground: cleanUserBackground
      };
      const syncResult = await syncPublicProfileRecords({
        nickname: cleanNickname,
        photoURL: cleanPhotoURL,
        photoSettings
      });
      emit("uptrend-profile-changed", clone(state.userProfile));
      if (syncResult.ratingChanged) {
        emit("uptrend-rating-changed", await loadSiteRatingSummary());
      }
      return clone(state.userProfile);
    };

    const loadUserPlatformData = async () => {
      if (!state.user) return { connections: normalizePlatformConnections(), ownedGames: [] };
      const doc = await db.collection(meta.collections.users).doc(state.user.uid).get();
      const data = doc.exists ? doc.data() : {};
      return {
        connections: normalizePlatformConnections(data.platformConnections || {}),
        ownedGames: normalizeOwnedGames(data.ownedGames || [])
      };
    };

    const updateUserPlatformData = async ({ connections = {}, ownedGames = [] } = {}) => {
      if (!state.user) throw new Error("Please log in before saving connected accounts.");
      ensureNotBanned();
      const payload = {
        platformConnections: normalizePlatformConnections(connections),
        ownedGames: normalizeOwnedGames(ownedGames),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastSeenAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await db.collection(meta.collections.users).doc(state.user.uid).set(payload, { merge: true });
      return {
        connections: clone(payload.platformConnections),
        ownedGames: clone(payload.ownedGames)
      };
    };

    const seedTrendData = async () => {
      const batch = db.batch();
      const gamesCollection = db.collection(meta.collections.games);
      const trendsCollection = db.collection(meta.collections.trendSignals);

      (seed.games || []).forEach((game) => {
        const trendDoc = normalizeTrendDoc(game);
        batch.set(gamesCollection.doc(game.id), {
          id: game.id,
          title: game.title,
          genre: game.genre || "?",
          trajectory: game.trajectory || "stable",
          sourceUrl: game.sourceUrl || "#",
          imageUrl: game.imageUrl || "",
          rank: Number(game.rank || 0),
          confidence: game.confidence || "Medium",
          sourceMix: trendDoc.sourceMix,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        batch.set(trendsCollection.doc(game.id), {
          ...trendDoc,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      });

      batch.set(db.collection(meta.collections.appState).doc("seed"), {
        lastSeededAt: firebase.firestore.FieldValue.serverTimestamp(),
        gameCount: (seed.games || []).length,
        source: "UPTREND seed"
      }, { merge: true });

      await batch.commit();
      return { seeded: (seed.games || []).length };
    };

    const loadTrendSignals = async (limitCount = 10) => {
      try {
        const snapshot = await db.collection(meta.collections.trendSignals).orderBy("rank").limit(limitCount).get();
        if (!snapshot.empty) {
          return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        }
      } catch (error) {
        state.dbError = error.message || "Unable to read trend signals.";
      }
      return clone(seed.games || []).slice(0, limitCount).map(normalizeTrendDoc);
    };

    const loadDatabaseSummary = async () => {
      const summary = {
        projectId: config.projectId,
        packageName: meta.packageName || "",
        seededCount: (seed.games || []).length,
        gamesCount: 0,
        trendCount: 0,
        watchlistCount: 0,
        signedIn: Boolean(state.user),
        email: state.user ? state.user.email : "",
        authError: state.authError,
        dbError: state.dbError
      };

      try {
        const [gamesSnap, trendsSnap, seedDoc] = await Promise.all([
          db.collection(meta.collections.games).limit(50).get(),
          db.collection(meta.collections.trendSignals).limit(50).get(),
          db.collection(meta.collections.appState).doc("seed").get()
        ]);
        summary.gamesCount = gamesSnap.size;
        summary.trendCount = trendsSnap.size;
        if (seedDoc.exists) {
          const data = seedDoc.data();
          summary.seededCount = data.gameCount || summary.seededCount;
        }
      } catch (error) {
        summary.dbError = error.message || "Unable to load database summary.";
      }

      if (state.user) {
        try {
          const watchSnap = await db.collection(meta.collections.users).doc(state.user.uid).collection("watchlist").get();
          summary.watchlistCount = watchSnap.size;
        } catch (error) {
          summary.dbError = error.message || summary.dbError;
        }
      }

      return summary;
    };

    const normalizeRatingDoc = (doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        uid: data.uid || doc.id,
        email: data.email || "",
        nickname: data.nickname || "UPTREND user",
        photoURL: data.photoURL || "",
        ...normalizePhotoSettings(data),
        stars: Number(data.stars || 0),
        comment: data.comment || "",
        createdAt: data.createdAt && typeof data.createdAt.toDate === "function"
          ? data.createdAt.toDate().toISOString()
          : (data.createdAt || ""),
        updatedAt: data.updatedAt && typeof data.updatedAt.toDate === "function"
          ? data.updatedAt.toDate().toISOString()
          : (data.updatedAt || "")
      };
    };

    const loadSiteRatingSummary = async () => {
      try {
        const snapshot = await db.collection(meta.collections.siteRatings).get();
        const ratings = snapshot.docs
          .map(normalizeRatingDoc)
          .filter((entry) => Number(entry.stars) >= 1 && Number(entry.stars) <= 5);
        const count = ratings.length;
        const average = count ? ratings.reduce((sum, entry) => sum + Number(entry.stars), 0) / count : 0;
        const currentUserRating = state.user
          ? (ratings.find((entry) => entry.id === state.user.uid)?.stars || 0)
          : 0;
        return { average, count, currentUserRating };
      } catch (error) {
        state.dbError = error.message || "Unable to load site rating.";
        return { average: 0, count: 0, currentUserRating: 0, error: state.dbError };
      }
    };

    const loadSiteRatings = async (limitCount = 40) => {
      try {
        const snapshot = await db.collection(meta.collections.siteRatings).orderBy("updatedAt", "desc").limit(limitCount).get();
        return snapshot.docs
          .map(normalizeRatingDoc)
          .filter((entry) => Number(entry.stars) >= 1 && Number(entry.stars) <= 5);
      } catch (error) {
        state.dbError = error.message || "Unable to load site ratings.";
        return [];
      }
    };

    const submitSiteRating = async (stars, comment) => {
      if (!state.user) throw new Error("Please log in before rating UPTREND.");
      ensureNotBanned();
      const safeStars = Math.max(1, Math.min(5, Number(stars || 0)));
      if (!safeStars) throw new Error("Choose a star rating from 1 to 5.");
      const cleanComment = String(comment || "").trim();
      if (!cleanComment) throw new Error("Please add a short comment with your rating.");
      if (cleanComment.length > 500) throw new Error("Keep rating comments under 500 characters.");
      const userDoc = await db.collection(meta.collections.users).doc(state.user.uid).get();
      const profile = userDoc.exists ? userDoc.data() : {};
      const nickname = profile.nickname || state.user.displayName || "UPTREND user";
      const photoURL = profile.photoURL || state.user.photoURL || "";
      const photoSettings = normalizePhotoSettings(profile);
      const ratingRef = db.collection(meta.collections.siteRatings).doc(state.user.uid);
      const existingRatingDoc = await ratingRef.get();
      const shield = await runReviewBombShield({ safeStars, cleanComment, existingDoc: existingRatingDoc });
      const existingRating = existingRatingDoc.exists ? existingRatingDoc.data() : {};
      const nextEditCount = Number(existingRating.editCount || 0) + 1;
      await ratingRef.set({
        uid: state.user.uid,
        email: state.user.email || "",
        nickname,
        photoURL,
        ...photoSettings,
        stars: safeStars,
        comment: cleanComment,
        safe: !shield.flagged,
        moderationStatus: shield.flagged ? "shield-flagged" : "clear",
        shieldReasons: shield.reasons,
        editCount: nextEditCount,
        createdAt: existingRating.createdAt || firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      saveLocalRatingGuard();
      const summary = await loadSiteRatingSummary();
      emit("uptrend-rating-changed", summary);
      return summary;
    };

    const deleteSiteRating = async (userId = "") => {
      if (!state.user) throw new Error("Please log in before deleting a rating.");
      const targetId = String(userId || state.user.uid).trim();
      if (!targetId) throw new Error("Choose a rating first.");
      if (!api.isAdmin() && targetId !== state.user.uid) {
        throw new Error("You can only delete your own rating.");
      }
      await db.collection(meta.collections.siteRatings).doc(targetId).delete();
      const summary = await loadSiteRatingSummary();
      emit("uptrend-rating-changed", summary);
      return summary;
    };

    const commentCollection = (gameId) =>
      db.collection(meta.collections.games).doc(gameId).collection("comments");

    const loadGameComments = async (gameId, limitCount = 24) => {
      if (!gameId) return [];
      try {
        const snapshot = await commentCollection(gameId).orderBy("createdAt", "desc").limit(limitCount).get();
        return snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            nickname: data.nickname || "UPTREND user",
            photoURL: data.photoURL || "",
            ...normalizePhotoSettings(data),
            email: data.email || "",
            message: data.message || "",
            uid: data.uid || "",
            createdAt: data.createdAt && typeof data.createdAt.toDate === "function"
              ? data.createdAt.toDate().toISOString()
              : (data.createdAt || ""),
            updatedAt: data.updatedAt && typeof data.updatedAt.toDate === "function"
              ? data.updatedAt.toDate().toISOString()
              : (data.updatedAt || "")
          };
        });
      } catch (error) {
        state.dbError = error.message || "Unable to load comments.";
        return [];
      }
    };

    const addGameComment = async (gameId, gameMeta, message) => {
      if (!state.user) throw new Error("Please log in before commenting.");
      ensureNotBanned();
      const clean = String(message || "").trim();
      if (!clean) throw new Error("Write a comment before posting.");
      if (clean.length > 500) throw new Error("Keep comments under 500 characters.");

      const userDoc = await db.collection(meta.collections.users).doc(state.user.uid).get();
      const profile = userDoc.exists ? userDoc.data() : {};
      const nickname = profile.nickname || state.user.displayName || "UPTREND user";
      const photoURL = profile.photoURL || state.user.photoURL || "";
      const photoSettings = normalizePhotoSettings(profile);

      await db.collection(meta.collections.games).doc(gameId).set({
        id: gameId,
        title: gameMeta && gameMeta.title ? gameMeta.title : gameId,
        source: gameMeta && gameMeta.source ? gameMeta.source : "",
        sourceUrl: gameMeta && gameMeta.sourceUrl ? gameMeta.sourceUrl : "#",
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      await commentCollection(gameId).add({
        uid: state.user.uid,
        email: state.user.email || "",
        nickname,
        photoURL,
        ...photoSettings,
        message: clean,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      const comments = await loadGameComments(gameId);
      emit("uptrend-comments-changed", { gameId, comments });
      return comments;
    };

    const loadRemoteWatchlist = async () => {
      if (!state.user) {
        state.remoteWatchlist = [];
        state.remoteWatchlistLoaded = true;
        return [];
      }

      const snapshot = await db.collection(meta.collections.users).doc(state.user.uid).collection("watchlist").orderBy("savedAt", "desc").get();
      state.remoteWatchlist = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      state.remoteWatchlistLoaded = true;
      emit("uptrend-watchlist-remote", { items: clone(state.remoteWatchlist) });
      return clone(state.remoteWatchlist);
    };

    const saveWatchlistItem = async (uid, item) => {
      if (!uid || !item) return;
      ensureNotBanned();
      await db.collection(meta.collections.users).doc(uid).collection("watchlist").doc(item.id).set({
        ...item,
        savedAt: item.savedAt || new Date().toISOString(),
        syncedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      await loadRemoteWatchlist();
    };

    const removeWatchlistItem = async (uid, id) => {
      if (!uid || !id) return;
      ensureNotBanned();
      await db.collection(meta.collections.users).doc(uid).collection("watchlist").doc(id).delete();
      await loadRemoteWatchlist();
    };

    const clearWatchlist = async (uid) => {
      if (!uid) return;
      ensureNotBanned();
      const snapshot = await db.collection(meta.collections.users).doc(uid).collection("watchlist").get();
      if (snapshot.empty) {
        state.remoteWatchlist = [];
        state.remoteWatchlistLoaded = true;
        emit("uptrend-watchlist-remote", { items: [] });
        return;
      }
      const batch = db.batch();
      snapshot.forEach((doc) => batch.delete(doc.ref));
      await batch.commit();
      await loadRemoteWatchlist();
    };

    const syncLocalWatchlistToRemote = async (items) => {
      if (!state.user || !Array.isArray(items) || !items.length) return;
      ensureNotBanned();
      const batch = db.batch();
      const baseRef = db.collection(meta.collections.users).doc(state.user.uid).collection("watchlist");
      items.forEach((item) => {
        batch.set(baseRef.doc(item.id), {
          ...item,
          syncedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      });
      await batch.commit();
      await loadRemoteWatchlist();
    };

    const cleanBackupValue = (value) => {
      if (!value) return value;
      if (typeof value.toDate === "function") return value.toDate().toISOString();
      if (Array.isArray(value)) return value.map(cleanBackupValue);
      if (typeof value === "object") {
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, cleanBackupValue(item)]));
      }
      return value;
    };

    const backupDocId = (value) =>
      btoa(String(value)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    const millisFromFirestore = (value) => {
      if (!value) return 0;
      if (value.toMillis) return value.toMillis();
      const parsed = new Date(value).getTime();
      return Number.isFinite(parsed) ? parsed : 0;
    };

    const adminListUsers = async (limitCount = 60) => {
      requireAdmin();
      const snapshot = await db.collection(meta.collections.users).orderBy("lastSeenAt", "desc").limit(limitCount).get();
      return snapshot.docs.map((doc) => ({ id: doc.id, ...cleanBackupValue(doc.data()) }));
    };

    const adminSetUserBan = async (userId, banned, reason = "") => {
      requireAdmin();
      if (!userId) throw new Error("Choose a user first.");
      await db.collection(meta.collections.users).doc(userId).set({
        banned: Boolean(banned),
        bannedReason: banned ? String(reason || "Banned by admin").slice(0, 180) : "",
        bannedAt: banned ? firebase.firestore.FieldValue.serverTimestamp() : firebase.firestore.FieldValue.delete(),
        bannedBy: banned ? (state.user.email || ADMIN_EMAIL) : firebase.firestore.FieldValue.delete(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      return adminListUsers();
    };

    const adminQueueInactiveEmail = async (userId, userData) => {
      const email = String(userData.email || "").trim();
      if (!email) return null;
      const mailRef = db.collection("mail").doc(`inactive-${userId}-${Date.now()}`);
      await mailRef.set({
        to: email,
        message: {
          subject: "UPTREND account inactivity notice",
          text: `Hi ${userData.nickname || "UPTREND user"}, your UPTREND account has been inactive for over 1 year. It has been marked for deactivation. Sign in within 30 days to keep it active.`,
          html: `<p>Hi ${escapeHtmlForEmail(userData.nickname || "UPTREND user")},</p><p>Your UPTREND account has been inactive for over 1 year. It has been marked for deactivation.</p><p>Sign in within 30 days to keep it active.</p>`
        },
        uid: userId,
        reason: "inactive-account-notice",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      return mailRef.id;
    };

    const escapeHtmlForEmail = (value) =>
      String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const adminRunInactiveAccountCleanup = async () => {
      requireAdmin();
      const now = Date.now();
      const snapshot = await db.collection(meta.collections.users).get();
      const result = {
        checked: snapshot.size,
        noticesQueued: 0,
        deactivated: 0,
        skipped: 0
      };

      for (const doc of snapshot.docs) {
        const data = doc.data() || {};
        if (String(data.email || "").toLowerCase() === ADMIN_EMAIL_NORMALIZED) {
          result.skipped += 1;
          continue;
        }
        if (data.banned === true && data.deactivationStatus === "deactivated") {
          result.skipped += 1;
          continue;
        }
        const lastSeen = millisFromFirestore(data.lastSeenAt || data.createdAt);
        const noticeSent = millisFromFirestore(data.deactivationNoticeSentAt);
        const inactiveLongEnough = lastSeen && now - lastSeen >= INACTIVE_NOTICE_MS;
        const noticeExpired = noticeSent && now - noticeSent >= DEACTIVATE_AFTER_NOTICE_MS;

        if (data.deactivationStatus === "pending-deactivation" && noticeExpired) {
          await doc.ref.set({
            banned: true,
            bannedReason: "Deactivated after 1 year inactive plus 30 day notice period.",
            deactivationStatus: "deactivated",
            deactivatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            deactivatedBy: state.user.email || ADMIN_EMAIL,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true });
          result.deactivated += 1;
          continue;
        }

        if (inactiveLongEnough && data.deactivationStatus !== "pending-deactivation") {
          const mailId = await adminQueueInactiveEmail(doc.id, data);
          await doc.ref.set({
            deactivationStatus: "pending-deactivation",
            deactivationNoticeSentAt: firebase.firestore.FieldValue.serverTimestamp(),
            deactivationNoticeMailId: mailId || "",
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true });
          result.noticesQueued += 1;
          continue;
        }

        result.skipped += 1;
      }

      return result;
    };

    const adminListSiteRatings = async () => {
      requireAdmin();
      const snapshot = await db.collection(meta.collections.siteRatings).orderBy("updatedAt", "desc").get();
      return snapshot.docs.map((doc) => ({ id: doc.id, ...cleanBackupValue(doc.data()) }));
    };

    const adminDeleteSiteRating = async (userId) => {
      requireAdmin();
      if (!userId) throw new Error("Choose a rating first.");
      await db.collection(meta.collections.siteRatings).doc(userId).delete();
      emit("uptrend-rating-changed", await loadSiteRatingSummary());
      return adminListSiteRatings();
    };

    const adminListGameComments = async (limitCount = 80) => {
      requireAdmin();
      const snapshot = await db.collectionGroup("comments").orderBy("createdAt", "desc").limit(limitCount).get();
      return snapshot.docs.map((doc) => ({ id: doc.id, path: doc.ref.path, ...cleanBackupValue(doc.data()) }));
    };

    const adminDeleteGameComment = async (commentPath) => {
      requireAdmin();
      if (!commentPath || !/\/comments\//.test(commentPath)) throw new Error("Choose a valid comment first.");
      await db.doc(commentPath).delete();
      return adminListGameComments();
    };

    const adminCreateBackup = async ({ automatic = false } = {}) => {
      requireAdmin();
      const today = new Date().toISOString().slice(0, 10);
      const backupId = automatic ? `auto-${today}` : `manual-${Date.now()}`;
      const [usersSnap, ratingsSnap, commentsSnap, appStateSnap] = await Promise.all([
        db.collection(meta.collections.users).get(),
        db.collection(meta.collections.siteRatings).get(),
        db.collectionGroup("comments").get(),
        db.collection(meta.collections.appState).get()
      ]);
      const watchlistItems = [];
      for (const userDoc of usersSnap.docs) {
        const watchSnap = await userDoc.ref.collection("watchlist").get();
        watchSnap.docs.forEach((doc) => watchlistItems.push({ userId: userDoc.id, doc }));
      }
      const manifest = {
        id: backupId,
        automatic: Boolean(automatic),
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        createdBy: state.user.email || ADMIN_EMAIL,
        counts: {
          users: usersSnap.size,
          watchlistItems: watchlistItems.length,
          siteRatings: ratingsSnap.size,
          gameComments: commentsSnap.size,
          appState: appStateSnap.size
        }
      };
      const backupRef = db.collection("adminBackups").doc(backupId);
      await backupRef.set(manifest, { merge: true });

      const writeDocs = async (collectionName, docs, mapDoc) => {
        let batch = db.batch();
        let batchCount = 0;
        for (const sourceDoc of docs) {
          const mapped = mapDoc(sourceDoc);
          batch.set(backupRef.collection(collectionName).doc(mapped.id), mapped, { merge: true });
          batchCount += 1;
          if (batchCount >= 450) {
            await batch.commit();
            batch = db.batch();
            batchCount = 0;
          }
        }
        if (batchCount) await batch.commit();
      };

      await writeDocs("users", usersSnap.docs, (doc) => ({ id: doc.id, data: cleanBackupValue(doc.data()) }));
      await writeDocs("watchlists", watchlistItems, (item) => ({
        id: backupDocId(`${item.userId}/${item.doc.id}`),
        userId: item.userId,
        itemId: item.doc.id,
        data: cleanBackupValue(item.doc.data())
      }));
      await writeDocs("siteRatings", ratingsSnap.docs, (doc) => ({ id: doc.id, data: cleanBackupValue(doc.data()) }));
      await writeDocs("gameComments", commentsSnap.docs, (doc) => ({
        id: backupDocId(doc.ref.path),
        path: doc.ref.path,
        data: cleanBackupValue(doc.data())
      }));
      await writeDocs("appState", appStateSnap.docs, (doc) => ({ id: doc.id, data: cleanBackupValue(doc.data()) }));

      return cleanBackupValue(manifest);
    };

    const adminAutoBackupDaily = async () => {
      if (!api.isAdmin()) return null;
      const today = new Date().toISOString().slice(0, 10);
      const ref = db.collection("adminBackups").doc(`auto-${today}`);
      const existing = await ref.get();
      if (existing.exists) return { skipped: true, id: ref.id };
      return adminCreateBackup({ automatic: true });
    };

    const adminAutoInactiveCleanupDaily = async () => {
      if (!api.isAdmin()) return null;
      const today = new Date().toISOString().slice(0, 10);
      const ref = db.collection(meta.collections.appState).doc(`inactive-cleanup-${today}`);
      const existing = await ref.get();
      if (existing.exists) return { skipped: true, id: ref.id };
      const result = await adminRunInactiveAccountCleanup();
      await ref.set({
        ...result,
        type: "inactive-account-cleanup",
        ranAt: firebase.firestore.FieldValue.serverTimestamp(),
        ranBy: state.user.email || ADMIN_EMAIL
      });
      return { ...result, id: ref.id };
    };

    api.ensureUserProfile = ensureUserProfile;
    api.loadUserProfile = loadUserProfile;
    api.updateUserProfile = updateUserProfile;
    api.loadUserPlatformData = loadUserPlatformData;
    api.updateUserPlatformData = updateUserPlatformData;
    api.seedTrendData = seedTrendData;
    api.loadTrendSignals = loadTrendSignals;
    api.loadDatabaseSummary = loadDatabaseSummary;
    api.loadSiteRatingSummary = loadSiteRatingSummary;
    api.loadSiteRatings = loadSiteRatings;
    api.submitSiteRating = submitSiteRating;
    api.deleteSiteRating = deleteSiteRating;
    api.loadGameComments = loadGameComments;
    api.addGameComment = addGameComment;
    api.loadRemoteWatchlist = loadRemoteWatchlist;
    api.saveWatchlistItem = saveWatchlistItem;
    api.removeWatchlistItem = removeWatchlistItem;
    api.clearWatchlist = clearWatchlist;
    api.syncLocalWatchlistToRemote = syncLocalWatchlistToRemote;
    api.adminListUsers = adminListUsers;
    api.adminSetUserBan = adminSetUserBan;
    api.adminListSiteRatings = adminListSiteRatings;
    api.adminDeleteSiteRating = adminDeleteSiteRating;
    api.adminListGameComments = adminListGameComments;
    api.adminDeleteGameComment = adminDeleteGameComment;
    api.adminCreateBackup = adminCreateBackup;
    api.adminAutoBackupDaily = adminAutoBackupDaily;
    api.adminRunInactiveAccountCleanup = adminRunInactiveAccountCleanup;
    api.adminAutoInactiveCleanupDaily = adminAutoInactiveCleanupDaily;

    auth.onAuthStateChanged(async (user) => {
      state.authReady = true;
      state.user = user || null;
      state.authError = "";

      if (user) {
        try {
          await user.getIdToken(true);
          await ensureUserProfile(user);
          await loadUserProfile();
          await loadRemoteWatchlist();
        } catch (error) {
          state.dbError = error.message || "Firestore blocked account profile sync. Publish the updated firestore.rules file in Firebase Console.";
        }
      } else {
        state.remoteWatchlist = [];
        state.remoteWatchlistLoaded = true;
      }

      emit("uptrend-auth-changed", {
        user: user ? { uid: user.uid, email: user.email || "", displayName: user.displayName || "", photoURL: user.photoURL || "" } : null
      });
    });
  } catch (error) {
    state.authError = error.message || "Firebase failed to initialize.";
  }

  window.uptrendFirebase = api;
})();
