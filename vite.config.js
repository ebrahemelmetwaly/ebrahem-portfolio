import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// إعدادات Vite الأساسية فقط
export default defineConfig({
  plugins: [react()],
  // النشر على Netlify يكون من جذر الدومين
  base: "/",
});
