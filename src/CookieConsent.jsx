import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./CookieConsent.css";

// Website domains
const LIVE_DOMAIN = "tasbih-counter-1ny.pages.dev";

const TEST_DOMAIN =
  "privacy-preview.tasbih-counter-1ny.pages.dev";

// Current website hostname
const hostname = window.location.hostname;

// Select Analytics ID based on environment
const GA_ID =
  hostname === LIVE_DOMAIN
    ? "G-BFM6ZHYGW8"
    : hostname === TEST_DOMAIN
    ? "G-V7B0YPGDVT"
    : null;

// Enable Google Analytics
function enableAnalytics() {

  // Allow Analytics only on the homepage
  if (!GA_ID || window.location.pathname !== "/") {
    return;
  }

  // Enable Analytics
  window[`ga-disable-${GA_ID}`] = false;

  // Prevent duplicate Analytics scripts
  if (document.getElementById("google-analytics")) {
    return;
  }

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  // Default consent restrictions
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  // Grant only Analytics consent
  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  // Additional privacy restrictions
  window.gtag("set", "allow_google_signals", false);

  window.gtag(
    "set",
    "allow_ad_personalization_signals",
    false
  );

  window.gtag("set", "ads_data_redaction", true);

  // Use generic page information
  window.gtag("set", {
    page_location: window.location.origin + "/",
    page_title: "Tasbih Counter",
    page_referrer: ""
  });

  window.gtag("js", new Date());

  // Privacy-focused Analytics configuration
  window.gtag("config", GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: window.location.origin + "/",
    page_title: "Tasbih Counter",
    page_referrer: "",
    cookie_domain: "none",
    cookie_expires: 5184000,
    cookie_update: false
  });

  // Send only a generic homepage page view
  window.gtag("event", "page_view", {
    send_to: GA_ID,
    page_location: window.location.origin + "/",
    page_title: "Tasbih Counter",
    page_referrer: ""
  });

  // Load Google Analytics script
  const script = document.createElement("script");

  script.id = "google-analytics";
  script.async = true;
  script.referrerPolicy = "no-referrer";

  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    GA_ID;

  document.head.appendChild(script);
}

// Disable Google Analytics
function disableAnalytics() {
  if (GA_ID) {
    window[`ga-disable-${GA_ID}`] = true;
  }
}

// Remove Google Analytics cookies
function removeAnalyticsCookies() {
  const domains = [
    window.location.hostname,
    LIVE_DOMAIN,
    "." + LIVE_DOMAIN
  ];

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();

    if (name === "_ga" || name.startsWith("_ga_")) {

      // Remove host-only cookies
      document.cookie =
        name +
        "=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";

      // Remove domain-level cookies
      domains.forEach((domain) => {
        document.cookie =
          name +
          "=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" +
          domain;
      });
    }
  });
}

export default function CookieConsent() {

  // Detect React page navigation
  const location = useLocation();

  const [consent, setConsent] = useState(
    () => localStorage.getItem("analytics-consent")
  );

  const [show, setShow] = useState(!consent);

  // Apply consent and check current page
  useEffect(() => {

    if (
      consent === "accepted" &&
      location.pathname === "/"
    ) {
      enableAnalytics();
    } else {
      disableAnalytics();

      if (consent !== "accepted") {
        removeAnalyticsCookies();
      }
    }

    // Disable Analytics when leaving the route
    return () => {
      disableAnalytics();
    };

  }, [consent, location.pathname]);

  // Accept Analytics cookies
  function acceptCookies() {
    localStorage.setItem(
      "analytics-consent",
      "accepted"
    );

    setConsent("accepted");
    setShow(false);
  }

  // Decline or withdraw Analytics consent
  function declineCookies() {
    localStorage.setItem(
      "analytics-consent",
      "declined"
    );

    // Stop Analytics
    disableAnalytics();

    // Remove Analytics cookies
    removeAnalyticsCookies();

    setConsent("declined");
    setShow(false);

    // Reload to unload the Analytics script
    if (document.getElementById("google-analytics")) {
      window.location.reload();
    }
  }

  return (
    <>
      {show ? (
        <section
          className="cookie-banner"
          aria-label="Analytics preferences"
        >
          <h3>Your privacy matters 🍪</h3>

          <p>
            We use optional Google Analytics cookies
            to understand website traffic and improve
            your experience. You can accept or decline
            analytics cookies.
          </p>

          <Link to="/privacy-policy">
            Privacy Policy
          </Link>

          <div className="cookie-actions">
            <button
              className="cookie-decline"
              onClick={declineCookies}
            >
              Decline
            </button>

            <button
              className="cookie-accept"
              onClick={acceptCookies}
            >
              Accept
            </button>
          </div>
        </section>
      ) : (
        <button
          className="cookie-settings"
          onClick={() => setShow(true)}
        >
          Cookie Settings
        </button>
      )}
    </>
  );
}