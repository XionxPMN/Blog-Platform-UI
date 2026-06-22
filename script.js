/* =====================================================
   FOLIO JOURNAL — Application State & Runtime Engine
   Modular, Performant, Human-Authored Production Script
   ===================================================== */

'use strict';

const articles = [
  {
    id: 1,
    title: "Why Your Next Programming Language Should Be One You've Never Heard Of",
    snippet: "Beyond JavaScript and Python lies a universe of languages that will permanently change how you think about code — and why you should venture there.",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80",
    readTime: 7,
    date: "June 20, 2026",
    author: "Sam Chen",
    authorInitials: "SC"
  },
  {
    id: 2,
    title: "The Grid Is Dead — Long Live White Space",
    snippet: "After decades of cramming interfaces with content, the most forward-thinking designers are making the radical choice to design with emptiness.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    readTime: 5,
    date: "June 19, 2026",
    author: "Priya Nair",
    authorInitials: "PN"
  },
  {
    id: 3,
    title: "How to Build a Career in Public — Without Burning Out",
    snippet: "Building in public promises community and opportunity. But the pressure to perform growth publicly has a darker side that nobody talks about.",
    category: "Career",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
    readTime: 6,
    date: "June 17, 2026",
    author: "Jordan Mwangi",
    authorInitials: "JM"
  },
  {
    id: 4,
    title: "Morning Rituals of People Who Actually Stick to Them",
    snippet: "Forget 5am wake-ups and cold plunges. The people with the most consistent morning practices all share one counterintuitive trait.",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80",
    readTime: 4,
    date: "June 16, 2026",
    author: "Ava Lindqvist",
    authorInitials: "AL"
  },
  {
    id: 5,
    title: "The Indie Web Is Back — and It's Weirder Than Ever",
    snippet: "A generation of developers are abandoning social platforms and building strange, personal corners of the internet again. Here's why it matters.",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
    readTime: 9,
    date: "June 15, 2026",
    author: "Leo Haruki",
    authorInitials: "LH"
  },
  {
    id: 6,
    title: "Slow Fashion, Fast Change: Inside the Local Brand Revolution",
    snippet: "Small-batch designers in Southeast Asia are rewriting the economics of fashion, one limited run at a time — and consumers are taking notice.",
    category: "Culture",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
    readTime: 8,
    date: "June 14, 2026",
    author: "Nadia Osei",
    authorInitials: "NO"
  },
  {
    id: 7,
    title: "The Neuroscience of Creative Blocks — and How to Break Through",
    snippet: "New research shows the blank-page paralysis isn't laziness. It's your brain performing a very specific self-protective function. Here's how to override it.",
    category: "Science",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80",
    readTime: 7,
    date: "June 13, 2026",
    author: "Dr. Fiona West",
    authorInitials: "FW"
  },
  {
    id: 8,
    title: "What Negotiating My Salary Taught Me About Every Relationship I Have",
    snippet: "The skills that got me a 40% raise at 28 turned out to be the same ones that saved my most important friendships. I didn't expect that.",
    category: "Career",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    readTime: 5,
    date: "June 12, 2026",
    author: "Marcus T.",
    authorInitials: "MT"
  },
  {
    id: 9,
    title: "Color Theory Is a Lie (And Here's a Better Way to Think About Color)",
    snippet: "The color wheel is 350 years old. Modern perceptual science and digital displays have completely overthrown its rules — but design schools still teach it.",
    category: "Design",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80",
    readTime: 10,
    date: "June 11, 2026",
    author: "Yuki Tanaka",
    authorInitials: "YT"
  },
  {
    id: 10,
    title: "I Deleted My Calendar for a Month. Here's What Happened.",
    snippet: "Time blocking, time auditing, time boxing — I tried everything. Then I tried nothing. The results were uncomfortable and surprisingly productive.",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1506784914992-341d4f294efb?auto=format&fit=crop&w=600&q=80",
    readTime: 6,
    date: "June 10, 2026",
    author: "Clara Bose",
    authorInitials: "CB"
  },
  {
    id: 11,
    title: "The Hidden Physics of Music We All Feel But Can't Explain",
    snippet: "Why does a minor chord feel sad? Why does reverb feel 'big'? The answers lie in the physics of sound, evolutionary biology, and the geometry of rooms.",
    category: "Science",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80",
    readTime: 8,
    date: "June 9, 2026",
    author: "Rafael Souza",
    authorInitials: "RS"
  },
  {
    id: 12,
    title: "How Boredom Became the Most Countercultural Act of 2026",
    snippet: "In a world optimized for stimulation, doing absolutely nothing has become a radical, quietly political act. And its practitioners are evangelizing.",
    category: "Culture",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=80",
    readTime: 5,
    date: "June 7, 2026",
    author: "Mei-Lin Park",
    authorInitials: "MP"
  }
];

