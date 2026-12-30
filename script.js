// ateh_portfolio — Heyclicky OS-desktop hero interactions + progressive enhancements

document.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    // 1. Scale the 1440px hero canvas smoothly on desktop/tablet viewports
    const stageHero = document.getElementById('hero');
    const stageWrap = document.getElementById('stageWrap');
    const stageCanvas = document.getElementById('stageCanvas');
    const CANVAS_W = 1440;
    const CANVAS_H = 1040;

    function updateCanvasScale() {
        if (!stageWrap || !stageCanvas) return;
        if (window.innerWidth <= 767) {
            stageWrap.style.height = 'auto';
            stageCanvas.style.setProperty('--canvas-scale', '1');
            return;
        }
        const scale = Math.min(1, Math.max(0.45, window.innerWidth / CANVAS_W));
        stageWrap.style.height = `${Math.round(CANVAS_H * scale)}px`;
        stageCanvas.style.setProperty('--canvas-scale', String(scale));
    }

    updateCanvasScale();
    window.addEventListener('resize', updateCanvasScale);

    // 2. Position & enable pointer-drag on every .dec item (distinguishes drag vs click)
    const decItems = document.querySelectorAll('.dec');
    decItems.forEach((el) => {
        const x = Number(el.getAttribute('data-x') || 0);
        const y = Number(el.getAttribute('data-y') || 0);
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;

        let offX = 0;
        let offY = 0;
        let dragState = null;
        let justMoved = false;

        el.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            try { el.setPointerCapture(e.pointerId); } catch {}
            dragState = { sx: e.clientX, sy: e.clientY, ox: offX, oy: offY, moved: false };
            el.classList.add('dec-dragging');
        });

        el.addEventListener('pointermove', (e) => {
            if (!dragState) return;
            const dx = e.clientX - dragState.sx;
            const dy = e.clientY - dragState.sy;
            if (!dragState.moved && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
                dragState.moved = true;
            }
            offX = dragState.ox + dx;
            offY = dragState.oy + dy;
            el.style.translate = `${offX}px ${offY}px`;
        });

        const endDrag = (e) => {
            if (!dragState) return;
            try { el.releasePointerCapture(e.pointerId); } catch {}
            justMoved = dragState.moved;
            dragState = null;
            el.classList.remove('dec-dragging');
        };

        el.addEventListener('pointerup', endDrag);
        el.addEventListener('pointercancel', endDrag);

        // Hover focus-fade on media windows
        const fxId = el.getAttribute('data-fx');
        if (fxId && stageHero) {
            el.addEventListener('mouseenter', () => {
                stageHero.classList.add('has-media-focus');
                el.classList.add('fx-on');
            });
            el.addEventListener('mouseleave', () => {
                stageHero.classList.remove('has-media-focus');
                el.classList.remove('fx-on');
            });
        }

        // Clickable clip or folder
        const videoSrc = el.getAttribute('data-video');
        const videoTitle = el.getAttribute('data-title') || 'clip.mp4';
        const dialogKind = el.getAttribute('data-dialog');

        const activate = () => {
            if (justMoved) { justMoved = false; return; }
            if (videoSrc) openVideoLightbox(videoSrc, videoTitle);
            else if (dialogKind) openFolderDialog(dialogKind);
        };

        if (videoSrc || dialogKind) {
            el.addEventListener('click', activate);
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activate();
                }
            });
        }
    });

    // Main showreel focus-fade
    const mainStage = document.querySelector('.stage-main-abs');
    if (mainStage && stageHero) {
        mainStage.addEventListener('mouseenter', () => {
            stageHero.classList.add('has-media-focus');
            mainStage.classList.add('fx-on');
        });
        mainStage.addEventListener('mouseleave', () => {
            stageHero.classList.remove('has-media-focus');
            mainStage.classList.remove('fx-on');
        });
    }

    // 3. "▶ play this video" cursor tracker
    const tracker = document.getElementById('playTracker');
    const playTargets = document.querySelectorAll('.play-hot, [data-video]');
    playTargets.forEach((target) => {
        target.addEventListener('mouseenter', (e) => {
            if (!tracker) return;
            tracker.hidden = false;
            tracker.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        });
        target.addEventListener('mousemove', (e) => {
            if (!tracker) return;
            tracker.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        });
        target.addEventListener('mouseleave', () => {
            if (tracker) tracker.hidden = true;
        });
    });

    // 4. Copy email button (in #contact)
    const copyBtn = document.getElementById('copyEmailBtn');
    const copyStatus = document.getElementById('copyStatus');
    let copyTimer = null;

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.getAttribute('data-email') || 'ugojichukwuladi@gmail.com';
            const setFeedback = (msg) => {
                if (copyStatus) copyStatus.textContent = msg;
                clearTimeout(copyTimer);
                copyTimer = setTimeout(() => {
                    if (copyStatus) copyStatus.textContent = '';
                }, 3000);
            };
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                    setFeedback(`Copied ${email} to clipboard`);
                } else {
                    setFeedback(`Email: ${email}`);
                }
            } catch {
                setFeedback(`Email: ${email}`);
            }
        });
    }

    // 5. Folder Quick-Jump Dialog
    const folderDialog = document.getElementById('folderDialog');
    const dialogTitle = document.getElementById('dialogTitle');
    const dialogBody = document.getElementById('dialogBody');
    const dialogCaption = document.getElementById('dialogCaption');
    const closeDialogBtn = document.getElementById('closeDialogBtn');

    function openFolderDialog(kind) {
        if (!folderDialog || !dialogBody || !dialogTitle || !dialogCaption) return;
        if (kind === 'work') {
            dialogTitle.textContent = 'selected work';
            dialogCaption.textContent = 'selected-work.app';
            dialogBody.innerHTML = `
                <a class="dlg-item" href="#mywork"><span>The films</span><span>↓</span></a>
                <a class="dlg-item" href="#campaigns"><span>Campaigns &amp; results</span><span>↓</span></a>
                <a class="dlg-item" href="#work"><span>Video edits + strategy</span><span>↓</span></a>
                <a class="dlg-item" href="#press"><span>In the press</span><span>↓</span></a>
            `;
        } else {
            dialogTitle.textContent = 'ventures';
            dialogCaption.textContent = 'ventures.app';
            dialogBody.innerHTML = `
                <a class="dlg-item" href="/ventures/"><span>All ventures</span><span>→</span></a>
                <a class="dlg-item" href="/ventures/#onscript"><span>Onscript</span><span>→</span></a>
                <a class="dlg-item" href="/ventures/#cinematic-streak"><span>Cinematic Streak</span><span>→</span></a>
                <a class="dlg-item" href="#press"><span>Press &amp; writing</span><span>↓</span></a>
            `;
        }
        dialogBody.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', closeFolderDialog);
        });
        folderDialog.hidden = false;
        document.body.style.overflow = 'hidden';
        closeDialogBtn && closeDialogBtn.focus();
    }

    function closeFolderDialog() {
        if (!folderDialog) return;
        folderDialog.hidden = true;
        document.body.style.overflow = '';
    }

    closeDialogBtn && closeDialogBtn.addEventListener('click', closeFolderDialog);
    folderDialog && folderDialog.addEventListener('click', (e) => {
        if (e.target === folderDialog) closeFolderDialog();
    });

    // 6. Fullscreen Mac Video Lightbox
    const modal = document.getElementById('videoModal');
    const frame = document.getElementById('videoFrame');
    const openBtn = document.getElementById('openVideo');
    const closeBtn = document.getElementById('closeVideo');
    const closeBtnX = document.getElementById('closeVideoX');
    const modalTitle = document.getElementById('videoModalTitle');
    const modalCaption = document.getElementById('videoModalCaption');
    let lastFocused = null;

    function openVideoLightbox(src, title) {
        if (!modal || !frame) return;
        lastFocused = document.activeElement;
        frame.innerHTML = '';
        if (modalTitle) modalTitle.textContent = title;
        if (modalCaption) modalCaption.textContent = title;

        const vid = document.createElement('video');
        vid.src = src;
        vid.controls = true;
        vid.autoplay = true;
        vid.playsInline = true;
        vid.preload = 'metadata';
        frame.appendChild(vid);

        modal.hidden = false;
        vid.play().catch(() => {});
        document.body.style.overflow = 'hidden';
        closeBtn && closeBtn.focus();
    }

    function closeVideoLightbox() {
        if (!modal || !frame) return;
        modal.hidden = true;
        frame.innerHTML = '';
        document.body.style.overflow = '';
        lastFocused && lastFocused.focus();
    }

    openBtn && openBtn.addEventListener('click', () => {
        const src = openBtn.getAttribute('data-src') || '/assets/intro.mp4';
        const title = openBtn.getAttribute('data-title') || 'showreel.mp4';
        openVideoLightbox(src, title);
    });
    closeBtn && closeBtn.addEventListener('click', closeVideoLightbox);
    closeBtnX && closeBtnX.addEventListener('click', closeVideoLightbox);
    modal && modal.addEventListener('click', (e) => {
        if (e.target === modal) closeVideoLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && !modal.hidden) closeVideoLightbox();
            if (folderDialog && !folderDialog.hidden) closeFolderDialog();
        }
    });
    // 6b. Hero windows that carry sound: silent while they loop, audible on hover.
    //     Browsers only allow autoplay while muted, so the film starts muted and
    //     is unmuted on the hover itself, which counts as a user gesture.
    document.querySelectorAll('video[data-hover-sound]').forEach((v) => {
        const win = v.closest('.mw') || v;
        win.addEventListener('mouseenter', () => {
            v.muted = false;
            v.volume = 1;
            v.play().catch(() => {});
        });
        win.addEventListener('mouseleave', () => { v.muted = true; });
    });

    // 7. Selected work video wall: every film plays by itself while it is on screen,
    //    and opens fullscreen on click. Tiles keep preload="none", so nothing is
    //    fetched until the wall is actually scrolled to.
    const wallTiles = document.querySelectorAll('.wall-tile[data-video], .cs_film[data-video]');
    const inView = 'IntersectionObserver' in window
        ? new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const v = entry.target.querySelector('video');
                if (!v) return;
                if (entry.isIntersecting) v.play().catch(() => {});
                else v.pause();
            });
        }, { threshold: 0.4 })
        : null;

    wallTiles.forEach((tile) => {
        const v = tile.querySelector('video');
        if (inView) inView.observe(tile);
        else if (v) v.play().catch(() => {});
        tile.addEventListener('click', () => {
            openVideoLightbox(tile.getAttribute('data-video'), tile.getAttribute('data-title') || 'film.mp4');
        });
    });

    // The mobile campaign row used to be scroll-jacked: scrolling down slid
    // the cards sideways. Ateh asked for it gone -- the three cards simply
    // stack at 767px now, which needs no script at all.
});

