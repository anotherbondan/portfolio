import Image from "next/image";
import { colorThemes, colorThemeStorageKey } from "@/lib/color-theme";
import styles from "./startup-splash.module.css";

// Show the splash before the home page first paints.
const bootstrap = `(() => {
  if (location.pathname !== "/") return;

  const root = document.documentElement;
  try {
    const palette = localStorage.getItem(${JSON.stringify(colorThemeStorageKey)});
    if (${JSON.stringify(colorThemes)}.includes(palette)) {
      root.setAttribute("data-theme-color", palette);
    }
  } catch {}

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const finish = (fade) => {
    listeners.abort();
    clearTimeout(timeout);
    if (fade) root.setAttribute("data-portfolio-loading", "ready");
    else root.removeAttribute("data-portfolio-loading");
  };

  const timeout = setTimeout(() => finish(false), 2000);
  window.addEventListener("portfolio:hero-ready", () => finish(true), options);
  window.addEventListener("pagehide", () => finish(false), options);
  document.addEventListener("focusin", () => finish(false), options);
  root.setAttribute("data-portfolio-loading", "active");
})();`;

export default function StartupSplash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      <div
        className={`${styles.splash} fixed inset-0 z-[175] grid place-items-center overflow-auto bg-background px-6 py-4 text-foreground`}
      >
        <div className="relative grid justify-items-center gap-4 text-center">
          <Image
            src="/logo.svg"
            alt=""
            width={73}
            height={74}
            loading="eager"
            className="h-auto w-[clamp(3.25rem,12vw,5.8rem)]"
          />
          <div className={styles.track} aria-hidden="true" />
        </div>
      </div>
    </>
  );
}