const state = {
  activeTag: 'All',
  searchQuery: ''
};

const dom = {
  grid:         document.getElementById('articlesGrid'),
  emptyState:   document.getElementById('emptyState'),
  searchInput:  document.getElementById('searchInput'),
  searchClear:  document.getElementById('searchClear'),
  resetBtn:     document.getElementById('resetBtn'),
  tagButtons:   document.querySelectorAll('.tag-btn'),
  countLabel:   document.getElementById('articleCount')
};

function getFilteredArticles() {
  const query = state.searchQuery.toLowerCase().trim();
  return articles.filter(article => {
    const matchesTag  = state.activeTag === 'All' || article.category === state.activeTag;
    const matchesSearch = query === '' ||
      article.title.toLowerCase().includes(query) ||
      article.snippet.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query);
    return matchesTag && matchesSearch;
  });
}

function createCardElement(article) {
  const card = document.createElement('article');
  card.className = 'article-card';

  card.innerHTML = `
    <div class="card-image-wrap">
      <img src="${article.image}" class="card-entry-img" alt="${escapeHtml(article.title)}" loading="lazy" />
    </div>
    <div class="card-body">
      <div class="card-meta-top">
        <span class="tag-pill">${article.category}</span>
        <span class="card-readtime">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          ${article.readTime} min read
        </span>
      </div>
      <h2 class="card-title">${escapeHtml(article.title)}</h2>
      <p class="card-snippet">${escapeHtml(article.snippet)}</p>
      <div class="card-footer">
        <div class="card-author">
          <div class="card-avatar">${escapeHtml(article.authorInitials)}</div>
          <div class="card-author-info">
            <span class="card-author-name">${escapeHtml(article.author)}</span>
            <span class="card-date">${escapeHtml(article.date)}</span>
          </div>
        </div>
        <div class="card-arrow">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </div>
      </div>
    </div>
  `;
  return card;
}

function escapeHtml(str) {
  const map = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' };
  return String(str).replace(/[&<>"']/g, c => map[c]);
}

function renderArticles() {
  const filtered = getFilteredArticles();
  dom.countLabel.textContent = filtered.length;

  const isEmpty = filtered.length === 0;
  dom.emptyState.hidden = !isEmpty;
  dom.grid.hidden = isEmpty;

  if (isEmpty) return;

  dom.grid.innerHTML = '';
  const fragment = document.createDocumentFragment();

  filtered.forEach(article => {
    fragment.appendChild(createCardElement(article));
  });
  dom.grid.appendChild(fragment);
}

dom.tagButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeTag = btn.dataset.tag;
    dom.tagButtons.forEach(b => b.classList.toggle('active', b.dataset.tag === state.activeTag));
    renderArticles();
  });
});

let debounceTimer = null;
dom.searchInput.addEventListener('input', () => {
  state.searchQuery = dom.searchInput.value;
  dom.searchClear.classList.toggle('visible', state.searchQuery.length > 0);
  
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(renderArticles, 80);
});

dom.searchClear.addEventListener('click', () => {
  dom.searchInput.value = '';
  state.searchQuery = '';
  dom.searchClear.classList.remove('visible');
  dom.searchInput.focus();
  renderArticles();
});

dom.resetBtn.addEventListener('click', () => {
  state.activeTag = 'All';
  state.searchQuery = '';
  dom.searchInput.value = '';
  dom.searchClear.classList.remove('visible');
  dom.tagButtons.forEach(b => b.classList.toggle('active', b.dataset.tag === 'All'));
  renderArticles();
});

document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== dom.searchInput) {
    e.preventDefault();
    dom.searchInput.focus();
  }
  if (e.key === 'Escape' && document.activeElement === dom.searchInput) {
    dom.searchInput.blur();
  }
});

/* --- Initial Execution Loop --- */
renderArticles();