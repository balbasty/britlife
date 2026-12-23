import { GOOGLE_CLIENT_ID } from '#config';
import { takeReply, validClientId } from './lib/sync/auth';

const clean = (path: string) => history.replaceState(null, '', path);
const reply = takeReply(location, clean, () => sessionStorage, Date.now());
// A real reply always loads the page afresh. One that turns up in an open page is not ours: remove it and take nothing from it.
addEventListener('hashchange', () => { takeReply(location, clean, () => sessionStorage, 0); });
let held = validClientId(GOOGLE_CLIENT_ID) ? reply : null;
/** Hands the reply over once, so that no second reference to the token stays behind. */
export function claimReply() { const r = held; held = null; return r; }
