import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "letigre-run",
		compatibilityDate: "2026-07-30",
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
