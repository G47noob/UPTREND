(function () {
  const firebaseApi = window.uptrendFirebase;
  if (!firebaseApi) return;

  let activeTab = "users";

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const isAdmin = () => firebaseApi.isAdmin && firebaseApi.isAdmin();

  const mount = () => {
    if (document.getElementById("adminPanelRoot") || !isAdmin()) return;
    document.body.insertAdjacentHTML("beforeend", `
      <aside id="adminPanelRoot" class="admin-panel" data-open="false" aria-label="Admin panel">
        <button id="adminPanelToggle" class="admin-toggle" type="button"><i class="fa-solid fa-shield-halved"></i> Admin</button>
        <div class="admin-drawer">
          <div class="admin-header">
            <div>
              <span class="eyebrow"><i class="fa-solid fa-lock"></i> Admin mode</span>
              <h2>Admin Panel</h2>
              <p id="adminStatus">Ready.</p>
            </div>
            <button id="adminClose" class="admin-icon-button" type="button" aria-label="Close admin panel"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="admin-tabs" role="tablist" aria-label="Admin tools">
            <button class="admin-tab active" type="button" data-admin-tab="users">Users</button>
            <button class="admin-tab" type="button" data-admin-tab="ratings">Ratings</button>
            <button class="admin-tab" type="button" data-admin-tab="messages">Messages</button>
            <button class="admin-tab" type="button" data-admin-tab="backup">Backup</button>
            <button class="admin-tab" type="button" data-admin-tab="cleanup">Cleanup</button>
          </div>
          <div id="adminPanelContent" class="admin-content"></div>
        </div>
      </aside>
    `);
    bind();
    loadTab(activeTab);
    firebaseApi.adminAutoBackupDaily?.().then((result) => {
      if (result && !result.skipped) setStatus("Daily backup saved.");
    }).catch((error) => setStatus(error.message || "Auto-backup could not run.", true));
    firebaseApi.adminAutoInactiveCleanupDaily?.().then((result) => {
      if (result && !result.skipped) setStatus(`Daily cleanup checked ${result.checked} users.`);
    }).catch((error) => setStatus(error.message || "Auto-cleanup could not run.", true));
  };

  const unmount = () => {
    const root = document.getElementById("adminPanelRoot");
    if (root) root.remove();
  };

  const setStatus = (message, error = false) => {
    const status = document.getElementById("adminStatus");
    if (!status) return;
    status.textContent = message || "";
    status.className = error ? "error" : "";
  };

  const bind = () => {
    document.getElementById("adminPanelToggle")?.addEventListener("click", () => {
      const root = document.getElementById("adminPanelRoot");
      if (root) root.dataset.open = root.dataset.open === "true" ? "false" : "true";
    });
    document.getElementById("adminClose")?.addEventListener("click", () => {
      const root = document.getElementById("adminPanelRoot");
      if (root) root.dataset.open = "false";
    });
    document.querySelectorAll("[data-admin-tab]").forEach((button) => {
      button.addEventListener("click", () => loadTab(button.dataset.adminTab));
    });
    document.getElementById("adminPanelContent")?.addEventListener("click", handleAction);
  };

  const setActiveTab = (tab) => {
    activeTab = tab;
    document.querySelectorAll("[data-admin-tab]").forEach((button) => {
      button.classList.toggle("active", button.dataset.adminTab === tab);
    });
  };

  const content = () => document.getElementById("adminPanelContent");

  const loadTab = async (tab) => {
    if (!isAdmin()) return;
    setActiveTab(tab);
    setStatus("Loading...");
    try {
      if (tab === "users") await renderUsers();
      if (tab === "ratings") await renderRatings();
      if (tab === "messages") await renderMessages();
      if (tab === "backup") renderBackup();
      if (tab === "cleanup") renderCleanup();
      setStatus("Ready.");
    } catch (error) {
      setStatus(error.message || "Admin action failed.", true);
    }
  };

  const renderUsers = async () => {
    const users = await firebaseApi.adminListUsers();
    content().innerHTML = `
      <div class="admin-section-title">
        <h3>Users</h3>
        <button class="result-link" type="button" data-admin-action="refresh-users"><i class="fa-solid fa-rotate"></i> Refresh</button>
      </div>
      <div class="admin-list">
        ${users.map((user) => `
          <article class="admin-item">
            <div>
              <strong>${escapeHtml(user.nickname || "UPTREND user")}</strong>
              <span>${escapeHtml(user.email || user.id)}</span>
              ${user.banned ? `<em>Banned: ${escapeHtml(user.bannedReason || "No reason")}</em>` : ""}
            </div>
            <div class="admin-actions">
              ${user.banned
                ? `<button class="result-link" type="button" data-admin-action="unban-user" data-user-id="${escapeHtml(user.id)}">Unban</button>`
                : `<button class="result-link" type="button" data-admin-action="ban-user" data-user-id="${escapeHtml(user.id)}">Ban</button>`}
            </div>
          </article>
        `).join("") || `<p class="support-text">No users found.</p>`}
      </div>
    `;
  };

  const renderRatings = async () => {
    const ratings = await firebaseApi.adminListSiteRatings();
    content().innerHTML = `
      <div class="admin-section-title">
        <h3>Website Ratings</h3>
        <button class="result-link" type="button" data-admin-action="refresh-ratings"><i class="fa-solid fa-rotate"></i> Refresh</button>
      </div>
      <div class="admin-list">
        ${ratings.map((rating) => `
          <article class="admin-item">
            <div>
              <strong>${escapeHtml(rating.nickname || "UPTREND user")} - ${Number(rating.stars || 0).toFixed(1)} stars</strong>
              <span>${escapeHtml(rating.comment || "No comment")}</span>
              ${rating.moderationStatus ? `<em>Shield: ${escapeHtml(rating.moderationStatus)}${Array.isArray(rating.shieldReasons) && rating.shieldReasons.length ? ` (${escapeHtml(rating.shieldReasons.join(", "))})` : ""}</em>` : ""}
            </div>
            <div class="admin-actions">
              <button class="result-link" type="button" data-admin-action="delete-rating" data-user-id="${escapeHtml(rating.id)}"><i class="fa-solid fa-trash"></i> Remove</button>
            </div>
          </article>
        `).join("") || `<p class="support-text">No ratings found.</p>`}
      </div>
    `;
  };

  const renderMessages = async () => {
    const messages = await firebaseApi.adminListGameComments();
    content().innerHTML = `
      <div class="admin-section-title">
        <h3>Game Messages</h3>
        <button class="result-link" type="button" data-admin-action="refresh-messages"><i class="fa-solid fa-rotate"></i> Refresh</button>
      </div>
      <div class="admin-list">
        ${messages.map((message) => `
          <article class="admin-item">
            <div>
              <strong>${escapeHtml(message.nickname || "UPTREND user")}</strong>
              <span>${escapeHtml(message.message || "")}</span>
              <em>${escapeHtml(message.path)}</em>
            </div>
            <div class="admin-actions">
              <button class="result-link" type="button" data-admin-action="delete-message" data-path="${escapeHtml(message.path)}"><i class="fa-solid fa-trash"></i> Remove</button>
            </div>
          </article>
        `).join("") || `<p class="support-text">No game messages found.</p>`}
      </div>
    `;
  };

  const renderBackup = () => {
    content().innerHTML = `
      <div class="admin-section-title">
        <h3>Backups</h3>
      </div>
      <p class="support-text">Auto-backup runs once per day when the admin account opens the site. For a true server-side daily backup, deploy this same backup logic through Firebase Cloud Functions or Cloud Scheduler.</p>
      <button class="btn-primary mt-4" type="button" data-admin-action="manual-backup"><i class="fa-solid fa-download"></i> Run backup now</button>
      <div id="adminBackupResult" class="admin-backup-result"></div>
    `;
  };

  const renderCleanup = () => {
    content().innerHTML = `
      <div class="admin-section-title">
        <h3>Inactive Account Cleanup</h3>
      </div>
      <p class="support-text">This scans users for 1 year of inactivity. It queues an email notice first, then deactivates accounts only after 30 more days without a login. Signing in before deactivation returns the account to active.</p>
      <button class="btn-primary mt-4" type="button" data-admin-action="run-cleanup"><i class="fa-solid fa-broom"></i> Run cleanup check</button>
      <div id="adminCleanupResult" class="admin-backup-result"></div>
    `;
  };

  const handleAction = async (event) => {
    const button = event.target.closest("[data-admin-action]");
    if (!button) return;
    const action = button.dataset.adminAction;
    setStatus("Working...");
    try {
      if (action === "refresh-users") await renderUsers();
      if (action === "refresh-ratings") await renderRatings();
      if (action === "refresh-messages") await renderMessages();
      if (action === "ban-user") {
        const reason = window.prompt("Ban reason?", "Rule violation") || "Banned by admin";
        await firebaseApi.adminSetUserBan(button.dataset.userId, true, reason);
        await renderUsers();
      }
      if (action === "unban-user") {
        await firebaseApi.adminSetUserBan(button.dataset.userId, false);
        await renderUsers();
      }
      if (action === "delete-rating") {
        if (window.confirm("Remove this website rating?")) {
          await firebaseApi.adminDeleteSiteRating(button.dataset.userId);
          await renderRatings();
        }
      }
      if (action === "delete-message") {
        if (window.confirm("Remove this game message?")) {
          await firebaseApi.adminDeleteGameComment(button.dataset.path);
          await renderMessages();
        }
      }
      if (action === "manual-backup") {
        const backup = await firebaseApi.adminCreateBackup({ automatic: false });
        const result = document.getElementById("adminBackupResult");
        if (result) {
          result.textContent = `Backup saved: ${backup.id} (${backup.counts.users} users, ${backup.counts.watchlistItems} watchlist items, ${backup.counts.siteRatings} ratings, ${backup.counts.gameComments} messages).`;
        }
      }
      if (action === "run-cleanup") {
        const cleanup = await firebaseApi.adminRunInactiveAccountCleanup();
        const result = document.getElementById("adminCleanupResult");
        if (result) {
          result.textContent = `Cleanup checked ${cleanup.checked} users. Notices queued: ${cleanup.noticesQueued}. Deactivated: ${cleanup.deactivated}. Skipped: ${cleanup.skipped}.`;
        }
      }
      setStatus("Ready.");
    } catch (error) {
      setStatus(error.message || "Admin action failed.", true);
    }
  };

  const sync = () => {
    if (isAdmin()) mount();
    else unmount();
  };

  window.addEventListener("uptrend-auth-changed", sync);
  sync();
})();
