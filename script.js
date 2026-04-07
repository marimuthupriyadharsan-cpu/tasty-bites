// ── Nav scroll effect ──
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger ──
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  hamburger.classList.toggle('active');
});

// Close nav on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks?.classList.remove('open'));
});

// ── Active nav link ──
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ── Scroll reveal ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

// ── Recipe Data ──
const recipes = [
  {
    id: 1, category: 'indian',
    name: 'Butter Chicken', tag: 'Indian',
    time: '45 min', servings: '4', difficulty: 'Medium',
    desc: 'Creamy, aromatic tomato-based curry with tender chicken pieces, a beloved classic.',
    img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80',
    ingredients: ['500g chicken breast', '200g butter', '400ml tomato puree', '200ml heavy cream', '1 tbsp garam masala', '1 tbsp ginger-garlic paste', '1 tsp kashmiri chilli', '1 tsp cumin', 'Salt to taste', 'Fresh coriander'],
    steps: [
      'Marinate chicken with yogurt, ginger-garlic paste, and spices for 30 minutes.',
      'Grill or pan-sear the chicken until golden and cooked through. Set aside.',
      'Melt butter in a heavy pan, sauté onions until golden.',
      'Add tomato puree, garam masala, and simmer for 15 minutes.',
      'Blend the sauce until smooth, return to pan.',
      'Add cream and grilled chicken. Simmer 10 minutes.',
      'Garnish with coriander and a swirl of cream. Serve with naan.'
    ]
  },
  {
    id: 2, category: 'italian',
    name: 'Spaghetti Carbonara', tag: 'Italian',
    time: '25 min', servings: '2', difficulty: 'Easy',
    desc: 'Silky Roman pasta with pancetta, eggs, and Pecorino — simple perfection.',
    img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80',
    ingredients: ['200g spaghetti', '100g pancetta or guanciale', '3 egg yolks', '50g Pecorino Romano', '30g Parmesan', 'Black pepper', 'Salt', '1 clove garlic'],
    steps: [
      'Cook spaghetti in well-salted water until al dente. Reserve 1 cup pasta water.',
      'Fry pancetta in a dry pan over medium heat until crisp.',
      'Whisk egg yolks with finely grated cheeses and a generous amount of black pepper.',
      'Remove pan from heat. Add hot pasta to pancetta.',
      'Pour egg mixture over pasta, tossing vigorously.',
      'Add pasta water a splash at a time to create a creamy sauce. Never overheat — eggs will scramble.',
      'Serve immediately with extra cheese and cracked pepper.'
    ]
  },
  {
    id: 3, category: 'desserts',
    name: 'Chocolate Lava Cake', tag: 'Dessert',
    time: '30 min', servings: '4', difficulty: 'Medium',
    desc: 'Warm chocolate cake with a molten, flowing center that\'s pure indulgence.',
    img: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=600&q=80',
    ingredients: ['200g dark chocolate', '100g butter', '3 eggs', '3 egg yolks', '60g sugar', '30g flour', 'Pinch of salt', 'Vanilla extract', 'Cocoa powder for dusting', 'Vanilla ice cream to serve'],
    steps: [
      'Preheat oven to 200°C. Butter ramekins and dust with cocoa powder.',
      'Melt chocolate and butter together in a bain-marie or microwave.',
      'Whisk eggs, egg yolks, and sugar until pale and thick.',
      'Fold chocolate mixture into egg mixture gently.',
      'Sift in flour and salt, fold until just combined.',
      'Pour into ramekins. Refrigerate until needed (up to 24h).',
      'Bake for exactly 12 minutes. Edges should be set, center still wobbly.',
      'Unmold immediately and serve with vanilla ice cream.'
    ]
  },
  {
    id: 4, category: 'healthy',
    name: 'Quinoa Buddha Bowl', tag: 'Healthy',
    time: '20 min', servings: '2', difficulty: 'Easy',
    desc: 'Nutrient-packed bowl with roasted vegetables, chickpeas, and tahini dressing.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    ingredients: ['200g quinoa', '1 can chickpeas', '1 avocado', '200g cherry tomatoes', '1 cucumber', '100g spinach', '2 tbsp tahini', '1 lemon', '1 tbsp olive oil', 'Cumin, paprika, salt'],
    steps: [
      'Rinse and cook quinoa in 2x water for 15 minutes. Fluff with a fork.',
      'Drain and dry chickpeas. Toss with olive oil, cumin, paprika, and salt.',
      'Roast chickpeas at 200°C for 20-25 minutes until crispy.',
      'Slice avocado, halve tomatoes, slice cucumber.',
      'Make tahini dressing: whisk tahini, lemon juice, water, salt.',
      'Assemble bowls: quinoa base, then arrange vegetables and chickpeas.',
      'Drizzle generously with tahini dressing and serve.'
    ]
  },
  {
    id: 5, category: 'indian',
    name: 'Palak Paneer', tag: 'Indian',
    time: '35 min', servings: '4', difficulty: 'Easy',
    desc: 'Silky spinach gravy with soft paneer cubes — a vibrant, nourishing classic.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    ingredients: ['250g paneer', '500g fresh spinach', '2 onions', '3 tomatoes', '1 tbsp ginger-garlic paste', '1 tsp cumin', '1 tsp garam masala', '2 tbsp cream', 'Salt', 'Butter'],
    steps: [
      'Blanch spinach in boiling water for 2 minutes. Drain and blend smooth.',
      'Cube paneer and lightly fry until golden. Set aside.',
      'Sauté cumin in butter, then add onions and cook until golden.',
      'Add ginger-garlic paste, tomatoes, and spices. Cook until oil separates.',
      'Add spinach puree and simmer 10 minutes.',
      'Stir in paneer and cream. Heat through gently.',
      'Serve hot with roti or rice.'
    ]
  },
  {
    id: 6, category: 'desserts',
    name: 'Tiramisu', tag: 'Dessert',
    time: '20 min + 4h chill', servings: '8', difficulty: 'Medium',
    desc: 'Italian coffee-soaked ladyfingers layered with mascarpone cream — sheer elegance.',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',
    ingredients: ['300g mascarpone', '4 eggs (separated)', '100g sugar', '200ml strong espresso (cooled)', '200g savoiardi ladyfingers', '2 tbsp Marsala wine', 'Cocoa powder', 'Dark chocolate shavings'],
    steps: [
      'Beat egg yolks with sugar until pale and creamy.',
      'Add mascarpone and mix until smooth.',
      'Whip egg whites to stiff peaks and fold gently into mascarpone mixture.',
      'Mix espresso with Marsala wine in a shallow bowl.',
      'Quickly dip ladyfingers and layer in a dish.',
      'Spread half the mascarpone cream over the first layer.',
      'Repeat layers, finish with cream.',
      'Refrigerate at least 4 hours. Dust with cocoa powder before serving.'
    ]
  }
];

