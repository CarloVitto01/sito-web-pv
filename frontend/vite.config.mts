import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Mantiene il prefisso REACT_APP_ per le variabili d'ambiente (invece del default VITE_ di Vite),
// cosi' i vari .env* esistenti non vanno rinominati.
export default defineConfig({
  plugins: [react()],
  envPrefix: "REACT_APP_",
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      // Inoltra le chiamate /api al backend LOCALE (cd backend && mvn spring-boot:run, porta 8080),
      // che usa il database locale: in sviluppo non si toccano i dati veri.
      // Per provare contro la produzione (sconsigliato): API_PROXY_TARGET=https://api.photoandvision.it npm run dev
      "/api": {
        target: process.env.API_PROXY_TARGET ?? "http://localhost:8080",
        changeOrigin: true,
        secure: true,
        // Senza Origin, Spring non la considera una richiesta cross-origin e la lascia passare
        // (serve anche quando il target è la produzione, la cui whitelist CORS non include localhost).
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            proxyReq.removeHeader("origin");
            proxyReq.removeHeader("referer");
          });
        },
      },
    },
  },
  build: {
    outDir: "build",
  },
});
