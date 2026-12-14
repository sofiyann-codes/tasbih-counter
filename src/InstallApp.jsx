import { useEffect, useState } from "react";
import { Download } from "lucide-react";

export default function InstallApp() {
  const [installPrompt, setInstallPrompt] = useState(null);

  const [isInstalled, setIsInstalled] = useState(
    () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
  );

  const isIOS =
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" &&
      navigator.maxTouchPoints > 1);

  useEffect(() => {
    function handleBeforeInstallPrompt(event) {
      event.preventDefault();
      setInstallPrompt(event);
    }

    function handleAppInstalled() {
      setIsInstalled(true);
      setInstallPrompt(null);
    }

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt
    );

    window.addEventListener(
      "appinstalled",
      handleAppInstalled
    );

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );

      window.removeEventListener(
        "appinstalled",
        handleAppInstalled
      );
    };
  }, []);

  async function handleInstall() {
    if (installPrompt) {
      try {
        await installPrompt.prompt();

        const result = await installPrompt.userChoice;

        if (result.outcome === "accepted") {
          setIsInstalled(true);
        }
      } catch (error) {
        console.error("Installation failed:", error);
      } finally {
        setInstallPrompt(null);
      }

      return;
    }

    if (isIOS) {
      window.alert(
        "To install Tasbih Counter:\n\n" +
        "1. Open this website in Safari.\n" +
        "2. Tap the Share button.\n" +
        "3. Select Add to Home Screen.\n" +
        "4. Tap Add."
      );

      return;
    }

    window.alert(
      "Open your browser menu and look for " +
      "'Install app' or 'Add to Home Screen'."
    );
  }

  if (isInstalled) return null;

  return (
    <button
      type="button"
      className="action-button install-app-button"
      onClick={handleInstall}
      title="Install Tasbih Counter"
    >
      <Download size={17} />
      Install App
    </button>
  );
}