// ── Render recipe cards ──
function renderCards(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = list.length === 0 ? '<p style="color:#9E7A4F;text-align:center;grid-column:1/-1">No recipes found.</p>' :
    list.map(r => `
      <div class="recipe-card reveal" onclick="openDetail(${r.id})">
        <div class="card-img-wrap">
          <img src="${r.img}" alt="${r.name}" loading="lazy">
          <span class="card-tag">${r.tag}</span>
        </div>
        <div class="card-body">
          <h3>${r.name}</h3>
          <p>${r.desc}</p>
          <div class="card-meta">
            <span>⏱ ${r.time}</span>
            <span>🍽 ${r.servings} servings</span>
            <span>⚡ ${r.difficulty}</span>
          </div>
        </div>
      </div>
    `).join('');
  // Re-observe reveal elements
  container.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── Open recipe detail ──
function openDetail(id) {
  const r = recipes.find(x => x.id === id);
  if (!r) return;
  const modal = document.getElementById('recipeDetail');
  if (!modal) return;
  modal.querySelector('.detail-img').src = r.img;
  modal.querySelector('.detail-img').alt = r.name;
  modal.querySelector('.detail-name').textContent = r.name;
  modal.querySelector('.detail-meta').innerHTML =
    `<span>⏱ ${r.time}</span><span>🍽 ${r.servings} servings</span><span>⚡ ${r.difficulty}</span><span>🏷 ${r.tag}</span>`;
  modal.querySelector('.detail-ingredients').innerHTML =
    r.ingredients.map(i => `<li>${i}</li>`).join('');
  modal.querySelector('.detail-steps').innerHTML =
    r.steps.map(s => `<li>${s}</li>`).join('');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  document.getElementById('recipeDetail')?.classList.remove('open');
  document.body.style.overflow = '';
}

// Click backdrop to close
document.getElementById('recipeDetail')?.addEventListener('click', function(e) {
  if (e.target === this) closeDetail();
});

// ── Filter & Search (recipes page) ──
let activeCategory = 'all';

function filterRecipes() {
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const list = recipes.filter(r => {
    const matchCat = activeCategory === 'all' || r.category === activeCategory;
    const matchQ = r.name.toLowerCase().includes(query) || r.desc.toLowerCase().includes(query) || r.tag.toLowerCase().includes(query);
    return matchCat && matchQ;
  });
  renderCards(list, 'recipesGrid');
}

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    filterRecipes();
  });
});

document.getElementById('searchInput')?.addEventListener('input', filterRecipes);

// ── Init pages ──
if (document.getElementById('featuredGrid')) {
  renderCards(recipes.slice(0, 3), 'featuredGrid');
}
if (document.getElementById('recipesGrid')) {
  renderCards(recipes, 'recipesGrid');
}

// ── Contact form ──
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  showToast('🎉 Message sent! We\'ll get back to you soon.');
  this.reset();
});

// ── Toast ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}
