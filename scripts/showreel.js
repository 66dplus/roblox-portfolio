// ShowReel: every item starts as a cover. Video bytes are requested only after a click.
(() => {
  const cards = document.querySelectorAll('[data-reel]');
  const dialog = document.querySelector('.reel-dialog');
  const dialogImage = dialog?.querySelector('.reel-dialog-image');
  const dialogCaption = dialog?.querySelector('.reel-dialog-caption');
  const dialogClose = dialog?.querySelector('.reel-dialog-close');

  const restoreCover = (card) => {
    const frame = card.querySelector('.reel-frame');
    const button = card.querySelector('.reel-open');
    const video = frame.querySelector('.reel-video');
    const close = frame.querySelector('.reel-close');
    if (video) {
      video.pause();
      video.querySelector('source')?.remove();
      video.removeAttribute('src');
      video.load();
      video.remove();
    }
    close?.remove();
    button.hidden = false;
    card.classList.remove('is-playing');
  };

  for (const card of cards) {
    const button = card.querySelector('.reel-open');
    if (!button) continue;

    button.addEventListener('click', () => {
      const frame = card.querySelector('.reel-frame');
      const poster = card.dataset.poster;
      const source = card.dataset.video;
      const photo = card.dataset.photo;
      const caption = card.querySelector('.reel-caption')?.textContent?.trim() || '';

      if (source) {
        // One clip at a time: all other videos are removed from the DOM.
        for (const other of document.querySelectorAll('.reel-card.is-playing')) {
          if (other !== card) restoreCover(other);
        }

        button.hidden = true;
        card.classList.add('is-playing');

        const video = document.createElement('video');
        video.className = 'reel-video';
        video.controls = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.poster = poster;
        video.setAttribute('aria-label', button.getAttribute('aria-label') || 'Showreel clip');

        const src = document.createElement('source');
        src.src = source;
        src.type = 'video/mp4';
        video.append(src);

        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'reel-close';
        close.setAttribute('aria-label', 'Back to cover');
        close.textContent = '\u00d7';
        close.addEventListener('click', () => restoreCover(card));

        video.addEventListener('ended', () => restoreCover(card));
        frame.insertBefore(video, card.querySelector('.reel-caption'));
        frame.append(close);
        video.play().catch(() => { /* controls remain available if autoplay is blocked */ });
        return;
      }

      if (photo && dialog && dialogImage && dialogCaption) {
        dialogImage.src = photo;
        dialogImage.alt = button.getAttribute('aria-label') || '';
        dialogCaption.textContent = caption;
        dialog.showModal();
      }
    });
  }

  dialogClose?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  for (const button of document.querySelectorAll('.contact-copy')) {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Select and copy';
      }
      window.setTimeout(() => { button.textContent = 'Copy'; }, 1600);
    });
  }
})();
