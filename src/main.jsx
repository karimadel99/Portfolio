import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App.jsx';
// Self-hosted variable fonts (Fontsource, font-display: swap). Only the axes in use:
// Fraunces with optical size, upright + italic; Inter Tight and JetBrains Mono upright.
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/inter-tight/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './index.css';

// Prerendered at build time (`vite-react-ssg build`), hydrated in the browser.
export const createRoot = ViteReactSSG({ routes });
