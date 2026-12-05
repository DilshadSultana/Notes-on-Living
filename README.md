# A Small Journal

A quiet, personal journal website built as a static HTML/CSS/JavaScript site. It is separate from the academic portfolio.

## Pages
- `index.html` — editorial-style homepage
- `visual-journal.html` — personal photography collection
- `reading-journal.html` — books and reflections
- `little-notes.html` — short thoughts and observations

## Publish with GitHub Pages
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then Save.
4. Wait for GitHub Pages to publish the site. The URL will appear in that section.

## Add your own photographs
The coloured image panels are placeholders, not stock photographs. Replace each placeholder `<div class="image-slot ...">` in the HTML with an image, for example:

```html
<div class="image-slot feature-slot">
  <img src="images/forest-stream.jpg" alt="A stream running through a quiet forest">
</div>
```

Add the image file to an `images/` folder in this repository. Add this CSS so the photo fills its frame:

```css
.image-slot img { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }
```

For the visual journal, replace the six gallery placeholder panels with your own photographs and update their captions. Keep image files reasonably compressed (WebP or JPEG) for faster loading.

## Fonts and design
The site uses Playfair Display for headings and DM Sans for body text, with a warm parchment, olive and sage palette. Google Fonts are loaded online; system fallbacks are provided.

## Notes
This is a reconstructed starter based on the design direction discussed, not the original Manus export. The image panels are intentional placeholders until personal photographs are added.
