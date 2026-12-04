import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins:[react()],
  base:process.env.GITHUB_ACTIONS?"/futo-maps/":"/",
  server:{host:"0.0.0.0"},
  build:{target:"es2022",sourcemap:false,chunkSizeWarningLimit:1200}
});