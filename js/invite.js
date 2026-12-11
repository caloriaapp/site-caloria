// Group invite page: /grupos/<code>.
// If the app is installed, the phone normally opens it before this page loads.
// Otherwise this page shows the code, an "open in app" button for in-app
// browsers (WhatsApp, Instagram), and the store for the visitor's phone.
(function () {
  var APP_SCHEME = "calor-ia://grupos/";

  function readCode() {
    var match = window.location.pathname.match(/\/grupos\/([A-Za-z0-9_-]{1,64})\/?$/);
    return match ? match[1] : "";
  }

  function detectPlatform() {
    var ua = navigator.userAgent || "";
    var iPadOS = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    if (/Android/.test(ua)) return "android";
    if (/iPhone|iPad|iPod/.test(ua) || iPadOS) return "ios";
    return "";
  }

  function t(key) {
    return window.SiteI18n ? window.SiteI18n.t(key) : "";
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  // Older browsers and some in-app browsers block the clipboard API.
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(field);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    });
  }

  var code = readCode();
  var hasCode = document.querySelector("[data-invite-has-code]");
  var noCode = document.querySelector("[data-invite-no-code]");
  var openButton = document.querySelector("[data-invite-open]");

  if (code) {
    hasCode.hidden = false;
    document.querySelector("[data-invite-code]").textContent = code;
    openButton.href = APP_SCHEME + encodeURIComponent(code);
  } else {
    noCode.hidden = false;
    openButton.href = "calor-ia://";
  }

  var copyButton = document.querySelector("[data-invite-copy]");
  var copied = document.querySelector("[data-invite-copied]");
  copyButton.addEventListener("click", function () {
    copyText(code).then(
      function () {
        copied.textContent = t("invite.copied");
      },
      function () {
        copied.textContent = t("invite.copyFailed");
      }
    );
  });

  // On a phone, show only that phone's store.
  var platform = detectPlatform();
  if (platform) {
    document.querySelectorAll("[data-platform]").forEach(function (badge) {
      badge.hidden = badge.getAttribute("data-platform") !== platform;
    });
  }
})();
