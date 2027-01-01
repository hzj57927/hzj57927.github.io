/* herdr.dev-inspired interactive window wall hero for 宗的小屋
 * Ported from herdr.dev (Apache-2.0): 3D infinite column wall + click-to-open lightbox.
 * All tile/full images are served locally from /img/wall/ (zero external runtime requests).
 */
(function () {
  'use strict';

  var PICKS = [
  {
    "id": "adamentwistle-herdr-departures-departures-8f59ea1a",
    "name": "Departures",
    "owner": "adamentwistle",
    "url": "https://herdr.dev/layouts/adamentwistle/herdr-departures/"
  },
  {
    "id": "dougcunha-herdr-mods-kanban-899606f1",
    "name": "Kanban",
    "owner": "dougcunha",
    "url": "https://herdr.dev/layouts/dougcunha/herdr-mods--kanban-app/"
  },
  {
    "id": "kevinpardo-world-of-codecraft-world-of-codecraft-7d15a318",
    "name": "World of Codecraft",
    "owner": "kevinpardo",
    "url": "https://herdr.dev/layouts/kevinpardo/world-of-codecraft/"
  },
  {
    "id": "isaacin42-herdr-layouts-orrery-6a61880a",
    "name": "Orrery",
    "owner": "isaacin42",
    "url": "https://herdr.dev/layouts/isaacin42/herdr-layouts--orrery/"
  },
  {
    "id": "skaanning-officetime-office-full-5ebf0605",
    "name": "Officetime",
    "owner": "Skaanning",
    "url": "https://herdr.dev/layouts/Skaanning/officetime/"
  },
  {
    "id": "sushmitsarmah-herdr-layouts-newsroom-1342cd72",
    "name": "Newsroom",
    "owner": "sushmitsarmah",
    "url": "https://herdr.dev/layouts/sushmitsarmah/herdr-layouts--newsroom/"
  },
  {
    "id": "jacobatchley-herdr-addons-village-2be375af",
    "name": "Agent Village",
    "owner": "JacobAtchley",
    "url": "https://herdr.dev/gallery/"
  },
  {
    "id": "zuccs-herdr-office-layout-office-3e9d00ce",
    "name": "Office",
    "owner": "zuccs",
    "url": "https://herdr.dev/layouts/zuccs/herdr-office-layout--office/"
  },
  {
    "id": "herdrdev-herdr-layout-examples-pasture-703f5ba5",
    "name": "Pasture",
    "owner": "herdrdev",
    "url": "https://herdr.dev/layouts/herdrdev/pasture/"
  },
  {
    "id": "anshulkanwar-herdr-atc-atc-eea394d4",
    "name": "Agent Traffic Control",
    "owner": "AnshulKanwar",
    "url": "https://herdr.dev/layouts/AnshulKanwar/herdr-atc/"
  },
  {
    "id": "isaacin42-herdr-layouts-pass-9e869fc5",
    "name": "The Pass",
    "owner": "isaacin42",
    "url": "https://herdr.dev/layouts/isaacin42/herdr-layouts--pass/"
  },
  {
    "id": "sushmitsarmah-herdr-layouts-arcade-e1fbb46a",
    "name": "Arcade",
    "owner": "sushmitsarmah",
    "url": "https://herdr.dev/layouts/sushmitsarmah/herdr-layouts--arcade/"
  },
  {
    "id": "jameson13b-herdr-agent-board-board-24f773ea",
    "name": "Agent Board",
    "owner": "Jameson13B",
    "url": "https://herdr.dev/layouts/Jameson13B/herdr-agent-board/"
  },
  {
    "id": "jiqize-herdr-kaiju-kaiju-97b4ddd3",
    "name": "Kaiju City",
    "owner": "Jiqize",
    "url": "https://herdr.dev/layouts/Jiqize/herdr-kaiju/"
  },
  {
    "id": "isaacin42-herdr-layouts-darkroom-7625da28",
    "name": "Darkroom",
    "owner": "isaacin42",
    "url": "https://herdr.dev/layouts/isaacin42/herdr-layouts--darkroom/"
  },
  {
    "id": "isitea-herdr-dynamic-board-dynamic-board-aed3bf42",
    "name": "Dynamic Board",
    "owner": "Isitea",
    "url": "https://herdr.dev/layouts/Isitea/herdr-dynamic-board/"
  },
  {
    "id": "lukodo-neurons-neurons-9b01211d",
    "name": "Neurons",
    "owner": "LuKodo",
    "url": "https://herdr.dev/layouts/LuKodo/neurons/"
  },
  {
    "id": "jkuepker-herdr-layouts-lcars-49c0f554",
    "name": "LCARS",
    "owner": "jkuepker",
    "url": "https://herdr.dev/layouts/jkuepker/herdr-layouts--lcars/"
  },
  {
    "id": "vib-z-herdr-layouts-crew-board-d734c866",
    "name": "The Crew Board",
    "owner": "vib-z",
    "url": "https://herdr.dev/layouts/vib-z/herdr-layouts--crew-board/"
  },
  {
    "id": "jhin1m-herdr-command-center-command-center-36682505",
    "name": "Command Center",
    "owner": "jhin1m",
    "url": "https://herdr.dev/layouts/jhin1m/herdr-command-center/"
  },
  {
    "id": "billyhunt-herdr-lisa-lisa-0bcf4ed2",
    "name": "Lisa",
    "owner": "billyhunt",
    "url": "https://herdr.dev/layouts/billyhunt/herdr-lisa--lisa/"
  },
  {
    "id": "attractify-logan-herdr-snowleopard-snowleopard-cf775e4b",
    "name": "Snow Leopard",
    "owner": "attractify-logan",
    "url": "https://herdr.dev/layouts/attractify-logan/herdr-snowleopard/"
  },
  {
    "id": "isaacin42-herdr-layouts-orienteering-4131731e",
    "name": "Orienteering",
    "owner": "isaacin42",
    "url": "https://herdr.dev/layouts/isaacin42/herdr-layouts--orienteering/"
  },
  {
    "id": "herdrdev-herdr-layout-examples-call-ecb32edb",
    "name": "Call",
    "owner": "herdrdev",
    "url": "https://herdr.dev/layouts/herdrdev/call/"
  },
  {
    "id": "powershellninja-herdr-aperture-aperture-8c7bfc25",
    "name": "Aperture",
    "owner": "PowershellNinja",
    "url": "https://herdr.dev/layouts/PowershellNinja/herdr-aperture--aperture/"
  },
  {
    "id": "herdrdev-herdr-layout-examples-chat-b8aba509",
    "name": "Chat",
    "owner": "herdrdev",
    "url": "https://herdr.dev/layouts/herdrdev/chat/"
  },
  {
    "id": "isaacin42-herdr-layouts-mixtape-bc1cc2ba",
    "name": "Mixtape",
    "owner": "isaacin42",
    "url": "https://herdr.dev/layouts/isaacin42/herdr-layouts--mixtape/"
  },
  {
    "id": "sushmitsarmah-herdr-layouts-radar-50f50ea1",
    "name": "Radar",
    "owner": "sushmitsarmah",
    "url": "https://herdr.dev/layouts/sushmitsarmah/herdr-layouts--radar/"
  },
  {
    "id": "scott-the-programmer-herdr-blobs-blobs-4623f471",
    "name": "Blobs",
    "owner": "scott-the-programmer",
    "url": "https://herdr.dev/layouts/scott-the-programmer/herdr-blobs/"
  },
  {
    "id": "herdrdev-herdr-layout-examples-code-a517a6b7",
    "name": "Code",
    "owner": "herdrdev",
    "url": "https://herdr.dev/layouts/herdrdev/code/"
  }
];
  var DESKTOP_COLS = [{"down":false,"d":"80s","indices":[4,9,14,19,24,29]},{"down":true,"d":"91s","indices":[2,7,12,17,22,27]},{"down":false,"d":"102s","indices":[0,5,10,15,20,25]},{"down":true,"d":"113s","indices":[1,6,11,16,21,26]},{"down":false,"d":"124s","indices":[3,8,13,18,23,28]}];
  var MOBILE_COLS = [{"down":false,"d":"115s","indices":[0,3,6,9,12,15,18,21,24,27]},{"down":true,"d":"130s","indices":[1,4,7,10,13,16,19,22,25,28]},{"down":false,"d":"145s","indices":[2,5,8,11,14,17,20,23,26,29]}];
  var WALL_BASE = '/img/wall/';

  function makeColumn(colSpec) {
    var col = document.createElement('div');
    col.className = colSpec.down ? 'muse-wall-col down' : 'muse-wall-col';
    col.style.setProperty('--d', colSpec.d);

    var order = colSpec.indices.concat(colSpec.indices, colSpec.indices);
    for (var k = 0; k < order.length; k++) {
      var idx = order[k];
      var isRepeat = k >= colSpec.indices.length;
      var p = PICKS[idx];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'muse-wall-tile';
      btn.setAttribute('data-i', String(idx));
      btn.setAttribute('tabindex', isRepeat ? '-1' : '0');
      btn.setAttribute('aria-label', '预览窗口 ' + p.name + ' (by ' + p.owner + ')');
      if (isRepeat) btn.setAttribute('data-repeat', '');

      var img = document.createElement('img');
      img.src = WALL_BASE + p.id + '-tile.webp';
      img.alt = p.name;
      img.width = 960;
      img.height = 600;
      img.loading = 'eager';
      img.decoding = 'async';
      btn.appendChild(img);
      col.appendChild(btn);
    }
    return col;
  }

  function buildWall(className, colSpecs, label) {
    var wall = document.createElement('div');
    wall.className = 'muse-wall ' + className;
    wall.setAttribute('role', 'group');
    wall.setAttribute('aria-label', label);
    for (var i = 0; i < colSpecs.length; i++) {
      wall.appendChild(makeColumn(colSpecs[i]));
    }
    return wall;
  }

  function buildLightbox() {
    var box = document.createElement('dialog');
    box.className = 'muse-lightbox';
    box.id = 'muse-showcase-box';
    box.setAttribute('aria-label', '窗口预览 · Showcase');
    var coarse = window.matchMedia('(hover: none)').matches;
    box.innerHTML =
      '<button type="button" class="x" id="muse-box-close" aria-label="关闭预览' + (coarse ? '' : ' (Esc)') + '">' + (coarse ? 'Close' : 'Close · Esc') + '</button>' +
      '<button type="button" class="arr l" id="muse-box-prev" aria-label="上一个窗口">←</button>' +
      '<button type="button" class="arr r" id="muse-box-next" aria-label="下一个窗口">→</button>' +
      '<figure>' +
        '<img id="muse-box-image" alt="" width="2400" height="1500" title="点击关闭 · Esc 关闭 · ←/→ 切换">' +
        '<figcaption>' +
          '<b id="muse-box-name"></b>' +
          '<span class="by">by <span id="muse-box-owner"></span></span>' +
          '<span class="grow"></span>' +
          '<span class="mono" id="muse-box-count"></span>' +
          '<a id="muse-box-get" target="_blank" rel="noopener noreferrer" href="https://herdr.dev/">See the layout →</a>' +
        '</figcaption>' +
      '</figure>';
    document.body.appendChild(box);
    return box;
  }

  function countUp(el) {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var target = Number(el.textContent) || 0;
    var shown = reduced.matches ? target : Math.round(target * 0.6);
    el.textContent = String(shown);
    if (reduced.matches || target === shown) {
      el.textContent = String(target);
      return;
    }
    var start = performance.now();
    var duration = 1500;
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      shown = Math.round(target * 0.6 + (target - target * 0.6) * eased);
      el.textContent = String(shown);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function init() {
    var header = document.querySelector('#page-header.full_page');
    var siteInfo = header && header.querySelector('#site-info');
    if (!header || !siteInfo || header.classList.contains('muse-wall-hero')) return;

    header.classList.add('muse-wall-hero');

    var desktopWall = buildWall('muse-wall-desktop', DESKTOP_COLS, '社区窗口背景（桌面）');
    var mobileWall = buildWall('muse-wall-mobile', MOBILE_COLS, '社区窗口背景（移动端）');
    mobileWall.id = 'muse-mobile-wall';

    // Insert before #nav so nav stays last in DOM stacking context (nav also has higher z-index)
    var nav = header.querySelector('#nav');
    header.insertBefore(desktopWall, nav);
    header.insertBefore(mobileWall, nav);

    var shade = document.createElement('div');
    shade.className = 'muse-wall-shade';
    shade.setAttribute('aria-hidden', 'true');
    header.insertBefore(shade, siteInfo);

    var hint = document.createElement('div');
    hint.className = 'muse-wall-hint';
    hint.textContent = window.matchMedia('(hover: none)').matches ? 'Tap any window ↗' : 'Click any window ↗';
    hint.setAttribute('aria-hidden', 'true');
    header.appendChild(hint);

    // Hero stats row mirroring herdr's .stats, using real blog counts from .site-data
    var siteDataLinks = document.querySelectorAll('#aside-content .site-data a');
    if (siteDataLinks.length) {
      var stats = document.createElement('div');
      stats.className = 'muse-hero-stats';
      for (var s = 0; s < siteDataLinks.length; s++) {
        var src = siteDataLinks[s];
        var href = src.getAttribute('href') || '/';
        var labelEl = src.querySelector('.headline');
        var numEl = src.querySelector('.length-num');
        var label = labelEl ? labelEl.textContent : '';
        var num = numEl ? (Number(numEl.textContent) || 0) : 0;

        var a = document.createElement('a');
        a.href = href;
        var b = document.createElement('b');
        b.textContent = String(num);
        var span = document.createElement('span');
        span.textContent = label;
        a.appendChild(b);
        a.appendChild(span);
        stats.appendChild(a);
      }
      siteInfo.appendChild(stats);
      var counters = stats.querySelectorAll('b');
      for (var c = 0; c < counters.length; c++) countUp(counters[c]);
    }

    // Lightbox + interactions (ported from herdr.dev /live/showcase.js)
    var box = buildLightbox();
    var at = 0;
    var img = box.querySelector('#muse-box-image');
    var nameEl = box.querySelector('#muse-box-name');
    var ownerEl = box.querySelector('#muse-box-owner');
    var countEl = box.querySelector('#muse-box-count');
    var getEl = box.querySelector('#muse-box-get');

    function show(index) {
      at = (index + PICKS.length) % PICKS.length;
      var p = PICKS[at];
      var full = WALL_BASE + 'full/' + p.id + '.webp';
      img.src = WALL_BASE + p.id + '-tile.webp';
      var pre = new Image();
      pre.onload = function () {
        if (PICKS[at] === p) img.src = full;
      };
      pre.src = full;
      img.alt = p.name + ' by ' + p.owner;
      nameEl.textContent = p.name;
      ownerEl.textContent = p.owner;
      countEl.textContent = (at + 1) + ' / ' + PICKS.length;
      getEl.href = p.url;
      if (!box.open) {
        if (typeof box.showModal === 'function') box.showModal();
        else box.setAttribute('open', '');
        document.documentElement.style.overflow = 'hidden';
        document.body.classList.add('muse-lightbox-active');
      }
    }

    header.addEventListener('click', function (event) {
      var tile = event.target.closest('.muse-wall-tile');
      if (tile && header.contains(tile)) {
        show(Number(tile.getAttribute('data-i')) || 0);
      }
    });

    box.querySelector('#muse-box-prev').addEventListener('click', function () { show(at - 1); });
    box.querySelector('#muse-box-next').addEventListener('click', function () { show(at + 1); });
    box.querySelector('#muse-box-close').addEventListener('click', function () { box.close(); });
    img.addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (event) {
      if (event.target === box) box.close();
    });
    box.addEventListener('close', function () {
      document.documentElement.style.overflow = '';
      document.body.classList.remove('muse-lightbox-active');
    });
    box.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        show(at + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });

    // Mobile press-and-hold to pause the touched column
    var touchColumns = new Map();
    mobileWall.addEventListener('touchstart', function (event) {
      for (var i = 0; i < event.changedTouches.length; i++) {
        var touch = event.changedTouches[i];
        var tile = touch.target && touch.target.closest ? touch.target.closest('.muse-wall-tile') : null;
        var col = tile ? tile.closest('.muse-wall-col') : null;
        if (col) {
          touchColumns.set(touch.identifier, col);
          col.classList.add('touched');
        }
      }
    }, { passive: true });
    function releaseTouches(event) {
      for (var i = 0; i < event.changedTouches.length; i++) {
        var touch = event.changedTouches[i];
        var col = touchColumns.get(touch.identifier);
        touchColumns.delete(touch.identifier);
        if (col && Array.from(touchColumns.values()).indexOf(col) === -1) {
          col.classList.remove('touched');
        }
      }
    }
    mobileWall.addEventListener('touchend', releaseTouches, { passive: true });
    mobileWall.addEventListener('touchcancel', releaseTouches, { passive: true });
    window.addEventListener('blur', function () {
      touchColumns.forEach(function (col) { col.classList.remove('touched'); });
      touchColumns.clear();
    });

    // Expose tiny read-only handle for automated verification
    window.__museWall = {
      ready: true,
      count: PICKS.length,
      open: function (i) { show(i); },
      current: function () { return at; }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
