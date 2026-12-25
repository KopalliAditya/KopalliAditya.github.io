# Aishwarya Acharya & Aditya Kopalli's wedding website

Two screens. The first is the invitation: శ్రీరస్తు శుభమస్తు in gold maggam work, with its meaning in English beneath, a drawing of the two of them at the homam in a garden under a mandapam, with a gold Ganesha vigraham in the arch at its top, and the day, time and place. On a computer the names stand to the left of the drawing and the day and place to the right, so the drawing can be large and the whole card fits one screen. Two tall poles wrapped in marigolds, jasmine and roses stand at the left and right of the page. She kneels in a cream saree with a long jasmine braid; he wears a cream kurta with a zardozi collar and a red kanduva. The second, `gifts.html`, is the gift registry: "The causes we care about", six causes, each linking to its own donation page. Plain HTML, CSS and JS. No build step, no framework. Open `index.html` in a browser or run:

```sh
python3 -m http.server 8742   # then visit http://localhost:8742
```

When the page opens, the drawing builds once in hard cuts, timed like the painted reel it follows: the wall, the mandapam, the floor, the lamps and the fire at 0.37 s, the two of them and the banana at 1.43 s, the lotus at 2.4 s, every leaf at 3.5 s, then the words. The two poles are there from the start and sway gently from their brass feet. The fire keeps burning: three drawings of it take turns, with sparks rising, and the mango leaves and marigolds of the thoranam sway a little. Guests who have turned off animations on their phone see the finished card straight away.

## Music and night mode

The music is always on, softly, with no button. Browsers only allow sound after a tap, so it starts on the guest's first tap anywhere on the page, and it pauses when they switch away. It is mangala vaadyam, two nadaswarams and a thavil recorded at a Hindu wedding in Chennai: [wedding-music](https://freesound.org/people/xserra/sounds/320245/) by xserra on Freesound, CC BY 4.0. A 67-second part of it is softened and loops without a gap. The licence asks for a credit, which is the small line at the foot of the gift page. The file is `assets/music.m4a`. To use a different track, replace it, change `loopEnd` in `script.js` to its length, and change the credit.

The small round button in the top corner switches night mode. Until a guest picks, the site follows their phone's dark setting; after that it remembers their choice.

Once the card is finished, a few rose, jasmine and marigold petals drift down, behind the words so they never cover them. Guests who have turned off animations don't see them, or the build.

The Share button opens the phone's share sheet, or copies the link on a computer. It shares the plain link, without the guest's `?to=` name.

## Gift registry

The "Gift registry" button opens `gifts.html`, and a `?to=` greeting carries over to it and back. To change a cause, edit the `causes` list in `gifts.html`: the name, one line about it, and the link to its donation page.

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

- `index.html`: the invitation. The drawing sits between `garden:start` and `garden:end`, and the two poles between `poles:start` and `poles:end`; both are generated, so leave those blocks as they are
- `gifts.html`: the gift registry, the causes and their links, and the music credit
- `styles.css`: colours and fonts at the top (paper, clay, terracotta, ink), then the layout and the animation of the garden growing in
- `script.js`: the personal greeting, the "Add to calendar" file, Share, the music and the petals
- `theme.js`: night mode, on both pages
- `assets/fonts/`: Gelasio (a free twin of Georgia), Lato for the small labels and Mandali for the Telugu heading, all self-hosted (SIL Open Font License), so the site loads without Google
- `assets/og.jpg`: the preview image shown when the link is shared. Regenerate it if the invitation changes

The drawing and the poles are vector, so it stays sharp on any screen, 4K included. It was drawn for this site in the style of a hand-painted South Indian invitation, so no credit is needed.
