(function () {
  const signupTab = document.getElementById("signupTab");
  const loginTab = document.getElementById("loginTab");
  const signupAction = document.getElementById("signupAction");
  const loginAction = document.getElementById("loginAction");
  const authCredentials = document.getElementById("authCredentials");
  const nicknameField = document.getElementById("nicknameField");
  const passwordInput = document.getElementById("accountPassword");
  if (!signupTab || !loginTab || !signupAction || !loginAction || !nicknameField || !passwordInput) return;

  const setMode = (mode) => {
    const signupMode = mode === "signup";
    const loginMode = mode === "login";
    signupTab.classList.toggle("active", signupMode);
    signupTab.setAttribute("aria-selected", signupMode ? "true" : "false");
    loginTab.classList.toggle("active", loginMode);
    loginTab.setAttribute("aria-selected", loginMode ? "true" : "false");
    signupAction.hidden = !signupMode;
    loginAction.hidden = !loginMode;
    if (authCredentials) authCredentials.hidden = false;
    nicknameField.hidden = !signupMode;
    passwordInput.setAttribute("autocomplete", signupMode ? "new-password" : "current-password");
    passwordInput.setAttribute("placeholder", signupMode ? "Create your password" : "Enter your password");
    document.body.dataset.authMode = mode;
    window.dispatchEvent(new CustomEvent("uptrend-auth-mode-changed", { detail: { mode } }));
  };

  signupTab.addEventListener("click", () => setMode("signup"));
  loginTab.addEventListener("click", () => setMode("login"));

  setMode("signup");
})();