/* ---- Campaign tally -------------------------------------------------
   The final figures are already in the HTML. This only animates them, and
   it only blanks an element to 0 at the moment it starts counting -- so a
   reader who never triggers the observer, has JS off, has asked for less
   motion, or lands mid-section still sees the real number. Shipping zeros
   and filling them in later put "0 views, 0 campaigns" on Ateh's screen.
   ------------------------------------------------------------------- */
(function () {
    var row = document.getElementById('tally');
    if (!row) return;

    var nums = row.querySelectorAll('.tally_num');
    if (!nums.length) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;

    var fmt = function (n) { return n.toLocaleString('en-US'); };

    var run = function () {
        var DUR = 1400;
        for (var i = 0; i < nums.length; i++) {
            (function (el) {
                var to = parseInt(el.dataset.to, 10);
                if (!isFinite(to)) return;
                var suffix = el.dataset.suffix || '';
                var prefix = el.dataset.prefix || '';
                var final = el.textContent;
                var t0 = null;
                var step = function (t) {
                    if (t0 === null) t0 = t;
                    var k = Math.min((t - t0) / DUR, 1);
                    var eased = 1 - Math.pow(1 - k, 3);   // ease-out: it lands, not stops
                    var now = to * eased;
                    // Count the view total in the same readable full-number
                    // format as the 22K visits tile, then settle on 1M+.
                    var mid = fmt(Math.round(now));
                    el.textContent = (k === 1) ? (el.dataset.display || final) : prefix + mid + suffix;
                    if (k < 1) window.requestAnimationFrame(step);
                };
                window.requestAnimationFrame(step);
            })(nums[i]);
        }
    };

    var seen = false;
    var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting && !seen) {
                seen = true;
                io.disconnect();
                run();
            }
        }
    }, { threshold: 0.1 });

    // The real numbers stay on screen until the animation actually starts.
    // Nothing is ever blanked in advance, so there is no path on which a
    // reader is left looking at "0 views, 0 campaigns" -- which is exactly
    // what Ateh saw when this shipped zeros and waited for the observer.
    io.observe(row);
})();

