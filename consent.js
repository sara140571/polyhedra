/* Polyhedra · consenso cookie e LinkedIn Insight Tag
   Il tag si carica solo dopo il consenso esplicito.
   Per attivarlo: sostituire PARTNER_ID con il numero del Campaign Manager. */
(function () {
  var PARTNER_ID = 'PARTNER_ID';
  var KEY = 'poly-consent-v1';
  var en = (document.documentElement.lang || 'it').slice(0, 2) === 'en';

  var T = en ? {
    text: 'We use technical cookies and, only with your consent, LinkedIn cookies to measure our campaigns and show relevant content.',
    policy: 'Privacy and cookie policy',
    accept: 'Accept',
    reject: 'Reject'
  } : {
    text: 'Usiamo cookie tecnici e, solo con il tuo consenso, cookie di LinkedIn per misurare le nostre campagne e mostrarti contenuti pertinenti.',
    policy: 'Informativa privacy e cookie',
    accept: 'Accetto',
    reject: 'Rifiuto'
  };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadInsightTag() {
    if (!/^\d+$/.test(PARTNER_ID) || window._linkedin_data_partner_ids) return;
    window._linkedin_partner_id = PARTNER_ID;
    window._linkedin_data_partner_ids = [PARTNER_ID];
    window.lintrk = window.lintrk || function (a, b) { (window.lintrk.q = window.lintrk.q || []).push([a, b]); };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
    document.head.appendChild(s);
  }

  function style() {
    var css = '#poly-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:720px;margin:0 auto;background:#14233f;color:#f5f2ec;border-radius:10px;padding:18px 20px;font:14px/1.5 Montserrat,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;gap:16px;align-items:center;flex-wrap:wrap}'
      + '#poly-cookie p{flex:1 1 320px;margin:0}'
      + '#poly-cookie a{color:#c9a227}'
      + '#poly-cookie .b{display:flex;gap:10px}'
      + '#poly-cookie button{font:600 13px Montserrat,system-ui,sans-serif;letter-spacing:.04em;border-radius:6px;padding:10px 18px;cursor:pointer;border:1px solid #c9a227}'
      + '#poly-cookie .ok{background:#c9a227;color:#14233f}'
      + '#poly-cookie .no{background:transparent;color:#f5f2ec}';
    var el = document.createElement('style');
    el.textContent = css;
    document.head.appendChild(el);
  }

  function banner() {
    if (document.getElementById('poly-cookie')) return;
    style();
    var box = document.createElement('div');
    box.id = 'poly-cookie';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', T.policy);
    box.innerHTML = '<p>' + T.text + ' <a href="privacy.html">' + T.policy + '</a>.</p>'
      + '<div class="b"><button class="no" type="button">' + T.reject + '</button>'
      + '<button class="ok" type="button">' + T.accept + '</button></div>';
    box.querySelector('.ok').onclick = function () { save('granted'); box.remove(); loadInsightTag(); };
    box.querySelector('.no').onclick = function () { save('denied'); box.remove(); };
    document.body.appendChild(box);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-prefs]');
    if (t) { e.preventDefault(); banner(); }
  });

  /* Finché il Partner ID non è inserito non ci sono cookie da chiedere: niente banner. */
  if (!/^\d+$/.test(PARTNER_ID)) return;

  var choice = read();
  if (choice === 'granted') loadInsightTag();
  else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }
})();
