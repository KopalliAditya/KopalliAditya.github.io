# Aishu & Aditya's wedding website

One page, like a printed invitation: ముహూర్తం, a drawing of the two of them at the homam in a garden, and the day, time and place below. She is drawn in a Goda Devi look: a side kondai with jasmine, a parrot and a purple silk saree. He wears a maroon pancha. Plain HTML, CSS and JS. No build step, no framework. Open `index.html` in a browser or run:

```sh
python3 -m http.server 8742   # then visit http://localhost:8742
```

When the page opens, the drawing builds once. The muggu is drawn first. Then come the wall, the lamps and the fire, the two of them, the banana and the lotus, and the leaves from the floor up. The mango-leaf thoranam goes up last. The words come after the drawing. Guests who have turned off animations on their phone see the finished card straight away.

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
- `assets/fonts/`: Cormorant Garamond and Mandali, self-hosted (SIL Open Font License), so the site loads without Google
- `assets/og.jpg`: the preview image shown when the link is shared. Regenerate it if the invitation changes

The drawing is vector, so it stays sharp on any screen, 4K included. It was drawn for this site in the style of a hand-painted South Indian invitation, so no credit is needed.
