import type { WebPlaygroundProgramDef } from '../../types/lab';
import { DEMO_IMAGES } from '../webDemoAssets';
import { buildDownloadableHtml } from '../webPlaygroundBuilder';

const SOURCE_NOTE =
  'Reconstructed educational implementation powered by locally bundled jQuery (no external CDN required).';

function makeJqueryProgram(
  spec: Omit<WebPlaygroundProgramDef, 'subjectId' | 'kind' | 'availability' | 'category' | 'libraries' | 'referenceLanguage' | 'sourceNote' | 'referenceCode'>
): WebPlaygroundProgramDef {
  const base = {
    ...spec,
    subjectId: 'webdev' as const,
    kind: 'web-playground' as const,
    availability: 'ready' as const,
    category: 'jQuery' as const,
    libraries: ['jquery' as const],
    referenceLanguage: 'HTML/CSS/JS' as const,
    sourceNote: SOURCE_NOTE,
  };
  return {
    ...base,
    referenceCode: buildDownloadableHtml(base, base.starterHtml, base.starterCss, base.starterJs),
  };
}

export const JQUERY_WEB_PROGRAMS: WebPlaygroundProgramDef[] = [
  // 7. Interactive Image Gallery (jQuery)
  makeJqueryProgram({
    id: 'web-jquery-image-gallery',
    order: 7,
    title: 'Interactive Image Gallery',
    shortDescription:
      'jQuery-powered gallery featuring thumbnail switching, Previous/Next controls, and live Fade vs. Slide transitions.',
    conceptNote:
      'Uses genuine jQuery selectors, .fadeOut()/.fadeIn(), .slideUp()/.slideDown(), and delegated click handlers over bundled offline artwork.',
    assignmentQuestion:
      'Build an interactive image gallery using jQuery with clickable thumbnails, Previous/Next navigation, a caption bar, and a toggle between jQuery Fade and Slide transitions.',
    focusTags: ['jQuery .fadeIn()', 'jQuery .slideDown()', 'Thumbnail Selection'],
    starterHtml: `<main class="gallery-app">
  <header class="head">
    <div>
      <p class="eyebrow">Assignment 07 · jQuery</p>
      <h1>Sumi-e Visual Gallery</h1>
    </div>
    <div class="mode-switch" role="group" aria-label="Transition effect">
      <button type="button" class="mode-btn active" data-effect="fade">Fade Effect</button>
      <button type="button" class="mode-btn" data-effect="slide">Slide Effect</button>
    </div>
  </header>

  <section class="stage">
    <div class="frame-wrap">
      <img id="mainPhoto" alt="Gallery active artwork" />
    </div>
    <div class="caption-bar">
      <div>
        <strong id="photoTitle"></strong>
        <p id="photoCaption"></p>
      </div>
      <div class="nav-btns">
        <button type="button" id="prevPhoto">Previous</button>
        <button type="button" id="nextPhoto" class="primary">Next</button>
      </div>
    </div>
  </section>

  <section id="thumbStrip" class="thumbs" aria-label="Gallery thumbnails"></section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
}
.gallery-app { max-width: 720px; margin: 0 auto; }
.head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 4px 0 0; font-size: 22px; }
.mode-switch { display: flex; gap: 6px; }
.mode-btn, .nav-btns button {
  cursor: pointer;
  border-radius: 999px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #14181c;
  color: #f5f0e5;
  padding: 7px 14px;
  font-size: 12px;
  font-weight: 600;
}
.mode-btn.active, .nav-btns .primary {
  background: #ff5138;
  color: #080a0c;
  border-color: #ff5138;
}
.stage {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 14px;
}
.frame-wrap {
  height: 290px;
  border-radius: 10px;
  overflow: hidden;
  background: #0d1013;
}
.frame-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.caption-bar {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
#photoTitle { font-size: 15px; }
#photoCaption { margin: 2px 0 0; font-size: 12px; color: #a39e95; }
.nav-btns { display: flex; gap: 8px; }
.thumbs {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
@media (max-width: 520px) { .thumbs { grid-template-columns: repeat(2, 1fr); } }
.thumb {
  cursor: pointer;
  padding: 4px;
  border-radius: 10px;
  border: 2px solid transparent;
  background: #14181c;
}
.thumb.active { border-color: #ff5138; }
.thumb img {
  width: 100%;
  height: 68px;
  object-fit: cover;
  border-radius: 6px;
  display: block;
}
.thumb span {
  display: block;
  margin-top: 4px;
  font-size: 11px;
  color: #cfc8ba;
  text-align: center;
}`,
    starterJs: `$(function () {
  const SLIDES = [
    { title: 'Vermilion Torii at Dusk', caption: 'Mountain silhouette under a crimson setting sun.', src: ${JSON.stringify(DEMO_IMAGES.sunsetTorii)} },
    { title: 'Bamboo Mist Grove', caption: 'Quiet emerald stalks veiled in dawn fog.', src: ${JSON.stringify(DEMO_IMAGES.bambooMist)} },
    { title: 'Coastal Wave Study', caption: 'Indigo swells inspired by woodblock ink prints.', src: ${JSON.stringify(DEMO_IMAGES.coastalWave)} },
    { title: 'Autumn Courtyard', caption: 'Warm maple foliage framed by timber screens.', src: ${JSON.stringify(DEMO_IMAGES.autumnCourtyard)} },
  ];

  let currentIndex = 0;
  let effect = 'fade';
  const $img = $('#mainPhoto');
  const $strip = $('#thumbStrip');

  console.log('jQuery version loaded:', $.fn.jquery);

  // Build thumbnails dynamically with jQuery
  SLIDES.forEach(function (slide, idx) {
    const $btn = $('<button type="button" class="thumb"></button>').attr('data-index', idx);
    $('<img>').attr({ src: slide.src, alt: slide.title }).appendTo($btn);
    $('<span></span>').text(slide.title.split(' ')[0]).appendTo($btn);
    $strip.append($btn);
  });

  function showSlide(index, animate) {
    currentIndex = (index + SLIDES.length) % SLIDES.length;
    const item = SLIDES[currentIndex];
    $('#photoTitle').text((currentIndex + 1) + '/' + SLIDES.length + ' · ' + item.title);
    $('#photoCaption').text(item.caption);
    $('.thumb').removeClass('active').eq(currentIndex).addClass('active');

    if (!animate) {
      $img.attr({ src: item.src, alt: item.title });
      return;
    }

    $img.stop(true, true);
    if (effect === 'slide') {
      $img.slideUp(180, function () {
        $img.attr({ src: item.src, alt: item.title }).slideDown(220);
      });
    } else {
      $img.fadeOut(160, function () {
        $img.attr({ src: item.src, alt: item.title }).fadeIn(200);
      });
    }
    console.log('Gallery transitioned (' + effect + ') to:', item.title);
  }

  $strip.on('click', '.thumb', function () {
    showSlide(Number($(this).attr('data-index')), true);
  });

  $('#prevPhoto').on('click', function () { showSlide(currentIndex - 1, true); });
  $('#nextPhoto').on('click', function () { showSlide(currentIndex + 1, true); });

  $('.mode-btn').on('click', function () {
    effect = $(this).attr('data-effect');
    $('.mode-btn').removeClass('active');
    $(this).addClass('active');
    console.log('Gallery effect switched to:', effect);
  });

  showSlide(0, false);
});`,
  }),

  // 8. Accordion and Tabbed Interface (jQuery)
  makeJqueryProgram({
    id: 'web-jquery-accordion-tabs',
    order: 8,
    title: 'Accordion and Tabbed Interface',
    shortDescription:
      'Build synchronized jQuery tabs and smooth sliding accordion panels with accessible ARIA state toggles.',
    conceptNote:
      'Demonstrates jQuery DOM traversal (.siblings(), .closest(), .slideToggle(), .slideUp()), tab panel switching, and accessible aria-expanded attributes.',
    assignmentQuestion:
      'Implement a tabbed study guide using jQuery where each tab switches visible content smoothly, accompanied by a collapsible jQuery accordion FAQ section with Expand All / Collapse All actions.',
    focusTags: ['jQuery Tabs', 'jQuery .slideToggle()', 'ARIA Expanded'],
    starterHtml: `<main class="shell">
  <header>
    <p class="eyebrow">Assignment 08 · jQuery</p>
    <h1>Interactive Tabs &amp; Accordion</h1>
  </header>

  <section class="panel-box">
    <div class="tab-bar" role="tablist" aria-label="Course modules">
      <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-tab="dom">JavaScript DOM</button>
      <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="jq">jQuery Effects</button>
      <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="bs">Bootstrap Grid</button>
    </div>

    <div class="tab-content" data-panel="dom">
      <h2>DOM Manipulation Fundamentals</h2>
      <p>Use <code>querySelector</code>, <code>addEventListener</code>, and <code>createElement</code> to build predictable, accessible browser interfaces without full page reloads.</p>
    </div>
    <div class="tab-content" data-panel="jq" style="display:none;">
      <h2>jQuery Chaining &amp; Effects</h2>
      <p>jQuery streamlines element selection, delegated events via <code>.on()</code>, and smooth transitions such as <code>.fadeIn()</code>, <code>.slideToggle()</code>, and custom animation queues.</p>
    </div>
    <div class="tab-content" data-panel="bs" style="display:none;">
      <h2>Bootstrap Responsive System</h2>
      <p>Combine mobile-first 12-column grids (<code>.row</code>, <code>.col-md-*</code>), utility classes, and interactive components like navbars and modals.</p>
    </div>
  </section>

  <section class="panel-box">
    <div class="acc-head">
      <h2>Course FAQ Accordion</h2>
      <div class="acc-actions">
        <button type="button" id="expandAllBtn">Expand All</button>
        <button type="button" id="collapseAllBtn">Collapse All</button>
      </div>
    </div>

    <div class="accordion">
      <div class="acc-item">
        <button type="button" class="acc-trigger" aria-expanded="true">
          <span>How does jQuery .slideToggle() work?</span>
          <span class="chev">−</span>
        </button>
        <div class="acc-body">
          It smoothly animates an element's height between visible and hidden states while managing display properties automatically.
        </div>
      </div>

      <div class="acc-item">
        <button type="button" class="acc-trigger" aria-expanded="false">
          <span>Why update aria-selected and aria-expanded?</span>
          <span class="chev">+</span>
        </button>
        <div class="acc-body" style="display:none;">
          Screen readers rely on these ARIA attributes to announce which tab is currently active and whether an accordion section is open or collapsed.
        </div>
      </div>

      <div class="acc-item">
        <button type="button" class="acc-trigger" aria-expanded="false">
          <span>Can multiple accordion sections stay open?</span>
          <span class="chev">+</span>
        </button>
        <div class="acc-body" style="display:none;">
          Yes! Click individual headers to toggle them independently, or use Expand All and Collapse All above.
        </div>
      </div>
    </div>
  </section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
}
.shell { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 6px 0 0; font-size: 22px; }
.panel-box {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 18px;
}
.tab-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  border-bottom: 1px solid rgba(245, 240, 229, 0.1);
  padding-bottom: 12px;
}
.tab-btn {
  cursor: pointer;
  border-radius: 999px;
  border: 1px solid rgba(245, 240, 229, 0.16);
  background: #0d1013;
  color: #cfc8ba;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
}
.tab-btn.active { background: #ff5138; color: #080a0c; border-color: #ff5138; }
.tab-content { padding-top: 14px; }
.tab-content h2 { margin: 0 0 6px; font-size: 17px; }
.tab-content p { margin: 0; font-size: 13px; line-height: 1.6; color: #cfc8ba; }
code {
  background: #0d1013;
  padding: 2px 6px;
  border-radius: 5px;
  color: #ff8e7e;
  font-family: ui-monospace, monospace;
  font-size: 12px;
}
.acc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.acc-head h2 { margin: 0; font-size: 17px; }
.acc-actions { display: flex; gap: 6px; }
.acc-actions button {
  cursor: pointer;
  border-radius: 999px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #cfc8ba;
  padding: 5px 12px;
  font-size: 11px;
}
.acc-item {
  border: 1px solid rgba(245, 240, 229, 0.12);
  border-radius: 12px;
  background: #0d1013;
  margin-bottom: 8px;
  overflow: hidden;
}
.acc-trigger {
  width: 100%;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  background: transparent;
  border: none;
  color: #f5f0e5;
  font-size: 14px;
  font-weight: 600;
  text-align: left;
}
.chev { color: #ff5138; font-family: ui-monospace, monospace; font-size: 16px; }
.acc-body {
  padding: 0 14px 14px;
  font-size: 13px;
  line-height: 1.6;
  color: #a39e95;
}`,
    starterJs: `$(function () {
  // Tab switching using jQuery fadeIn
  $('.tab-btn').on('click', function () {
    const target = $(this).attr('data-tab');
    $('.tab-btn').removeClass('active').attr('aria-selected', 'false');
    $(this).addClass('active').attr('aria-selected', 'true');

    $('.tab-content').hide();
    $('.tab-content[data-panel="' + target + '"]').fadeIn(180);
    console.log('Switched to tab:', target);
  });

  // Accordion toggle using jQuery slideToggle
  $('.acc-trigger').on('click', function () {
    const $trigger = $(this);
    const $body = $trigger.next('.acc-body');
    const willOpen = $trigger.attr('aria-expanded') !== 'true';

    $trigger.attr('aria-expanded', String(willOpen));
    $trigger.find('.chev').text(willOpen ? '−' : '+');
    $body.stop(true, true).slideToggle(200);
    console.log('Accordion item toggled:', $trigger.find('span').first().text(), 'open=' + willOpen);
  });

  $('#expandAllBtn').on('click', function () {
    $('.acc-trigger').attr('aria-expanded', 'true').find('.chev').text('−');
    $('.acc-body').stop(true, true).slideDown(180);
    console.log('Expanded all accordion panels.');
  });

  $('#collapseAllBtn').on('click', function () {
    $('.acc-trigger').attr('aria-expanded', 'false').find('.chev').text('+');
    $('.acc-body').stop(true, true).slideUp(180);
    console.log('Collapsed all accordion panels.');
  });
});`,
  }),

  // 9. Notification System with Message Queue (jQuery)
  makeJqueryProgram({
    id: 'web-jquery-notification-queue',
    order: 9,
    title: 'Notification System with Message Queue',
    shortDescription:
      'Sequential FIFO notification dispatcher powered by jQuery fade/slide animations, live queue counter, and manual dismiss.',
    conceptNote:
      'Queues incoming alert messages in a FIFO array and dispatches them sequentially with jQuery .fadeIn() / .delay() / .fadeOut() so overlapping alerts never collide.',
    assignmentQuestion:
      'Create a jQuery notification system with a sequential message queue. Users can enqueue Info, Success, Warning, and Error messages or trigger a burst of 3 notifications; the queue must display each message one after another with live queue size and Clear Queue controls.',
    focusTags: ['FIFO Message Queue', 'jQuery Animations', 'Sequential Dispatch'],
    starterHtml: `<main class="app">
  <header>
    <p class="eyebrow">Assignment 09 · jQuery</p>
    <h1>Queued Notification Center</h1>
    <p class="sub">Messages enter a FIFO queue and animate sequentially using jQuery.</p>
  </header>

  <section class="composer">
    <input id="msgInput" type="text" placeholder="Type a custom notification..." value="Build completed with zero errors." />
    <div class="btn-row">
      <button type="button" class="enqueue" data-type="success">Enqueue Success</button>
      <button type="button" class="enqueue" data-type="info">Enqueue Info</button>
      <button type="button" class="enqueue" data-type="warn">Enqueue Warning</button>
      <button type="button" class="enqueue" data-type="error">Enqueue Error</button>
    </div>
    <div class="btn-row">
      <button type="button" id="burstBtn" class="primary">Queue 3-Message Burst</button>
      <button type="button" id="clearQueueBtn">Clear Queue</button>
    </div>
  </section>

  <section class="status-card">
    <div class="meta-row">
      <span>Queue Pending: <strong id="pendingCount">0</strong></span>
      <span>Dispatched Total: <strong id="sentCount">0</strong></span>
    </div>
    <div id="activeSlot" class="active-slot" aria-live="polite">
      <p class="idle">No active notification. Enqueue a message above.</p>
    </div>
  </section>

  <section class="log-card">
    <h2>Pending Queue Preview</h2>
    <ol id="queueList" class="queue-list">
      <li class="idle">Queue is empty.</li>
    </ol>
  </section>
</main>`,
    starterCss: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1013;
  color: #f5f0e5;
}
.app { max-width: 660px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; }
.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff5138;
  font-family: ui-monospace, monospace;
}
h1 { margin: 6px 0 4px; font-size: 22px; }
.sub { margin: 0; font-size: 13px; color: #a39e95; }
.composer, .status-card, .log-card {
  background: #14181c;
  border: 1px solid rgba(245, 240, 229, 0.14);
  border-radius: 16px;
  padding: 16px;
}
input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #f5f0e5;
  font-size: 14px;
  margin-bottom: 10px;
}
.btn-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
button {
  cursor: pointer;
  border-radius: 999px;
  border: 1px solid rgba(245, 240, 229, 0.18);
  background: #0d1013;
  color: #f5f0e5;
  padding: 8px 13px;
  font-size: 12px;
  font-weight: 600;
}
button:hover { border-color: #ff5138; }
button.primary { background: #ff5138; color: #080a0c; border-color: #ff5138; }
.meta-row {
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: #a39e95;
  margin-bottom: 12px;
}
.meta-row strong { color: #f5f0e5; }
.active-slot { min-height: 62px; }
.toast {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 13px;
  border: 1px solid transparent;
}
.toast.success { background: rgba(74, 222, 128, 0.14); border-color: rgba(74, 222, 128, 0.45); color: #bbf7d0; }
.toast.info { background: rgba(96, 165, 250, 0.14); border-color: rgba(96, 165, 250, 0.45); color: #bfdbfe; }
.toast.warn { background: rgba(251, 191, 36, 0.14); border-color: rgba(251, 191, 36, 0.45); color: #fde68a; }
.toast.error { background: rgba(248, 113, 113, 0.14); border-color: rgba(248, 113, 113, 0.45); color: #fecaca; }
.dismiss { padding: 4px 10px; font-size: 11px; }
.idle { margin: 0; font-size: 12px; color: #a39e95; }
h2 { margin: 0 0 8px; font-size: 14px; }
.queue-list { margin: 0; padding-left: 18px; font-size: 12px; color: #cfc8ba; }
.queue-list li { margin-bottom: 4px; }`,
    starterJs: `$(function () {
  let queue = [];
  let isShowing = false;
  let dispatched = 0;
  let activeTimer = null;

  function renderQueuePreview() {
    $('#pendingCount').text(queue.length);
    $('#sentCount').text(dispatched);
    const $list = $('#queueList').empty();
    if (queue.length === 0) {
      $('<li class="idle"></li>').text('Queue is empty.').appendTo($list);
      return;
    }
    queue.forEach(function (item) {
      $('<li></li>').text('[' + item.type.toUpperCase() + '] ' + item.text).appendTo($list);
    });
  }

  function showNext() {
    if (isShowing) return;
    if (queue.length === 0) {
      $('#activeSlot').empty().append($('<p class="idle"></p>').text('Queue idle. Enqueue a message above.'));
      renderQueuePreview();
      return;
    }

    isShowing = true;
    const item = queue.shift();
    dispatched += 1;
    renderQueuePreview();

    const $toast = $('<div class="toast"></div>').addClass(item.type).hide();
    const $msg = $('<span></span>').text('[' + item.type.toUpperCase() + '] ' + item.text);
    const $close = $('<button type="button" class="dismiss">Dismiss</button>');
    $toast.append($msg, $close);

    function finishCurrent() {
      if (activeTimer) {
        clearTimeout(activeTimer);
        activeTimer = null;
      }
      $toast.stop(true, true).fadeOut(180, function () {
        isShowing = false;
        showNext();
      });
    }

    $close.on('click', finishCurrent);
    $('#activeSlot').empty().append($toast);
    $toast.fadeIn(200);
    console.log('Dispatched notification:', item);

    activeTimer = setTimeout(finishCurrent, 2200);
  }

  function enqueue(type, text) {
    const clean = (text || '').trim();
    if (!clean) return;
    queue.push({ type: type, text: clean });
    console.log('Enqueued:', { type: type, text: clean, queueLength: queue.length });
    renderQueuePreview();
    showNext();
  }

  $('.enqueue').on('click', function () {
    enqueue($(this).attr('data-type'), $('#msgInput').val());
  });

  $('#burstBtn').on('click', function () {
    enqueue('info', '1/3: Validating assignment source...');
    enqueue('warn', '2/3: Running offline bundle checks...');
    enqueue('success', '3/3: All modules ready for execution!');
  });

  $('#clearQueueBtn').on('click', function () {
    queue = [];
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
    isShowing = false;
    $('#activeSlot').empty().append($('<p class="idle"></p>').text('Queue cleared.'));
    renderQueuePreview();
    console.log('Notification queue cleared.');
  });

  renderQueuePreview();
});`,
  }),
];
