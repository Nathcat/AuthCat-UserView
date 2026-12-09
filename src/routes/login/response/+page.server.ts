import type { PageServerLoad } from "./$types";
import { oauth_response_handler } from "@kitty-committee/authcat-oauth-svelte";

export const load: PageServerLoad = async ({ cookies, url }) => {
  return await oauth_response_handler(url, cookies);
};
