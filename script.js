
const money = (n) => `$${n.toFixed(2)}`;

// DOM references
const productCards = Array.from(document.querySelectorAll('.product-card'));
const selectedListEl = document.getElementById('selected-list');
const progressFill = document.getElementById('progress-fill');
const countEl = document.getElementById('count');
const discountEl = document.getElementById('discount');
const subtotalEl = document.getElementById('subtotal');
const ctaBtn = document.getElementById('cta');
const ctaLabel = document.getElementById('cta-label');
const toast = document.getElementById('toast');

let selected = [];

productCards.forEach(card => {
  const btn = card.querySelector('.toggle-btn');
  btn.addEventListener('click', () => {
    const id = card.dataset.id;
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);
    const img = card.dataset.img;

    const idx = selected.findIndex(s => s.id === id);
    if (idx === -1) {
      // add with qty 1
      selected.push({ id, name, price, img, qty: 1 });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      btn.querySelector('.label').textContent = 'Added to Bundle';
      btn.querySelector('.plus').textContent = '✓';
    } else {
      // remove
      selected.splice(idx, 1);
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
      btn.querySelector('.label').textContent = 'Add to Bundle';
      btn.querySelector('.plus').textContent = '+';
    }
    renderSidebar();
  });
});

function renderSidebar() {
  // Clear
  selectedListEl.innerHTML = '';

  if (selected.length > 0) {
    selected.forEach(item => {
      const row = document.createElement('div');
      row.className = 'selected-item';
      row.innerHTML = `
        <div class="sel-left">
          <img src="${item.img}" alt="${item.name}">
          <div>
            <div class="meta-name">${item.name}</div>
            <div class="meta-price">${money(item.price)}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="qty">
            <button class="dec" data-id="${item.id}">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="inc" data-id="${item.id}">+</button>
          </div>
          <button class="remove-btn" data-id="${item.id}" title="Remove">🗑</button>
        </div>
      `;
      selectedListEl.appendChild(row);
    });

    const placeholdersNeeded = 3; 
    for (let i = 0; i < placeholdersNeeded; i++) {
      const ph = document.createElement('div');
      ph.className = 'placeholder';
      selectedListEl.appendChild(ph);
    }
  } else {
  
    for (let i = 0; i < 4; i++) {
      const ph = document.createElement('div');
      ph.className = 'placeholder';
      selectedListEl.appendChild(ph);
    }
  }

  selectedListEl.querySelectorAll('.inc').forEach(b => {
    b.addEventListener('click', () => changeQty(b.dataset.id, +1));
  });
  selectedListEl.querySelectorAll('.dec').forEach(b => {
    b.addEventListener('click', () => changeQty(b.dataset.id, -1));
  });
  selectedListEl.querySelectorAll('.remove-btn').forEach(b => {
    b.addEventListener('click', () => removeItem(b.dataset.id));
  });

  updateTotalsAndCTA();
}

function changeQty(id, delta) {
  const it = selected.find(s => s.id === id);
  if (!it) return;
  it.qty += delta;
  if (it.qty <= 0) {
    removeItem(id);
  } else {
    renderSidebar();
  }
}

function removeItem(id) {
  selected = selected.filter(s => s.id !== id);
  const cardBtn = document.querySelector(`.product-card[data-id="${id}"] .toggle-btn`);
  if (cardBtn) {
    cardBtn.classList.remove('active');
    cardBtn.setAttribute('aria-pressed', 'false');
    cardBtn.querySelector('.label').textContent = 'Add to Bundle';
    cardBtn.querySelector('.plus').textContent = '+';
  }
  renderSidebar();
}

function updateTotalsAndCTA() {
  const totalQty = selected.reduce((s, i) => s + i.qty, 0);
  const totalPrice = selected.reduce((s, i) => s + i.qty * i.price, 0);
  const discount = totalQty >= 3 ? totalPrice * 0.3 : 0;
  const subtotal = totalPrice - discount;

  countEl.textContent = totalQty;
  const progressPercent = Math.min((totalQty / 3) * 100, 100);
  progressFill.style.width = `${progressPercent}%`;

  discountEl.textContent = `- ${money(discount)}${ totalQty >= 3 ? ' (30%)' : '' }`;
  subtotalEl.textContent = money(subtotal);

  if (totalQty >= 3) {
    ctaBtn.disabled = false;
    ctaLabel.textContent = 'Add to Cart';
  } else {
    ctaBtn.disabled = true;
    ctaLabel.textContent = `Add ${Math.max(3 - totalQty, 0)} Items to Proceed`;
  }
}

ctaBtn.addEventListener('click', () => {
  if (ctaBtn.disabled) return;

  ctaBtn.disabled = true;
  ctaLabel.textContent = 'Added to Cart ✓';

  showToast('Added to Cart ✓');

  console.log('Selected bundle (simulation):', selected);
});

function showToast(msg) {
  toast.querySelector('.toast-inner').textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.opacity = '1';
  }, 10);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.style.display = 'none', 300);
  }, 1400);
}

renderSidebar();
