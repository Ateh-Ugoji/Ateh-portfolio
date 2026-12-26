/* Resources unlock gate.

   Four steps: paste the post -> follow -> email -> files. Progress is kept in
   localStorage so a visitor who follows, leaves and comes back does not start
   over.

   Step 1 is not security -- it is the point. Making people fetch the link of
   the post they came from sends them back to that post, and that traffic is
   what lifts the post. Ateh asked for it for exactly that reason.

   The whole gate is honour-system, deliberately. X has no free way to verify a
   follow or a click, so anything stricter would be theatre that punishes
   honest people. The files are worth more in circulation than behind a lock,
   which is why step 3 keeps a visible skip.

   EMAIL: addresses go to FormSubmit, which needs no account and no API key --
   you post to its /ajax/<address> endpoint and it forwards to that inbox.
   Picked for that reason: everything here runs at zero cost.

   Two things to know about it. The address sits in ENDPOINT below, in public
   HTML; that is not a new exposure, because the same address is already a
   mailto link in the footer of every page, but FormSubmit also hands out a
   random alias once the form is confirmed, and swapping ENDPOINT to the alias
   is the better end state. Second, the form is dormant until the FIRST
   submission triggers a confirmation email to that inbox and someone clicks
   the link in it. Submissions before confirmation are held, not lost.

   If ENDPOINT is ever set back to null, the form falls back to opening a
   pre-written email, which still works with no third party at all. */

