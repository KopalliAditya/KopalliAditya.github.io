# Aishwarya Acharya & Aditya Kopalli's wedding website

Two screens. The first is the invitation: ముహూర్తం, a drawing of the two of them at the homam in a garden, and the day, time and place. She kneels in a cream saree with a long jasmine braid; he wears a cream kurta with a pink kanduva. The second is a short gift directory: six causes, each linking to its own donation page. Plain HTML, CSS and JS. No build step, no framework. Open `index.html` in a browser or run:

```sh
python3 -m http.server 8742   # then visit http://localhost:8742
```

When the page opens, the drawing builds once in hard cuts, timed like the painted reel it follows: the wall, the floor, the lamps and the fire at 0.37 s, the two of them and the banana at 1.43 s, the lotus at 2.4 s, every leaf at 3.5 s, then the words. The fire keeps burning: three drawings of it take turns, with sparks rising. Guests who have turned off animations on their phone see the finished card straight away.

## Gifts

The "Gifts" button, or a link ending in `#gifts`, opens the list of causes. To change one, edit the `causes` list in `index.html`: the name, one line about it, and the link to its donation page.

## Personal links

Add `?to=` and a name to the link, and the invitation opens with "Dear Lakshmi Aunty,":

```
https://your-site/?to=Lakshmi%20Aunty
https://your-site/?to=Ravi%20%26%20Priya
```

Use `%20` for a space and `%26` for `&`. Names are cut at 40 characters.

The site is set to `noindex`, so Google won't list it. Guests get there from the link you send. To change that, delete the `robots` meta tag in `index.html`.

## Hosting

Pick one. All three are free and give you HTTPS.

- **Netlify Drop** (fastest, no account setup beyond sign-in): go to app.netlify.com/drop and drag this folder in. You get a live URL in seconds.
- **Cloudflare Pages** or **Netlify from GitHub**: push this folder to a repo and connect it. Every push redeploys.
- **GitHub Pages**: push to a repo on your personal account (`KopalliAditya`), then go to Settings → Pages → Deploy from branch `main`. On the free plan the repo has to be public, so anyone with the repo link can read the page source.

A custom domain such as `aishuandaditya.com` costs ~$10–12 a year from Cloudflare or Namecheap. Once you have a final URL, change the `og:image` meta tag to the full address, for example `https://aishuandaditya.com/assets/og.jpg`. WhatsApp only shows the preview image for full URLs.

## Files

- `index.html`: the words. The drawing sits between `garden:start` and `garden:end`; it is generated, so leave that block as it is
- `styles.css`: colours and fonts at the top (paper, clay, terracotta, ink), then the layout and the animation of the garden growing in
- `script.js`: the personal greeting and the "Add to calendar" file
- `assets/fonts/`: Gelasio (a free twin of Georgia), Lato for the small labels and Mandali for Telugu, self-hosted (SIL Open Font License), so the site loads without Google
- `assets/og.jpg`: the preview image shown when the link is shared. Regenerate it if the invitation changes

The drawing is vector, so it stays sharp on any screen, 4K included. It was drawn for this site in the style of a hand-painted South Indian invitation, so no credit is needed.
