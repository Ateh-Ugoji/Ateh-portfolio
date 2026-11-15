// ateh_portfolio — minimal, progressive: page works fully with JS disabled
// (without JS the video thumbnail poster still shows, with the TikTok link in the caption).

document.addEventListener('DOMContentLoaded', () => {
    // Footer year
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    // Video modal — Z Fellows-style lightbox around the intro video.
    const modal = document.getElementById('videoModal');
    const frame = document.getElementById('videoFrame');
    const openBtn = document.getElementById('openVideo');
    const closeBtn = document.getElementById('closeVideo');
    let lastFocused = null;

    function openModal() {
        if (!modal || !frame || !openBtn) return;
        lastFocused = document.activeElement;
        // Lazy-build the player only on click (no video bytes fetched before play).
        const src = openBtn.getAttribute('data-src');
        if (/\.(mp4|webm|ogv|ogg)(\?.*)?$/i.test(src)) {
            const vid = document.createElement('video');
            vid.src = src;
            vid.controls = true;
            vid.autoplay = true;
            vid.playsInline = true;
            vid.preload = 'metadata';
            // No poster: the player opens on the video's own first frame (the beginning).
            frame.appendChild(vid);
        } else {
            frame.innerHTML =
                '<iframe src="' + src + '" allow="autoplay; fullscreen; picture-in-picture" ' +
                'allowfullscreen title="Ateh Ugoji — video"></iframe>';
        }
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        closeBtn && closeBtn.focus();
    }

    function closeModal() {
        if (!modal || !frame) return;
        modal.hidden = true;
        frame.innerHTML = ''; // stop playback
        document.body.style.overflow = '';
        lastFocused && lastFocused.focus();
    }

    openBtn && openBtn.addEventListener('click', openModal);
    closeBtn && closeBtn.addEventListener('click', closeModal);
    modal && modal.addEventListener('click', (e) => {
        if (e.target && e.target.hasAttribute('data-close')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });
});
