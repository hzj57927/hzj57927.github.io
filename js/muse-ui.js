/* Meta Muse UI enhancement for 宗的小屋 (Butterfly) */
(function () {
  'use strict';

  function buildTitleIcon() {
    var span = document.createElement('span');
    span.className = 'muse-title-icon';
    span.setAttribute('aria-hidden', 'true');
    // Same canonical mark as the browser favicon so site identity stays in one file
    span.innerHTML = '<img src="/img/favicon.svg" alt="" width="64" height="64" decoding="async" draggable="false">';
    return span;
  }

  function decorateHero() {
    var siteInfo = document.querySelector('#page-header #site-info');
    if (!siteInfo) return;

    var title = siteInfo.querySelector('#site-title');
    if (title && !title.querySelector('.muse-title-icon')) {
      title.insertBefore(buildTitleIcon(), title.firstChild);
    }

    if (!siteInfo.querySelector('.muse-hero-actions')) {
      var actions = document.createElement('div');
      actions.className = 'muse-hero-actions';

      var primary = document.createElement('a');
      primary.className = 'muse-btn muse-btn-primary';
      primary.href = '#recent-posts';
      primary.textContent = '开始阅读';

      var ghost = document.createElement('a');
      ghost.className = 'muse-btn muse-btn-ghost';
      ghost.href = '/archives/';
      ghost.textContent = '文章归档';

      actions.appendChild(primary);
      actions.appendChild(ghost);
      siteInfo.appendChild(actions);
    }
  }

  function decoratePosts() {
    var recent = document.querySelector('#recent-posts');
    if (!recent) return;

    // Section heading INSIDE #recent-posts so .layout flex row is never disturbed
    if (!recent.querySelector('.muse-section-bar')) {
      var bar = document.createElement('div');
      bar.className = 'muse-section-bar';
      bar.innerHTML =
        '<div class="muse-section-heading"><span class="muse-section-dot"></span>最新文章</div>' +
        '<a class="muse-section-more" href="/archives/">全部归档 &rarr;</a>';
      recent.insertBefore(bar, recent.firstChild);
    }

    var items = recent.querySelectorAll('.recent-post-item');
    for (var i = 0; i < items.length; i++) {
      var info = items[i].querySelector('.recent-post-info');
      if (info && !items[i].querySelector('.post_cover')) {
        info.classList.add('no-cover');
      }
    }
  }

  function smoothScrollToHash(hash) {
    var target = document.querySelector(hash);
    if (!target) return false;
    var nav = document.querySelector('#nav');
    var offset = (nav ? nav.offsetHeight : 72) + 16;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    return true;
  }

  function bindClicks() {
    document.addEventListener('click', function (e) {
      var el = e.target;
      while (el && el.nodeType === 1 && el.tagName !== 'A' && el.id !== 'scroll-down') {
        el = el.parentElement;
      }
      if (!el) return;

      var href = el.getAttribute && el.getAttribute('href');
      var isHome = document.querySelector('#page-header.full_page');

      if (isHome && (el.id === 'scroll-down' || (href && (href === '#recent-posts' || href.indexOf('/#recent-posts') !== -1)))) {
        if (smoothScrollToHash('#recent-posts')) {
          e.preventDefault();
        }
      }
    });
  }

  function init() {
    decorateHero();
    decoratePosts();
    bindClicks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
