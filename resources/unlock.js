/* Resources unlock gate.
   Three steps: follow -> email -> files. Progress is kept in localStorage so a
   visitor who follows, leaves and comes back does not start over.

   This is an honour-system gate, deliberately. X has no free way to verify a
   follow, so anything stricter would just be theatre that punishes honest
   people. The files are worth more in circulation than behind a real lock.

   EMAIL: set ENDPOINT to a form service URL (Formspree, Getform, Basin and
   Buttondown all take the same POST shape) and addresses are collected there.
   While it is null the form opens a pre-written email instead, which needs no
   account and no third party -- it works today, it just converts worse. */

(() => {
    'use strict';

    const ENDPOINT = null; // e.g. 'https://formspree.io/f/xxxxxxx'
    const MAILTO = 'ugojichukwuladi@gmail.com';
    const KEY = 'atehResources';

    const $ = (id) => document.getElementById(id);
    const steps = [$('step1'), $('step2'), $('step3')];
    if (!steps[0]) return;

    const dots = Array.from(document.querySelectorAll('.res_dots i'));
    let state = {};
    try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { state = {}; }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } };

    /* --- unlocking the pack buttons ------------------------------------- */
    // A pack only shows a download button once its href points at a real file.
    // Until Ateh uploads one, say so plainly rather than offering a dead button.
    const setPacksUnlocked = (on) => {
        document.querySelectorAll('[data-locked]').forEach((el) => { el.hidden = on; });
        document.querySelectorAll('[data-dl]').forEach((el) => {
            const ready = (el.getAttribute('href') || '').trim() !== '';
            el.hidden = !(on && ready);
            const pending = el.parentElement.querySelector('[data-pending]');
            if (pending) pending.hidden = !(on && !ready);
        });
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
        if (n === 3) setPacksUnlocked(true);
        if (scroll) {
            const top = document.querySelector('.res_gate').getBoundingClientRect().top;
            window.scrollBy({ top: top - 90, behavior: 'smooth' });
        }
    };

    /* --- step 1: the follow ---------------------------------------------- */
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
        $('next1').disabled = !on;
        state.followed = on;
        save();
        hint1.textContent = on ? 'Thanks for the follow.' : 'Tick the box once you have followed.';
    });

    $('next1').addEventListener('click', () => { if (state.followed) show(2, true); });

    /* --- step 2: the email ------------------------------------------------ */
    const emailField = $('email');
    const msg2 = $('msg2');
    const next2 = $('next2');

    // Deliberately loose: a regex cannot decide whether an address is real, and
    // a strict one mostly rejects valid addresses. This catches typos only.
    const looksLikeEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    const fail = (text) => {
        msg2.textContent = text;
        msg2.className = 'res_msg res_msg-err';
        emailField.classList.add('res_input-bad');
    };

    $('emailForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const value = emailField.value.trim();
        emailField.classList.remove('res_input-bad');

        if (!value) { fail('Pop your email in first, or skip below.'); return; }
        if (!looksLikeEmail(value)) { fail("That does not look like an email address. Check it over?"); return; }

        state.email = value;
        save();

        if (!ENDPOINT) {
            // No form service wired yet: hand them a pre-written email instead.
            const subject = encodeURIComponent('Send me the resource packs');
            const body = encodeURIComponent(
                'Hi Ateh,\n\nAdd me to the list for new packs and breakdowns.\n\nEmail: ' + value + '\n\nThanks,\n'
            );
            window.location.href = 'mailto:' + MAILTO + '?subject=' + subject + '&body=' + body;
            msg2.textContent = 'Your mail app should be opening — send that and you are on the list.';
            msg2.className = 'res_msg res_msg-ok';
            setTimeout(() => show(3, true), 1200);
            return;
        }

        next2.disabled = true;
        next2.textContent = 'Sending…';
        msg2.textContent = '';
        msg2.className = 'res_msg';

        try {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: value, source: 'ateh.com/resources' })
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            show(3, true);
        } catch (err) {
            // Never lose the visitor over a network error -- they did their part.
            fail('That did not send, but you are through anyway. Files are below.');
            setTimeout(() => show(3, true), 1400);
        } finally {
            next2.disabled = false;
            next2.textContent = 'Unlock the resources';
        }
    });

    $('skip2').addEventListener('click', () => { state.skipped = true; save(); show(3, true); });

    document.querySelectorAll('[data-step]').forEach((b) => {
        b.addEventListener('click', () => show(Number(b.dataset.step), true));
    });

    /* --- restore ---------------------------------------------------------- */
    if (state.clicked) enableTick();
    if (state.followed) {
        followed.checked = true;
        followed.disabled = false;
        tickWrap.classList.remove('res_tick-off');
        tickWrap.classList.add('res_tick-on');
        $('next1').disabled = false;
        hint1.textContent = 'Thanks for the follow.';
    }
    if (state.email) emailField.value = state.email;

    const done = state.email || state.skipped;
    show(done ? 3 : (state.followed ? 2 : 1), false);
})();
