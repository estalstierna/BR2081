import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { inkPlugin } from "./build/inkPlugin";

export default defineConfig({
  base: "./",
  plugins: [react(), inkPlugin()],
  test: { environment: "node" },
} as never);
