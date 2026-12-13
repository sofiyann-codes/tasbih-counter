
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./CookieConsent.css";

const GA_ID = "G-BFM6ZHYGW8";
const LIVE_DOMAIN = "tasbih-counter-1ny.pages.dev";

function enableAnalytics() {
  if (window.location.hostname !== LIVE_DOMAIN) return;

  if (document.getElementById("google-analytics")) return;

  window[`ga-disable-${GA_ID}`] = false;
  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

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

  window.gtag("event", "page_view", {
    page_location: window.location.origin + "/",
    page_title: "Tasbih Counter",
    page_referrer: ""
  });

  const script = document.createElement("script");

  script.id = "google-analytics";
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

  document.head.appendChild(script);
}

function removeAnalyticsCookies() {
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();

    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie =
        name + "=; Max-Age=0; path=/";

      document.cookie =
        name + "=; Max-Age=0; path=/; domain=" +
        window.location.hostname;
    }
  });
}

export default function CookieConsent() {
  const [consent, setConsent] = useState(
    () => localStorage.getItem("analytics-consent")
  );

  const [show, setShow] = useState(!consent);

  useEffect(() => {
    if (consent === "accepted") {
      enableAnalytics();
    } else {
      window[`ga-disable-${GA_ID}`] = true;
      removeAnalyticsCookies();
    }
  }, [consent]);

  function acceptCookies() {
    localStorage.setItem(
      "analytics-consent",
      "accepted"
    );

    setConsent("accepted");
    setShow(false);
  }

  function declineCookies() {
    localStorage.setItem(
      "analytics-consent",
      "declined"
    );

    window[`ga-disable-${GA_ID}`] = true;

    removeAnalyticsCookies();

    setConsent("declined");
    setShow(false);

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
