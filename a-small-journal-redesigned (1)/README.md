# A Small Journal

A minimal, static personal journal built with plain HTML, CSS, and JavaScript.

## Homepage direction

The homepage now leads with a coherent photo story: a tree-lined path, a view up through a canopy, and a closer moment beneath the leaves. The three photographs were selected from the uploaded collection for a shared green, everyday-outdoors mood. The page uses a light blush-beige palette with muted clay-rose accents; the photographs remain natural and slightly softened.

The original 19 uploaded photographs and the homepage concept image remain in the project. The original sideways path photo is preserved; `images/journal-photo-09-landscape.jpeg` is a rotated display copy used for the landscape hero.

## Add your own entries

The visual journal currently contains three selected photographs with descriptive alt text. Add photographs you own to the `photographs` array in `content.js`; optional fields include `title`, `caption`, `date`, and `location`. The books and notes collections remain empty until you add your own entries. No book reviews, captions, or life lessons have been invented.

## Preview locally

Run `python3 -m http.server 3000` in this folder and open `http://localhost:3000`.

## Publish on GitHub Pages

Upload the contents of this folder to the root of your repository, then choose Settings → Pages → Deploy from a branch → main → /(root).
