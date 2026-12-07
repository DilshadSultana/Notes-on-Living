(() => {
  const content = window.journalContent || { photographs: [], books: [], notes: [] };

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function emptyState(parent, message, detail) {
    const box = element('div', 'empty-collection');
    box.append(element('span', 'empty-mark', '—'));
    box.append(element('p', '', message));
    if (detail) box.append(element('small', '', detail));
    parent.append(box);
  }

  function renderPhotographs() {
    const grid = document.getElementById('photo-grid');
    if (!grid) return;
    if (!content.photographs || content.photographs.length === 0) {
      emptyState(grid, 'Your photographs will find their place here.', 'Add images you own and your own short reflections in content.js.');
      return;
    }

    content.photographs.forEach((photo) => {
      const figure = element('figure', 'photo-entry');
      const image = element('img', 'photo-image');
      image.src = photo.src;
      image.alt = photo.alt || photo.title || 'A photograph from my visual journal';
      image.loading = 'lazy';
      image.decoding = 'async';
      figure.append(image);

      const caption = element('figcaption', 'photo-caption');
      const meta = [photo.date, photo.location].filter(Boolean).join(' · ');
      caption.append(element('span', '', meta || 'FROM THE VISUAL JOURNAL'));
      figure.append(caption);
      if (photo.title) figure.append(element('h3', 'photo-title', photo.title));
      if (photo.caption) figure.append(element('p', 'photo-reflection', photo.caption));
      grid.append(figure);
    });
  }

  function renderBooks() {
    const list = document.getElementById('book-list');
    if (!list) return;
    if (!content.books || content.books.length === 0) {
      emptyState(list, 'A shelf waiting for its first story.', 'Add a book and your own reflection in content.js.');
      return;
    }

    content.books.forEach((book) => {
      const entry = element('article', 'book-entry');
      if (book.cover) {
        const cover = element('img', 'book-cover');
        cover.src = book.cover;
        cover.alt = book.coverAlt || `Cover of ${book.title}`;
        cover.loading = 'lazy';
        entry.append(cover);
      } else {
        const cover = element('div', 'book-cover book-placeholder', 'A book\nremembered');
        cover.setAttribute('aria-hidden', 'true');
        entry.append(cover);
      }
      const details = element('div', 'book-details');
      details.append(element('h3', '', book.title || 'Untitled'));
      if (book.author) details.append(element('p', 'book-author', `by ${book.author}`));
      if (book.reflection) details.append(element('p', 'book-reflection', book.reflection));
      entry.append(details);
      if (book.rating !== undefined && book.rating !== null && book.rating !== '') {
        const rating = element('span', 'book-rating', `${book.rating} / 5`);
        rating.setAttribute('aria-label', `Rating: ${book.rating} out of 5`);
        entry.append(rating);
      }
      list.append(entry);
    });
  }

  function renderNotes() {
    const list = document.getElementById('notes-list');
    if (!list) return;
    if (!content.notes || content.notes.length === 0) {
      emptyState(list, 'A quiet page, ready for a thought.', 'Add your own short notes or poems in content.js.');
      return;
    }

    [...content.notes]
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
      .forEach((note) => {
        const entry = element('article', 'note-entry');
        const time = element('time', 'note-date', note.date || '');
        if (note.date) time.dateTime = note.date;
        entry.append(time);
        entry.append(element('p', 'note-text', note.text || ''));
        list.append(entry);
      });
  }

  renderPhotographs();
  renderBooks();
  renderNotes();
  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
