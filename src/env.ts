import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_CLIENT_ID: { public: true },
  CLIENT_SECRET: {},
});