/* Case-study stats: animate each figure when it enters view, matching the homepage
   tally. Every real value is already in the HTML -- the script only animates it, so
   with JS off, reduced motion on, or the observer never firing, the reader still sees
   the true number and never a zero. */
(function () {
    var figures = document.querySelectorAll('[data-count-up] [data-to]');
    if (!figures.length || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var fmt = function (n) { return n.toLocaleString('en-US'); };

    Array.prototype.forEach.call(figures, function (figure) {
        var to = parseInt(figure.dataset.to, 10);
        if (!isFinite(to)) return;
        var final = figure.textContent;
        var suffix = figure.dataset.suffix || '';
        var seen = false;
        var io = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (!entries[i].isIntersecting || seen) continue;
                seen = true;
                io.disconnect();
                var start = null;
                var step = function (time) {
                    if (start === null) start = time;
                    var k = Math.min((time - start) / 1400, 1);
                    var eased = 1 - Math.pow(1 - k, 3);
                    figure.textContent = k === 1 ? final : fmt(Math.round(to * eased)) + suffix;
                    if (k < 1) window.requestAnimationFrame(step);
                };
                window.requestAnimationFrame(step);
            }
        }, { threshold: 0.1 });
        io.observe(figure.closest('[data-count-up]') || figure);
    });
})();

/* Close the mobile secondary-nav menu after choosing a destination. */
document.querySelectorAll('.nav_more_menu a').forEach(function (link) {
    link.addEventListener('click', function () {
        var menu = link.closest('.nav_more');
        if (menu) menu.open = false;
    });
});
