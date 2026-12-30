/* Optional site analytics. No Google Analytics requests before consent. */
(() => {
  'use strict';
  const id = 'G-2YVW6855FR';
  const key = 'rsh-analytics-choice-v1';
  let started = false;
  const read = () => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const save = value => { try { localStorage.setItem(key, value); } catch (_) {} };
  function start() {
    if (started) return;
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  const style = document.createElement('style');
  style.textContent = '.analytics-notice{position:fixed;bottom:12px;left:12px;right:12px;z-index:100;max-width:600px;margin:auto;padding:14px 16px;background:#fbfaf6;color:#112f3b;border:1px solid #d5dfd9;border-radius:8px;box-shadow:0 5px 24px #112f3b25;font-size:.86rem;line-height:1.5}.analytics-notice p{margin:0 0 10px}.analytics-actions{display:flex;gap:8px;flex-wrap:wrap}.analytics-actions button{background:#fff;border:1px solid #086757;color:#086757;border-radius:5px;padding:6px 12px;font:inherit;cursor:pointer}.analytics-preferences{background:none;border:0;padding:0;color:#086757;font:600 .82rem/1.5 var(--sans,Arial,sans-serif);text-decoration:underline;cursor:pointer;text-underline-offset:3px}';
  document.head.appendChild(style);
  const notice = document.createElement('aside');
  notice.className = 'analytics-notice';
  notice.setAttribute('aria-label', 'Website analytics preferences');
  notice.hidden = true;
  const message = document.createElement('p');
  message.append('Optional Google Analytics helps measure website usage and approximate visitor location. No advertising tracking is enabled. ');
  const privacy = document.createElement('a');
  privacy.href = 'https://policies.google.com/privacy';
  privacy.target = '_blank'; privacy.rel = 'noopener noreferrer';
  privacy.textContent = 'Google privacy policy';
  message.append(privacy);
  const actions = document.createElement('div');
  actions.className = 'analytics-actions';
  const allow = document.createElement('button');
  allow.type = 'button'; allow.textContent = 'Allow analytics';
  const decline = document.createElement('button');
  decline.type = 'button'; decline.textContent = 'Decline';
  actions.append(allow, decline);
  notice.append(message, actions);
  document.body.appendChild(notice);
  const preferences = document.createElement('button');
  preferences.type = 'button'; preferences.className = 'analytics-preferences';
  preferences.textContent = 'Analytics preferences';
  const footer = document.querySelector('.footer-links');
  if (footer) footer.appendChild(preferences);
  preferences.addEventListener('click', () => { notice.hidden = false; allow.focus(); });
  allow.addEventListener('click', () => { save('allow'); notice.hidden = true; start(); });
  decline.addEventListener('click', () => {
    save('decline'); notice.hidden = true;
    window['ga-disable-' + id] = true;
    if (started) {
      for (const item of document.cookie.split(';')) {
        const name = item.split('=')[0].trim();
        if (/^_ga(?:_|$)/.test(name)) {
          document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
          document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax';
        }
      }
      location.reload();
    }
  });
  const choice = read();
  if (choice === 'allow') start();
  else if (choice !== 'decline') notice.hidden = false;
})();
