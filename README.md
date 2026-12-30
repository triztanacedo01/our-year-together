# Another year with you

A simple romantic New Year story page. Open `index.html` in a browser; there is nothing to install.

The intro is a playful six-tap file-error repair. Each click shows a message and moves the popup. Edit the messages in the `virus-messages` list in `index.html`. The ending's “Read our year again” button resets the intro and lets the story replay.

The first screen has a theme-song player linked to the Paramore audio file in `music/`. Keep that file in the folder when sharing the site.

## Personalize it in `index.html`

- Change any paragraph, heading, caption, or button text right where it appears.
- Change the recovery messages inside the hidden `loading-lines` block, including “my love.”
- Change the three numbers by editing `data-count="12"`, `data-count="238"`, and `data-count="47"`.
- Put your photos in a `photos` folder beside `index.html`, then edit each image's `src`. For example, change `photos/our-beginning.jpg` to `photos/first-date.jpg`. There are separate photo paths on all three award screens too.
- The collage has 12 ready-made photo slots (`photos/collage-01.jpg` through `photos/collage-12.jpg`). It scrolls automatically in two rows; the on-page button pauses or resumes it. Copy a `.collage-tile` block in the HTML if you want more.
- Edit the letter in the paragraph with `id="letter-text"`.

The HTML has comments beside the photo and letter areas to help you find them. The letter is behind the illustrated envelope; change its words in the `letter-text` paragraph. Keep the image files with the page when you share the folder.

The page turns use a slow fold and unfold effect. Change the `.52s` and `.95s` values in the `.fold-out` and `.fold-in` rules in `styles.css` to make the paper turn faster or slower. For example, `1.2s` makes the unfolding slower.
