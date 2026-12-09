import type { PageServerLoad } from "./$types";
import { logout } from "@kitty-committee/authcat-oauth-svelte";

export const load: PageServerLoad = async ({ cookies }) => {
  return await logout(cookies);
};
