import type { WebPlaygroundProgramDef } from '../../types/lab';
import { DEMO_IMAGES } from '../webDemoAssets';

export const BOOTSTRAP_WEB_PROGRAMS: WebPlaygroundProgramDef[] = [
  // Assignment 13: Responsive Portfolio Website
  {
    id: 'web-bootstrap-portfolio',
    subjectId: 'webdev',
    order: 13,
    title: 'Responsive Portfolio Website',
    shortDescription:
      'Responsive developer portfolio built with real Bootstrap 5 navbar collapse, 12-column grid cards, category filters, and project detail modal.',
    conceptNote:
      'Covers mobile-first Bootstrap breakpoints (sm, md, lg), collapsible navigation bars, responsive card grids, and interactive Bootstrap modals.',
    kind: 'web-playground',
    availability: 'ready',
    category: 'Bootstrap',
    libraries: ['bootstrap'],
    referenceLanguage: 'HTML/CSS/JS',
    assignmentQuestion:
      'Build a responsive personal portfolio page using Bootstrap 5 featuring a collapsible navbar, hero showcase, filterable multi-column project grid, and an interactive Bootstrap modal displaying selected project details.',
    sourceNote:
      'Reconstructed educational implementation powered by locally bundled Bootstrap 5 CSS and JS (zero external CDN requests).',
    focusTags: ['Bootstrap 5 Grid', 'Navbar Collapse', 'Bootstrap Modal'],
    starterHtml: `<nav class="navbar navbar-expand-md navbar-dark border-bottom border-secondary-subtle sticky-top portfolio-nav">
  <div class="container">
    <a class="navbar-brand fw-semibold" href="#top">
      <span class="brand-dot"></span> Studio Folio
    </a>
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#portfolioNav"
      aria-controls="portfolioNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="portfolioNav">
      <ul class="navbar-nav ms-auto gap-md-2">
        <li class="nav-item"><a class="nav-link active" href="#projects">Projects</a></li>
        <li class="nav-item"><a class="nav-link" href="#skills">Skills</a></li>
        <li class="nav-item">
          <button type="button" class="btn btn-sm btn-danger ms-md-2 mt-2 mt-md-0" data-bs-toggle="modal" data-bs-target="#contactModal">
            Contact
          </button>
        </li>
      </ul>
    </div>
  </div>
</nav>

<header id="top" class="container py-4">
  <div class="p-4 rounded-4 hero-panel border border-secondary-subtle">
    <p class="text-uppercase small fw-semibold mb-1 accent-text">Bootstrap 5 · Lab 13</p>
    <h1 class="h3 fw-bold mb-2">Front-End Engineering Portfolio</h1>
    <p class="text-secondary mb-3">
      Responsive 12-column grid layout adapting smoothly across Desktop, Tablet, and Mobile preview modes.
    </p>
    <div class="d-flex flex-wrap gap-2">
      <button type="button" class="btn btn-sm btn-danger filter-proj active" data-cat="all">All Work</button>
      <button type="button" class="btn btn-sm btn-outline-light filter-proj" data-cat="ui">UI Systems</button>
      <button type="button" class="btn btn-sm btn-outline-light filter-proj" data-cat="js">JavaScript</button>
    </div>
  </div>
</header>

<main id="projects" class="container pb-4">
  <div class="row g-3" id="project-grid">
    <div class="col-12 col-md-4 project-col" data-cat="ui">
      <article class="card h-100 bg-dark text-light border-secondary-subtle">
        <img src="${DEMO_IMAGES.sunsetTorii}" class="card-img-top project-img" alt="Editorial Learning Portal artwork" />
        <div class="card-body d-flex flex-column">
          <span class="badge text-bg-danger align-self-start mb-2">UI Systems</span>
          <h2 class="h6 card-title">Editorial Learning Portal</h2>
          <p class="card-text small text-secondary flex-grow-1">
            Responsive dark-ink academic interface with accessible navigation landmarks.
          </p>
          <button
            type="button"
            class="btn btn-sm btn-outline-light mt-2 view-project-btn"
            data-title="Editorial Learning Portal"
            data-stack="HTML5 · Bootstrap 5 · Custom CSS Tokens"
            data-summary="Designed a mobile-first responsive academic portal with collapsible navigation and clean typographic rhythm."
          >
            Inspect Case Study
          </button>
        </div>
      </article>
    </div>

    <div class="col-12 col-md-4 project-col" data-cat="js">
      <article class="card h-100 bg-dark text-light border-secondary-subtle">
        <img src="${DEMO_IMAGES.coastalWave}" class="card-img-top project-img" alt="Interactive Data Visualizer artwork" />
        <div class="card-body d-flex flex-column">
          <span class="badge text-bg-secondary align-self-start mb-2">JavaScript</span>
          <h2 class="h6 card-title">Algorithm Step Explorer</h2>
          <p class="card-text small text-secondary flex-grow-1">
            Step-by-step visualization engine for sorting, searching, and queue structures.
          </p>
          <button
            type="button"
            class="btn btn-sm btn-outline-light mt-2 view-project-btn"
            data-title="Algorithm Step Explorer"
            data-stack="Vanilla JavaScript · DOM State · ARIA"
            data-summary="Built deterministic step-by-step visualizations allowing learners to inspect pointer indices and comparisons."
          >
            Inspect Case Study
          </button>
        </div>
      </article>
    </div>

    <div class="col-12 col-md-4 project-col" data-cat="ui">
      <article class="card h-100 bg-dark text-light border-secondary-subtle">
        <img src="${DEMO_IMAGES.bambooMist}" class="card-img-top project-img" alt="Offline Study Companion artwork" />
        <div class="card-body d-flex flex-column">
          <span class="badge text-bg-danger align-self-start mb-2">UI Systems</span>
          <h2 class="h6 card-title">Offline Study Companion</h2>
          <p class="card-text small text-secondary flex-grow-1">
            Installable web experience engineered to work reliably without network access.
          </p>
          <button
            type="button"
            class="btn btn-sm btn-outline-light mt-2 view-project-btn"
            data-title="Offline Study Companion"
            data-stack="Bootstrap 5 · Service Worker · Local Storage"
            data-summary="Packaged self-contained templates and local assets so study notes remain accessible offline."
          >
            Inspect Case Study
          </button>
        </div>
      </article>
    </div>
  </div>

  <section id="skills" class="mt-4 p-3 rounded-3 hero-panel border border-secondary-subtle">
    <div class="row g-2 align-items-center">
      <div class="col-12 col-md-4">
        <strong class="small text-uppercase accent-text">Core Stack</strong>
      </div>
      <div class="col-12 col-md-8 d-flex flex-wrap gap-2">
        <span class="badge text-bg-dark border border-secondary-subtle">Semantic HTML5</span>
        <span class="badge text-bg-dark border border-secondary-subtle">Bootstrap 5 Grid</span>
        <span class="badge text-bg-dark border border-secondary-subtle">JavaScript DOM</span>
        <span class="badge text-bg-dark border border-secondary-subtle">Accessible Modals</span>
      </div>
    </div>
  </section>
</main>

<!-- Project Details Modal -->
<div class="modal fade" id="projectModal" tabindex="-1" aria-labelledby="projectModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content bg-dark text-light border-secondary">
      <div class="modal-header border-secondary-subtle">
        <h2 class="modal-title h5" id="projectModalLabel">Project</h2>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <p class="small text-danger fw-semibold mb-2" id="projectModalStack"></p>
        <p class="small text-secondary mb-0" id="projectModalSummary"></p>
      </div>
      <div class="modal-footer border-secondary-subtle">
        <button type="button" class="btn btn-sm btn-secondary" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>

<!-- Contact Modal -->
<div class="modal fade" id="contactModal" tabindex="-1" aria-labelledby="contactModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content bg-dark text-light border-secondary">
      <div class="modal-header border-secondary-subtle">
        <h2 class="modal-title h5" id="contactModalLabel">Send a Project Note</h2>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <form id="contact-form">
        <div class="modal-body">
          <div class="mb-3">
            <label for="sender-name" class="form-label small">Your Name</label>
            <input id="sender-name" type="text" class="form-control form-control-sm bg-black text-light border-secondary" required />
          </div>
          <div class="mb-2">
            <label for="sender-note" class="form-label small">Message</label>
            <textarea id="sender-note" rows="3" class="form-control form-control-sm bg-black text-light border-secondary" required></textarea>
          </div>
          <p id="contact-feedback" class="small text-success mb-0 d-none"></p>
        </div>
        <div class="modal-footer border-secondary-subtle">
          <button type="button" class="btn btn-sm btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
          <button type="submit" class="btn btn-sm btn-danger">Send Note</button>
        </div>
      </form>
    </div>
  </div>
</div>`,
    starterCss: `body {
  background: #0d1013;
  color: #f5f0e5;
}

.portfolio-nav {
  background: rgba(13, 16, 19, 0.94);
  backdrop-filter: blur(8px);
}

.brand-dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ff5138;
  margin-right: 6px;
}

.hero-panel {
  background: #141920;
}

.accent-text {
  color: #ff5138;
  letter-spacing: 0.1em;
}

.project-img {
  height: 140px;
  object-fit: cover;
}`,
    starterJs: `const filterBtns = Array.from(document.querySelectorAll('.filter-proj'));
const projectCols = Array.from(document.querySelectorAll('.project-col'));
const projectModalEl = document.getElementById('projectModal');
const projectModal = new window.bootstrap.Modal(projectModalEl);

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('btn-danger', active);
      b.classList.toggle('btn-outline-light', !active);
      b.classList.toggle('active', active);
    });
    projectCols.forEach((col) => {
      const match = cat === 'all' || col.dataset.cat === cat;
      col.classList.toggle('d-none', !match);
    });
    console.log('Filtered portfolio projects:', cat);
  });
});

document.querySelectorAll('.view-project-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById('projectModalLabel').textContent = btn.dataset.title || 'Project';
    document.getElementById('projectModalStack').textContent = btn.dataset.stack || '';
    document.getElementById('projectModalSummary').textContent = btn.dataset.summary || '';
    projectModal.show();
    console.log('Opened project modal:', btn.dataset.title);
  });
});

document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const fb = document.getElementById('contact-feedback');
  fb.textContent = 'Thank you, ' + (name || 'visitor') + '. Your note was recorded in this preview.';
  fb.classList.remove('d-none');
  console.log('Portfolio contact note submitted by:', name);
});`,
    referenceCode: `<!-- Editable directly inside the DOJO Web Playground (HTML / CSS / JS tabs). -->`,
  },

  // Assignment 14: Responsive E-Commerce Product Listing
  {
    id: 'web-bootstrap-ecommerce',
    subjectId: 'webdev',
    order: 14,
    title: 'Responsive E-Commerce Product Listing',
    shortDescription:
      'Responsive Bootstrap 5 storefront catalog with row-cols grid, category filters, cart counter, and interactive Quick View & Cart modals.',
    conceptNote:
      'Applies Bootstrap responsive column counts (row-cols-1 row-cols-sm-2 row-cols-lg-3), card badges, live cart aggregation, and modal dialogs.',
    kind: 'web-playground',
    availability: 'ready',
    category: 'Bootstrap',
    libraries: ['bootstrap'],
    referenceLanguage: 'HTML/CSS/JS',
    assignmentQuestion:
      'Construct a responsive E-Commerce Product Listing using Bootstrap 5 cards and responsive row-cols utilities. Include category filters, Add to Cart actions updating a live cart badge, a Quick View modal, and a Cart Summary modal.',
    sourceNote:
      'Reconstructed educational implementation powered by locally bundled Bootstrap 5 CSS/JS and offline SVG product visuals.',
    focusTags: ['row-cols Grid', 'Storefront Cards', 'Cart & Quick View Modals'],
    starterHtml: `<nav class="navbar navbar-dark border-bottom border-secondary-subtle store-nav sticky-top">
  <div class="container">
    <span class="navbar-brand fw-semibold mb-0 h1 fs-6">DOJO Hardware Store</span>
    <button
      type="button"
      id="open-cart-btn"
      class="btn btn-sm btn-danger position-relative"
      data-bs-toggle="modal"
      data-bs-target="#cartModal"
    >
      Cart
      <span id="cart-badge" class="badge rounded-pill text-bg-dark ms-1">0</span>
    </button>
  </div>
</nav>

<main class="container py-4">
  <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
    <div>
      <p class="small text-uppercase fw-semibold mb-0 store-accent">Bootstrap 5 · Lab 14</p>
      <h1 class="h4 mb-0">Desk & Audio Collection</h1>
    </div>
    <div class="btn-group btn-group-sm" role="group" aria-label="Filter catalog">
      <button type="button" class="btn btn-danger store-filter active" data-cat="all">All</button>
      <button type="button" class="btn btn-outline-light store-filter" data-cat="Audio">Audio</button>
      <button type="button" class="btn btn-outline-light store-filter" data-cat="Desk">Desk</button>
      <button type="button" class="btn btn-outline-light store-filter" data-cat="Wearable">Wearable</button>
    </div>
  </div>

  <div id="catalog-grid" class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3"></div>
</main>

<!-- Quick View Modal -->
<div class="modal fade" id="quickViewModal" tabindex="-1" aria-labelledby="qvTitle" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content bg-dark text-light border-secondary">
      <div class="modal-header border-secondary-subtle">
        <h2 class="modal-title h5" id="qvTitle">Product</h2>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <img id="qvImg" src="" alt="" class="img-fluid rounded-3 mb-3 border border-secondary-subtle" />
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="badge text-bg-secondary" id="qvCat"></span>
          <strong class="fs-5 store-accent" id="qvPrice"></strong>
        </div>
        <p class="small text-secondary mb-0" id="qvDesc"></p>
      </div>
      <div class="modal-footer border-secondary-subtle">
        <button type="button" class="btn btn-sm btn-outline-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" id="qvAddBtn" class="btn btn-sm btn-danger">Add to Cart</button>
      </div>
    </div>
  </div>
</div>

<!-- Cart Modal -->
<div class="modal fade" id="cartModal" tabindex="-1" aria-labelledby="cartModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content bg-dark text-light border-secondary">
      <div class="modal-header border-secondary-subtle">
        <h2 class="modal-title h5" id="cartModalLabel">Your Cart</h2>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <ul id="cart-items" class="list-group list-group-flush"></ul>
        <p id="cart-empty" class="small text-secondary mb-0">Your cart is currently empty.</p>
      </div>
      <div class="modal-footer border-secondary-subtle justify-content-between">
        <strong id="cart-total">Total: ₹0</strong>
        <div>
          <button type="button" id="clear-cart-btn" class="btn btn-sm btn-outline-secondary me-1">Clear</button>
          <button type="button" class="btn btn-sm btn-danger" data-bs-dismiss="modal">Done</button>
        </div>
      </div>
    </div>
  </div>
</div>`,
    starterCss: `body {
  background: #0d1013;
  color: #f5f0e5;
}

.store-nav {
  background: rgba(13, 16, 19, 0.94);
}

.store-accent {
  color: #ff5138;
}

.product-thumb {
  height: 150px;
  object-fit: cover;
  background: #13171d;
}`,
    starterJs: `const PRODUCTS = [
  {
    id: 'p1',
    name: 'Kuro ANC Headphones',
    category: 'Audio',
    price: 6499,
    img: ${JSON.stringify(DEMO_IMAGES.headphones)},
    desc: 'Closed-back studio wireless headphones with 42-hour battery life and low-latency monitoring.',
  },
  {
    id: 'p2',
    name: 'Tactile 75% Keyboard',
    category: 'Desk',
    price: 4999,
    img: ${JSON.stringify(DEMO_IMAGES.keyboard)},
    desc: 'CNC aluminium frame with hot-swappable tactile switches and sculpted PBT keycaps.',
  },
  {
    id: 'p3',
    name: 'Minimal Field Watch',
    category: 'Wearable',
    price: 3899,
    img: ${JSON.stringify(DEMO_IMAGES.watch)},
    desc: 'Matte steel case with high-contrast vermilion seconds hand and sapphire crystal.',
  },
  {
    id: 'p4',
    name: 'Architect Desk Lamp',
    category: 'Desk',
    price: 2799,
    img: ${JSON.stringify(DEMO_IMAGES.deskLamp)},
    desc: 'Warm 3000K flicker-free LED task lamp engineered for focused late-night study.',
  },
];

let activeCategory = 'all';
let selectedQuickId = null;
const cart = new Map();

const gridEl = document.getElementById('catalog-grid');
const badgeEl = document.getElementById('cart-badge');
const cartListEl = document.getElementById('cart-items');
const cartEmptyEl = document.getElementById('cart-empty');
const cartTotalEl = document.getElementById('cart-total');
const qvModal = new window.bootstrap.Modal(document.getElementById('quickViewModal'));

function renderCatalog() {
  gridEl.textContent = '';
  const visible = PRODUCTS.filter((p) => activeCategory === 'all' || p.category === activeCategory);

  visible.forEach((p) => {
    const col = document.createElement('div');
    col.className = 'col';

    const card = document.createElement('article');
    card.className = 'card h-100 bg-dark text-light border-secondary-subtle';

    const img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.className = 'card-img-top product-thumb';

    const body = document.createElement('div');
    body.className = 'card-body d-flex flex-column';

    const topRow = document.createElement('div');
    topRow.className = 'd-flex justify-content-between align-items-center mb-2';

    const catBadge = document.createElement('span');
    catBadge.className = 'badge text-bg-secondary';
    catBadge.textContent = p.category;

    const priceEl = document.createElement('strong');
    priceEl.className = 'store-accent';
    priceEl.textContent = '₹' + p.price.toLocaleString('en-IN');

    topRow.appendChild(catBadge);
    topRow.appendChild(priceEl);

    const title = document.createElement('h2');
    title.className = 'h6 card-title';
    title.textContent = p.name;

    const desc = document.createElement('p');
    desc.className = 'card-text small text-secondary flex-grow-1';
    desc.textContent = p.desc;

    const actions = document.createElement('div');
    actions.className = 'd-flex gap-2 mt-2';

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-sm btn-danger flex-grow-1';
    addBtn.textContent = 'Add to Cart';
    addBtn.addEventListener('click', () => addToCart(p.id));

    const qvBtn = document.createElement('button');
    qvBtn.type = 'button';
    qvBtn.className = 'btn btn-sm btn-outline-light';
    qvBtn.textContent = 'Quick View';
    qvBtn.addEventListener('click', () => openQuickView(p));

    actions.appendChild(addBtn);
    actions.appendChild(qvBtn);

    body.appendChild(topRow);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(actions);

    card.appendChild(img);
    card.appendChild(body);
    col.appendChild(card);
    gridEl.appendChild(col);
  });
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const qty = (cart.get(productId) || 0) + 1;
  cart.set(productId, qty);
  console.log('Added to cart:', product.name, '(qty ' + qty + ')');
  renderCart();
}

function renderCart() {
  let totalCount = 0;
  let totalAmount = 0;
  cartListEl.textContent = '';

  cart.forEach((qty, id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    totalCount += qty;
    totalAmount += p.price * qty;

    const li = document.createElement('li');
    li.className = 'list-group-item bg-dark text-light border-secondary-subtle d-flex justify-content-between align-items-center px-0';

    const nameSpan = document.createElement('span');
    nameSpan.textContent = p.name + ' × ' + qty;

    const priceSpan = document.createElement('strong');
    priceSpan.textContent = '₹' + (p.price * qty).toLocaleString('en-IN');

    li.appendChild(nameSpan);
    li.appendChild(priceSpan);
    cartListEl.appendChild(li);
  });

  badgeEl.textContent = String(totalCount);
  cartEmptyEl.classList.toggle('d-none', totalCount > 0);
  cartTotalEl.textContent = 'Total: ₹' + totalAmount.toLocaleString('en-IN');
}

function openQuickView(product) {
  selectedQuickId = product.id;
  document.getElementById('qvTitle').textContent = product.name;
  const img = document.getElementById('qvImg');
  img.src = product.img;
  img.alt = product.name;
  document.getElementById('qvCat').textContent = product.category;
  document.getElementById('qvPrice').textContent = '₹' + product.price.toLocaleString('en-IN');
  document.getElementById('qvDesc').textContent = product.desc;
  qvModal.show();
  console.log('Quick View opened:', product.name);
}

document.getElementById('qvAddBtn').addEventListener('click', () => {
  if (selectedQuickId) {
    addToCart(selectedQuickId);
    qvModal.hide();
  }
});

document.getElementById('clear-cart-btn').addEventListener('click', () => {
  cart.clear();
  console.log('Cart cleared');
  renderCart();
});

document.querySelectorAll('.store-filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCategory = btn.dataset.cat || 'all';
    document.querySelectorAll('.store-filter').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('btn-danger', active);
      b.classList.toggle('btn-outline-light', !active);
      b.classList.toggle('active', active);
    });
    console.log('Storefront category:', activeCategory);
    renderCatalog();
  });
});

renderCatalog();
renderCart();`,
    referenceCode: `<!-- Editable directly inside the DOJO Web Playground (HTML / CSS / JS tabs). -->`,
  },

  // Assignment 15: Responsive Dashboard Layout
  {
    id: 'web-bootstrap-dashboard',
    subjectId: 'webdev',
    order: 15,
    title: 'Responsive Dashboard Layout',
    shortDescription:
      'Administrative dashboard built with Bootstrap 5 responsive sidebar, KPI cards, filterable responsive activity table, and modal workflows.',
    conceptNote:
      'Practices Bootstrap flex/grid dashboard composition, responsive table containment (.table-responsive), status badges, and interactive Bootstrap modals.',
    kind: 'web-playground',
    availability: 'ready',
    category: 'Bootstrap',
    libraries: ['bootstrap'],
    referenceLanguage: 'HTML/CSS/JS',
    assignmentQuestion:
      'Build a responsive administrative Dashboard Layout with Bootstrap 5 featuring a responsive sidebar/top navigation, 4 KPI statistics cards, a filterable .table-responsive recent submissions table, and a functional Bootstrap modal to log a new announcement.',
    sourceNote:
      'Reconstructed educational implementation powered by locally bundled Bootstrap 5 CSS and JS with real modal interaction.',
    focusTags: ['Dashboard Shell', 'KPI Cards', 'Responsive Table & Modal'],
    starterHtml: `<div class="container-fluid p-0">
  <div class="row g-0 min-vh-100">
    <!-- Responsive Sidebar -->
    <aside class="col-12 col-lg-3 col-xl-2 dash-sidebar border-end border-secondary-subtle p-3">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="fw-bold small text-uppercase dash-accent">DOJO Admin</span>
        <button
          class="btn btn-sm btn-outline-light d-lg-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#dashNav"
          aria-expanded="false"
          aria-controls="dashNav"
        >
          Menu
        </button>
      </div>
      <nav id="dashNav" class="collapse d-lg-block">
        <ul class="nav nav-pills flex-column gap-1 small">
          <li class="nav-item">
            <button type="button" class="nav-link active w-100 text-start dash-filter-nav" data-status="all">Overview</button>
          </li>
          <li class="nav-item">
            <button type="button" class="nav-link text-light w-100 text-start dash-filter-nav" data-status="Completed">Completed Labs</button>
          </li>
          <li class="nav-item">
            <button type="button" class="nav-link text-light w-100 text-start dash-filter-nav" data-status="Pending">Pending Review</button>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Main Dashboard Content -->
    <main class="col-12 col-lg-9 col-xl-10 p-3 p-md-4">
      <header class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <p class="small text-uppercase mb-0 dash-accent">Bootstrap 5 · Lab 15</p>
          <h1 class="h4 mb-0">Academic Lab Operations</h1>
        </div>
        <button
          type="button"
          class="btn btn-sm btn-danger"
          data-bs-toggle="modal"
          data-bs-target="#newEntryModal"
        >
          + Log Lab Entry
        </button>
      </header>

      <!-- KPI Cards -->
      <section class="row g-3 mb-4" aria-label="Key metrics">
        <div class="col-6 col-xl-3">
          <div class="kpi-card p-3 rounded-3 border border-secondary-subtle">
            <span class="small text-secondary d-block">Total Assignments</span>
            <strong class="fs-4 tabular">47</strong>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="kpi-card p-3 rounded-3 border border-secondary-subtle">
            <span class="small text-secondary d-block">Active Subjects</span>
            <strong class="fs-4 tabular">5</strong>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="kpi-card p-3 rounded-3 border border-secondary-subtle">
            <span class="small text-secondary d-block">Completed Entries</span>
            <strong class="fs-4 tabular text-success" id="kpi-completed">3</strong>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="kpi-card p-3 rounded-3 border border-secondary-subtle">
            <span class="small text-secondary d-block">Pending Reviews</span>
            <strong class="fs-4 tabular text-warning" id="kpi-pending">2</strong>
          </div>
        </div>
      </section>

      <!-- Responsive Activity Table -->
      <section class="kpi-card rounded-3 border border-secondary-subtle p-3">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h2 class="h6 mb-0">Recent Lab Activity</h2>
          <span class="badge text-bg-dark border border-secondary-subtle" id="table-filter-label">Showing: All</span>
        </div>
        <div class="table-responsive">
          <table class="table table-dark table-hover align-middle mb-0 small">
            <thead>
              <tr>
                <th>Student</th>
                <th>Module</th>
                <th>Status</th>
                <th class="text-end">Action</th>
              </tr>
            </thead>
            <tbody id="activity-tbody"></tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
</div>

<!-- Add Entry Bootstrap Modal -->
<div class="modal fade" id="newEntryModal" tabindex="-1" aria-labelledby="newEntryModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content bg-dark text-light border-secondary">
      <div class="modal-header border-secondary-subtle">
        <h2 class="modal-title h5" id="newEntryModalLabel">Log New Lab Entry</h2>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <form id="new-entry-form">
        <div class="modal-body">
          <div class="mb-3">
            <label for="entry-student" class="form-label small">Student Name</label>
            <input id="entry-student" type="text" class="form-control form-control-sm bg-black text-light border-secondary" required placeholder="e.g. Riya Chatterjee" />
          </div>
          <div class="mb-3">
            <label for="entry-module" class="form-label small">Lab Module</label>
            <input id="entry-module" type="text" class="form-control form-control-sm bg-black text-light border-secondary" required placeholder="e.g. Bootstrap Dashboard" />
          </div>
          <div>
            <label for="entry-status" class="form-label small">Status</label>
            <select id="entry-status" class="form-select form-select-sm bg-black text-light border-secondary">
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
        <div class="modal-footer border-secondary-subtle">
          <button type="button" class="btn btn-sm btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
          <button type="submit" class="btn btn-sm btn-danger">Save Entry</button>
        </div>
      </form>
    </div>
  </div>
</div>`,
    starterCss: `body {
  background: #0d1013;
  color: #f5f0e5;
}

.dash-sidebar {
  background: #12161c;
}

.dash-accent {
  color: #ff5138;
  letter-spacing: 0.1em;
}

.kpi-card {
  background: #151a21;
}

.tabular {
  font-variant-numeric: tabular-nums;
}

.nav-pills .nav-link.active {
  background: #ff5138;
  color: #fff;
}`,
    starterJs: `let entries = [
  { id: 1, student: 'Soma Roy', module: 'SQLite Inner Join', status: 'Completed' },
  { id: 2, student: 'Aarav Sen', module: 'jQuery Gallery', status: 'Completed' },
  { id: 3, student: 'Meera Das', module: 'Registration Form', status: 'Pending' },
  { id: 4, student: 'Rohan Roy', module: 'Bootstrap Portfolio', status: 'Completed' },
  { id: 5, student: 'Ananya Bose', module: 'Event Delegation Table', status: 'Pending' },
];

let statusFilter = 'all';
const tbody = document.getElementById('activity-tbody');
const kpiCompleted = document.getElementById('kpi-completed');
const kpiPending = document.getElementById('kpi-pending');
const filterLabel = document.getElementById('table-filter-label');
const entryModal = new window.bootstrap.Modal(document.getElementById('newEntryModal'));

function renderDashboard() {
  const completedCount = entries.filter((e) => e.status === 'Completed').length;
  const pendingCount = entries.filter((e) => e.status === 'Pending').length;
  kpiCompleted.textContent = String(completedCount);
  kpiPending.textContent = String(pendingCount);
  filterLabel.textContent = 'Showing: ' + (statusFilter === 'all' ? 'All' : statusFilter);

  tbody.textContent = '';
  const visible = entries.filter((e) => statusFilter === 'all' || e.status === statusFilter);

  visible.forEach((entry) => {
    const tr = document.createElement('tr');

    const tdStudent = document.createElement('td');
    tdStudent.textContent = entry.student;

    const tdModule = document.createElement('td');
    tdModule.textContent = entry.module;

    const tdStatus = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'badge ' + (entry.status === 'Completed' ? 'text-bg-success' : 'text-bg-warning');
    badge.textContent = entry.status;
    tdStatus.appendChild(badge);

    const tdAction = document.createElement('td');
    tdAction.className = 'text-end';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-outline-light py-0 px-2';
    btn.textContent = entry.status === 'Completed' ? 'Mark Pending' : 'Approve';
    btn.addEventListener('click', () => {
      entry.status = entry.status === 'Completed' ? 'Pending' : 'Completed';
      console.log('Updated status:', entry.student, '->', entry.status);
      renderDashboard();
    });
    tdAction.appendChild(btn);

    tr.appendChild(tdStudent);
    tr.appendChild(tdModule);
    tr.appendChild(tdStatus);
    tr.appendChild(tdAction);
    tbody.appendChild(tr);
  });
}

document.querySelectorAll('.dash-filter-nav').forEach((btn) => {
  btn.addEventListener('click', () => {
    statusFilter = btn.dataset.status || 'all';
    document.querySelectorAll('.dash-filter-nav').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.classList.toggle('text-light', !active);
    });
    console.log('Dashboard filter:', statusFilter);
    renderDashboard();
  });
});

document.getElementById('new-entry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const student = document.getElementById('entry-student').value.trim();
  const mod = document.getElementById('entry-module').value.trim();
  const status = document.getElementById('entry-status').value;
  if (!student || !mod) return;

  entries.unshift({ id: Date.now(), student, module: mod, status });
  event.target.reset();
  entryModal.hide();
  console.log('Logged dashboard entry:', student, '—', mod);
  renderDashboard();
});

renderDashboard();`,
    referenceCode: `<!-- Editable directly inside the DOJO Web Playground (HTML / CSS / JS tabs). -->`,
  },
];
