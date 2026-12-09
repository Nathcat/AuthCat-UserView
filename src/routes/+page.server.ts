import { authenticate_or_redirect } from "@kitty-committee/authcat-oauth-svelte";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ cookies }) => {
  return await authenticate_or_redirect(cookies);
};
