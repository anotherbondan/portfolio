import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { colorThemes, colorThemeStorageKey } from "@/lib/color-theme";
import styles from "./startup-splash.module.css";

// Embed the shared SVG so the short splash can show the logo on a cold load.
const logo = readFileSync(join(process.cwd(), "public", "logo.svg"), "base64");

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

  const dismiss = () => root.removeAttribute("data-portfolio-loading");
  window.addEventListener("pagehide", dismiss, { once: true });
  document.addEventListener("focusin", dismiss, { once: true });
  root.setAttribute("data-portfolio-loading", "active");
  // Also dismiss when reduced-motion styles disable the CSS fade.
  requestAnimationFrame(() => setTimeout(dismiss, 400));
})();`;

export default function StartupSplash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      <div
        aria-hidden="true"
        className={`${styles.splash} fixed inset-0 z-[175] grid place-items-center overflow-auto bg-background px-6 py-4 text-foreground`}
      >
        <div className="relative grid justify-items-center gap-4 text-center">
          <Image
            src={`data:image/svg+xml;base64,${logo}`}
            alt=""
            width={73}
            height={74}
            loading="eager"
            className="h-auto w-[clamp(3.25rem,12vw,5.8rem)]"
          />
          <div className={styles.track} />
        </div>
      </div>
    </>
  );
}