(() => {
    'use strict';

    const MAILTO = 'ugojichukwuladi@gmail.com';
    // FormSubmit's AJAX path. Swap for the random alias once the form is
    // confirmed, so the address is not sitting in public HTML.
    const ENDPOINT = 'https://formsubmit.co/ajax/' + MAILTO;
    const HANDLE = 'AtehOfficial';
    // ONE link for everything -- a Drive folder or a single zip holding all
    // three packs. Ateh asked for one link, not three buttons: three downloads
    // meant three places to dead-end, and before the files existed every one
    // of them sent the reader somewhere with nothing in it.
    // While this is empty NO button is shown at all. Never render a download
    // control that has nowhere to go; that is the loop this replaced.
    const BUNDLE = '';
    const KEY = 'atehResources';
    const LAST = 4;
    // Bump when the steps change. Saved progress from an older shape is
    // dropped rather than resumed: a three-step visit used to restore straight
    // onto the unlocked step of the four-step flow, so the reader arrived at
    // "you're in" having done nothing.
    const VERSION = 2;

    const $ = (id) => document.getElementById(id);
    const steps = [$('step1'), $('step2'), $('step3'), $('step4')];
    if (!steps[0]) return;

    const dots = Array.from(document.querySelectorAll('.res_dots i'));
    let state = {};
    try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { state = {}; }
    if (state.v !== VERSION) { state = { v: VERSION }; }
    const save = () => {
        state.v = VERSION;
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
    };

    /* --- the one download ------------------------------------------------ */
    // Shown only on the last step, and only when BUNDLE actually points
    // somewhere. With no link there is no button -- just a line saying what
    // happens next, so the reader is never sent to an empty section.
    const setUnlocked = (on) => {
        const btn = $('bundle');
        const pending = $('bundlePending');
        const byMail = $('bundleByMail');
        const ready = BUNDLE.trim() !== '';
        if (btn) {
            if (ready) btn.href = BUNDLE;
            btn.hidden = !(on && ready);
        }
        if (pending) pending.hidden = !(on && !ready);
        // Only promise an inbox delivery to someone who actually left an
        // address. Saying "your email is in" to a reader who skipped the step
        // is simply false, and they notice.
        if (byMail) byMail.hidden = !(on && !ready && !!state.email);
    };

    /* --- step switching -------------------------------------------------- */
    const show = (n, scroll) => {
        steps.forEach((el, i) => el.classList.toggle('res_step-on', i === n - 1));
        dots.forEach((d, i) => {
            d.classList.toggle('on', i === n - 1);
            d.classList.toggle('done', i < n - 1);
        });
        state.step = n;
        save();
        setUnlocked(n === LAST);
        if (scroll) {
            const top = document.querySelector('.res_gate').getBoundingClientRect().top;
            window.scrollBy({ top: top - 90, behavior: 'smooth' });
        }
    };

    /* --- step 1: the post ------------------------------------------------ */
    const postField = $('post');
    const msg1 = $('msg1');

    // Matches a status link on x.com or twitter.com belonging to HANDLE.
    const POST_RX = new RegExp(
        '^(?:https?://)?(?:www\\.|mobile\\.)?(?:x|twitter)\\.com/' +
        HANDLE + '/status(?:es)?/(\\d{5,25})', 'i'
    );

    const failPost = (text) => {
        msg1.textContent = text;
        msg1.className = 'res_msg res_msg-err';
        postField.classList.add('res_input-bad');
    };

    const checkPost = () => {
        const value = postField.value.trim();
        postField.classList.remove('res_input-bad');

        if (!value) { failPost('Paste the link to one of my posts first.'); return; }

        if (!POST_RX.test(value)) {
            // Name the mistake rather than repeat the same error at them.
            const other = value.match(/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status/i);
            failPost(other
                ? 'That post is by @' + other[1] + '. Paste one of mine — @' + HANDLE + '.'
                : "That isn't a link to a post on X. It should look like x.com/" + HANDLE + '/status/…');
            return;
        }

        state.post = value.split('?')[0].replace(/^(?!https?:\/\/)/, 'https://');
        save();
        msg1.textContent = '';
        msg1.className = 'res_msg';
        show(2, true);
    };

    $('next1').addEventListener('click', checkPost);
    postField.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); checkPost(); } });
    // A correct paste should just go through; no reason to make them click too.
    postField.addEventListener('paste', () => setTimeout(() => {
        if (POST_RX.test(postField.value.trim())) checkPost();
    }, 40));

    /* --- step 2: the follow ---------------------------------------------- */
    const tickWrap = $('tickWrap');
    const followed = $('followed');
    const hint1 = $('hint1');

    const enableTick = () => {
        tickWrap.classList.remove('res_tick-off');
        followed.disabled = false;
        if (!state.followed) hint1.textContent = 'Welcome back. Tick the box once you have followed.';
    };

    let leftAt = 0;
    $('followBtn').addEventListener('click', () => {
        leftAt = Date.now();
        state.clicked = true;
        save();
        hint1.textContent = 'Follow on X, then come back to this tab.';
        // If the new tab never took focus (popup blocked, or it opened behind),
        // do not strand them: open the tick anyway after a moment.
        setTimeout(() => { if (document.visibilityState === 'visible') enableTick(); }, 4000);
    });

    const cameBack = () => { if (leftAt && Date.now() - leftAt > 1200) enableTick(); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) cameBack(); });
    window.addEventListener('focus', cameBack);

    followed.addEventListener('change', (e) => {
        const on = e.target.checked;
        tickWrap.classList.toggle('res_tick-on', on);
        $('next2').disabled = !on;
        state.followed = on;
        save();
        hint1.textContent = on ? 'Thanks for the follow.' : 'Tick the box once you have followed.';
    });

    $('next2').addEventListener('click', () => { if (state.followed) show(3, true); });

    /* --- step 3: the email ----------------------------------------------- */
    const emailField = $('email');
    const msg3 = $('msg3');
    const next3 = $('next3');

    // Deliberately loose: a regex cannot decide whether an address is real, and
    // a strict one mostly rejects valid addresses. This catches typos only.
    const looksLikeEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    const failEmail = (text) => {
        msg3.textContent = text;
        msg3.className = 'res_msg res_msg-err';
        emailField.classList.add('res_input-bad');
    };

    $('emailForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const value = emailField.value.trim();
        emailField.classList.remove('res_input-bad');

        if (!value) { failEmail('Pop your email in first, or skip below.'); return; }
        if (!looksLikeEmail(value)) { failEmail('That does not look like an email address. Check it over?'); return; }

        // Honeypot: a real person never sees this field, so anything in it is
        // a bot. Let it think it succeeded rather than telling it why it failed.
        const honey = document.getElementById('company');
        if (honey && honey.value) { show(LAST, true); return; }

        state.email = value;
        save();

        if (!ENDPOINT) {
            // No form service wired yet: hand them a pre-written email instead.
            const subject = encodeURIComponent('Send me the resource packs');
            const body = encodeURIComponent(
                'Hi Ateh,\n\nAdd me to the list for new packs and breakdowns.\n\nEmail: ' + value + '\n\nThanks,\n'
            );
            window.location.href = 'mailto:' + MAILTO + '?subject=' + subject + '&body=' + body;
            msg3.textContent = 'Your mail app should be opening — send that and you are on the list.';
            msg3.className = 'res_msg res_msg-ok';
            setTimeout(() => show(LAST, true), 1200);
            return;
        }

        next3.disabled = true;
        next3.textContent = 'Sending…';
        msg3.textContent = '';
        msg3.className = 'res_msg';

        try {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: value,
                    post: state.post || '',
                    source: 'ateh.com/resources',
                    _subject: 'New resources sign-up: ' + value,
                    // reCAPTCHA cannot run on an AJAX post, so it has to be off
                    // here; the honeypot below is what catches bots instead.
                    _captcha: 'false',
                    _honey: (document.getElementById('company') || {}).value || ''
                })
            });
            // FormSubmit answers 200 with {"success":"false"} when the form is
            // not confirmed yet, so res.ok alone would report a silent failure
            // as a success. It holds those submissions until someone clicks the
            // activation link, so the visitor is fine either way -- but do not
            // record a send that did not happen.
            if (!res.ok) throw new Error('HTTP ' + res.status);
            let body = {};
            try { body = await res.json(); } catch (e) { /* not JSON */ }
            state.sent = String(body.success) === 'true';
            save();
            show(LAST, true);
        } catch (err) {
            // Never lose the visitor over a network error -- they did their part.
            failEmail('That did not send, but you are through anyway. Files are below.');
            setTimeout(() => show(LAST, true), 1400);
        } finally {
            next3.disabled = false;
            next3.textContent = 'Unlock the resources';
        }
    });

    $('skip3').addEventListener('click', () => { state.skipped = true; save(); show(LAST, true); });

    const restart = $('restart');
    if (restart) {
        restart.addEventListener('click', () => {
            try { localStorage.removeItem(KEY); } catch (e) { /* private mode */ }
            state = { v: VERSION };
            postField.value = '';
            emailField.value = '';
            msg1.textContent = ''; msg1.className = 'res_msg';
            msg3.textContent = ''; msg3.className = 'res_msg';
            followed.checked = false;
            followed.disabled = true;
            tickWrap.classList.add('res_tick-off');
            tickWrap.classList.remove('res_tick-on');
            $('next2').disabled = true;
            hint1.textContent = 'Tap follow first, then come back here.';
            leftAt = 0;
            show(1, true);
        });
    }

    document.querySelectorAll('[data-step]').forEach((b) => {
        b.addEventListener('click', () => show(Number(b.dataset.step), true));
    });

    /* --- restore ---------------------------------------------------------- */
    if (state.post) postField.value = state.post;
    if (state.clicked) enableTick();
    if (state.followed) {
        followed.checked = true;
        followed.disabled = false;
        tickWrap.classList.remove('res_tick-off');
        tickWrap.classList.add('res_tick-on');
        $('next2').disabled = false;
        hint1.textContent = 'Thanks for the follow.';
    }
    if (state.email) emailField.value = state.email;

    let start = 1;
    if (state.email || state.skipped) start = LAST;
    else if (state.followed) start = 3;
    else if (state.post) start = 2;
    show(start, false);
})();
