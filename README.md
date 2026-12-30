# Another year with you

A romantic New Year story page. Open `index.html` in a browser; there is nothing to install.

The story starts with a six-tap moving file-error popup, then a memory recovery, theme song player, photo memories, moving collage, awards, letter, question, and fireworks ending.

## Personalize it in `index.html`

- Change any paragraph, heading, caption, or button text where it appears.
- Change the recovery messages in the hidden `loading-lines` block.
- Change the three animated numbers in the `data-count` attributes: dates, food photos, and "k fine" / "limot nako baby" moments.
- Change photo paths in each image `src`. The four memory photos are portrait-cropped on phones.
- The collage has 12 slots (`photos/collage-01.jpg` through `photos/collage-12.jpg`). It scrolls in two rows and has a pause button. Copy a `.collage-tile` block in the HTML to add more photos.
- Change the letter in the paragraph with `id="letter-text"`.

The theme song player is on the page after the recovery animation. It uses the audio file in the `music` folder and keeps playing between pages. Keep the `music` folder and all photo files with the site when you share it.

The paper page turns use the `.fold-out` and `.fold-in` animation rules in `styles.css`.
