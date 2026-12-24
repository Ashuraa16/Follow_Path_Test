(function () {
  "use strict";
  // Root-hosted user site: no repository prefix is required.
  const appPath = path => path;
  window.FollowTrackConfig = Object.freeze({
    supabaseUrl: "https://fhgnnmaftduhmojcehfc.supabase.co",
    supabasePublishableKey: "sb_publishable_xf-ijbxauWk7AScki6madw_4vD_xUZu",
    appBase: "",
    dashboardUrl: appPath("/pages/app/dashboard.html"),
    adminUrl: appPath("/pages/admin/index.html"),
    landingUrl: appPath("/index.html"),
    loginUrl: appPath("/pages/auth/login.html"),
    signupUrl: appPath("/pages/auth/signup.html"),
    forgotPasswordUrl: appPath("/pages/auth/forgot-password.html")
  });
})();
