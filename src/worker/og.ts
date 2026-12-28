import { html } from "hono/html";
import bold from "../react-app/fonts/JetBrainsMono-Bold.woff2?inline";
import regular from "../react-app/fonts/JetBrainsMono-Regular.woff2?inline";
import { PROFILE, PROMPT_USER } from "../react-app/profile";

const PROMPT = html`<b class="iris">${PROMPT_USER}</b>:<b>~</b>$ `;

/**
 * The link preview card as a 1200x630 page, styled like the site's neofetch section.
 * `html` escapes every value. The colors are the ones in react-app/index.css.
 */
export async function ogCard(degree: string | null, photo: string | null) {
	const rows = [
		["Role", PROFILE.role],
		["Degree", degree],
		["Skills", PROFILE.skills.join(", ")],
		["Site", PROFILE.site],
	].filter(([, value]) => value);

	const page = await html`<!doctype html>
<meta charset="UTF-8" />
<style>
	@font-face { font-family: "JetBrains Mono"; font-weight: 400; src: url("${regular}"); }
	@font-face { font-family: "JetBrains Mono"; font-weight: 700; src: url("${bold}"); }
	body { box-sizing: border-box; width: 1200px; height: 630px; margin: 0; padding: 58px 60px; background: #faf4ed; color: #575279; font: 33px/48px "JetBrains Mono"; }
	b { color: #286983; }
	h1, .iris { color: #59496f; }
	h1 { margin: 0; font-size: 66px; line-height: 76px; }
	main { display: flex; align-items: center; gap: 52px; margin: 33px 0 64px; }
	img { flex: none; width: 322px; height: 322px; border-radius: 50%; object-fit: cover; background: #f2e9e1; }
	.cursor { display: inline-block; width: 21px; height: 38px; background: #575279; vertical-align: middle; }
</style>
<div>${PROMPT}neofetch</div>
<main>
	${photo && html`<img src="${photo}" alt="" />`}
	<div>
		<h1>${PROFILE.name}</h1>
		<div>${"-".repeat(PROFILE.name.length * 2)}</div>
		${rows.map(([label, value]) => html`<div><b>${label}:</b> ${value}</div>`)}
	</div>
</main>
<div>${PROMPT}<span class="cursor"></span></div>`;

	return page.toString();
}
