import "@fontsource-variable/archivo/wdth.css";
import "./style.css";
import { initCopy } from "./ui/copy.ts";
import { initMenu } from "./ui/menu.ts";
import { initNav } from "./ui/nav.ts";
import { finishOpening } from "./ui/opening.ts";
import { initTheme } from "./ui/theme.ts";

// Everything here adds to a page that already works without it.
initTheme();
initMenu();
initCopy();
initNav();
finishOpening();
