import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite の設定。基本はこのままでOK。
export default defineConfig({
  plugins: [react()],
});
