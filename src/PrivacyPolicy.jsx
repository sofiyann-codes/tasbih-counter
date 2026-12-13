
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <main
      style={{
        maxWidth: "850px",
        margin: "auto",
        padding: "30px",
        lineHeight: "1.8"
      }}
    >
      <Link to="/">← Back to Home</Link>

      <h1>Privacy Policy</h1>

      <p>Last updated: December 13, 2026</p>

      <p>
        Tasbih Counter respects your privacy.
        This Privacy Policy explains how information
        is collected, used and stored when you use
        our website.
      </p>

      <h2>1. Information We Collect</h2>

      <p>
        When you create an account, we collect
        your name, email address and account
        authentication information to provide
        account-related features.
      </p>

      <p>
        You can use the basic Tasbih Counter
        without creating an account.
      </p>

      <h2>2. Tasbih Data</h2>

      <p>
        Your recitation counts, targets and
        preferences are stored locally on your
        device. Registered users can also save
        their progress to their accounts.
      </p>

      <p>
        Recitation data may reveal personal
        religious practices and should be
        treated as private information.
      </p>

      <h2>3. How We Use Your Information</h2>

      <ul>
        <li>To provide website functionality.</li>
        <li>To manage user accounts.</li>
        <li>To save and synchronize Tasbih progress.</li>
        <li>To remember user preferences.</li>
        <li>To understand general website usage with consent.</li>
        <li>To maintain and improve the website.</li>
      </ul>

      <h2>4. Google Analytics</h2>

      <p>
        With your permission, we use Google
        Analytics to understand website traffic,
        returning visitors and general engagement.
      </p>

      <p>
        Google may process browser information,
        device information, online identifiers
        and approximate location information.
      </p>

      <p>
        We do not intentionally send your name,
        email address, account identifiers or
        individual recitation counts to Google Analytics.
      </p>

      <p>
        Analytics is optional and declining it
        does not prevent you from using the website.
      </p>

      <p>
        Learn more about how Google processes data:
        {" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Privacy Policy
        </a>
      </p>

      <h2>5. Cookies and Local Storage</h2>

      <p>
        Local storage is used to remember your
        login session, preferences, Tasbih progress
        and analytics consent.
      </p>

      <p>
        Optional Google Analytics cookies are
        enabled only after you accept them.
      </p>

      <p>
        You can change your analytics preferences
        at any time using the Cookie Settings button.
      </p>

      <h2>6. Third-Party Service Providers</h2>

      <p>
        Tasbih Counter uses the following services
        to operate the website:
      </p>

      <ul>
        <li>Cloudflare Pages – Website hosting.</li>
        <li>Render – Backend server hosting.</li>
        <li>MongoDB Atlas – Database storage.</li>
        <li>Google Analytics – Optional visitor analytics.</li>
      </ul>

      <p>
        These providers may process information
        as necessary to deliver their services.
      </p>

      <h2>7. Data Retention</h2>

      <p>
        Account information and saved Tasbih
        progress may be retained while your
        account remains in use.
      </p>

      <p>
        Certain user-level and event-level
        analytics data is configured for a
        two-month retention period.
        Aggregated reports may be retained longer.
      </p>

      <h2>8. Data Security</h2>

      <p>
        We take steps to protect account
        information and saved progress.
        However, no online service can guarantee
        absolute security.
      </p>

      <h2>9. Your Choices and Data Requests</h2>

      <p>
        You can accept or decline optional
        analytics cookies, change your consent
        preferences and clear locally stored
        information through your browser settings.
      </p>

      <p>
        You may also contact the developer to
        request access, correction or deletion
        of your account information and saved data.
      </p>

      <h2>10. Contact</h2>

<p>
  For privacy questions, feedback or
  account-related data requests, please
  contact the developer.
</p>

<p>
  <strong>Developer:</strong> Mohammed Sofiyan Pasha
</p>

<a
  href="https://sofiyann-codes.github.io/"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    backgroundColor: "#c9a227",
    color: "#000000",
    padding: "12px 24px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    marginTop: "10px",
    marginBottom: "20px",
    visibility: "visible",
    opacity: 1
  }}
>
  Contact Developer ↗
</a>

      <h2>11. Changes to This Policy</h2>

      <p>
        This Privacy Policy may be updated as
        the website develops. Changes will be
        published on this page with an updated date.
      </p>
    </main>
  );
}
