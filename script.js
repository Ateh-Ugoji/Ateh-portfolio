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
    const wallTiles = document.querySelectorAll('.wall-tile[data-video]');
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
});
