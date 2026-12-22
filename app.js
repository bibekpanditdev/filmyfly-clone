(() => {
  'use strict';

  const DATA = window.FILMYFLY_DATA;
  if (!DATA) return;

  const {
    SITE_CONFIG,
    CATEGORIES,
    STATIC_PAGES,
    SEO_TAGS,
    validateHttpUrl,
    initCatalog,
    getMovies,
    makePosterDataUri,
    makeScreenshotStripDataUri,
  } = DATA;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getParam(name, fallback = '') {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) ?? fallback;
  }

  function getPageNumber() {
    const raw = parseInt(getParam('page', '1'), 10);
    return Number.isFinite(raw) && raw >= 1 ? raw : 1;
  }

  function resolvePosterSrc(movie, width, height) {
    const custom = validateHttpUrl(movie.posterUrl || '');
    return custom || makePosterDataUri(movie, width, height);
  }

  function resolveScreenshotSrc(movie) {
    const custom = validateHttpUrl(movie.screenshotUrl || '');
    return custom || makeScreenshotStripDataUri(movie);
  }

  function renderHeaderShell(options = {}) {
    const { showHomeBar = false, searchValue = '' } = options;
    const noticeDismissed = sessionStorage.getItem('ff_notice_dismissed') === '1';

    return `
      <div class="A1">
        <a href="./index.html" aria-label="FilmyFly Home">
          <img src="./filmyfly.webp" alt="FilmyFly Logo" width="400" height="60">
        </a>
      </div>
      ${showHomeBar ? `
        <h1>
          <a href="./index.html">FilmyFly Official Website|| Go to HomePage 🏠 ||</a>
        </h1>
      ` : ''}
      <div class="search">
        <form action="./search.html" method="get" role="search">
          <input
            type="text"
            id="site-search"
            name="q"
            value="${escapeHtml(searchValue)}"
            placeholder="Search movies, series..."
            aria-label="Search movies and web series"
          >
          <button type="submit">Search</button>
        </form>
      </div>
      <div class="ff-domain-notice${noticeDismissed ? ' is-hidden' : ''}" role="alert" id="domain-notice">
        <span>
          ⚠️ Avoid FAKE Copies of FilmyFly on Google. Always use
          <a href="./index.html">${escapeHtml(SITE_CONFIG.noticeDomainPrimary)}</a> &amp;
          <a href="./index.html">${escapeHtml(SITE_CONFIG.noticeDomainSecondary)}</a>
        </span>
        <button type="button" class="ff-domain-close" id="domain-notice-close" aria-label="Close notice">&times;</button>
      </div>
    `;
  }

  function renderSeoTagsBlock(tags) {
    const list = (tags && tags.length ? tags : SEO_TAGS);
    const links = list
      .map((tag) => `<a href="./search.html?q=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`)
      .join(', ');
    return `<div class="Atag"><span class="tag-label">Tag:</span> ${links}</div>`;
  }

  function renderFooterShell() {
    return `
      <footer>
        <h1><a href="./guide.html">मूवी डाउनलोड कैसे करें!</a></h1>
        <h2>
          <a href="./page.html?p=disclaimer">Disclaimer</a> |
          <a href="./request.html">Contact/Request Movie</a>
        </h2>
        <h2><a href="./guide.html">How To Download Movies Filmy4wap</a></h2>
        <h2>FilmyFly 2026 - South Hindi Dubbed, Bollywood, Hollywood Movies &amp; Web Series</h2>
        <h2>Powered By: <a href="./index.html">FilmyFly</a></h2>
        <div class="telegram-wrap">
          <a href="./page.html?p=telegram" class="telegram-join">Join Our Telegram</a>
        </div>
        <div class="footer-links">
          <a href="./page.html?p=privacy" class="button button1">Privacy Policy</a>
          <a href="./page.html?p=contact" class="button button2">Contact Us</a>
          <a href="./page.html?p=about" class="button button3">About Us</a>
          <a href="./page.html?p=dmca" class="button button4">DMCA</a>
          <a href="./request.html" class="button button5">Movie Request</a>
        </div>
        <div class="footer-links">
          <a href="./index.html" class="button button2">FilmyFly Home Page</a>
          <a href="./admin.html" class="button button1">Admin Panel</a>
        </div>
        <div class="footer-spacer"></div>
      </footer>
    `;
  }

  function renderMovieRow(movie) {
    const thumb = resolvePosterSrc(movie, 60, 65);
    const fallbackThumb = makePosterDataUri(movie, 60, 65);
    const movieUrl = `./movie.html?id=${encodeURIComponent(movie.id)}`;
    const catUrl = `./category.html?id=${encodeURIComponent(movie.categorySlug)}`;
    return `
      <div class="A10">
        <table>
          <tbody>
            <tr>
              <td class="thumb-cell">
                <a class="row-thumb-link" href="${movieUrl}">
                  <img class="row-thumb" src="${thumb}" data-fallback="${fallbackThumb}" alt="${escapeHtml(movie.shortTitle)}" width="60" height="65" loading="lazy">
                </a>
              </td>
              <td align="left" width="100%">
                <a href="${movieUrl}">
                  <div class="row-title" style="color: ${escapeHtml(movie.color)};">${escapeHtml(movie.title)}</div>
                </a>
                <a href="${catUrl}" class="row-badge" style="background-color: ${escapeHtml(movie.color)};">${escapeHtml(movie.categoryName)}</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function attachImageFallbacks(container) {
    container.querySelectorAll('img[data-fallback]').forEach((img) => {
      img.addEventListener('error', () => {
        const fb = img.getAttribute('data-fallback');
        if (fb && img.src !== fb) {
          img.src = fb;
        }
      });
    });
  }

  function renderPagination(currentPage, totalPages, buildHref) {
    if (totalPages <= 1) return '';
    const items = [];
    if (currentPage > 1) {
      items.push(`<a href="${buildHref(currentPage - 1)}">❮ Prev</a>`);
    } else {
      items.push('<span class="disabled">❮ Prev</span>');
    }

    for (let p = 1; p <= totalPages; p += 1) {
      if (p === currentPage) {
        items.push(`<span class="current">${p}</span>`);
      } else {
        items.push(`<a href="${buildHref(p)}">${p}</a>`);
      }
    }

    if (currentPage < totalPages) {
      items.push(`<a href="${buildHref(currentPage + 1)}">Next ❯</a>`);
    } else {
      items.push('<span class="disabled">Next ❯</span>');
    }

    return `<div class="page" aria-label="Pagination">${items.join('')}</div>`;
  }

  function countMoviesForCategory(cat) {
    const movies = getMovies();
    const targetSlug = cat.aliasOf || cat.slug;
    return movies.filter((m) => m.categorySlug === targetSlug).length;
  }

  function renderCategoryDirectory() {
    const rows = CATEGORIES.map((cat) => {
      const count = countMoviesForCategory(cat);
      return `
        <div class="cat">
          <a href="./category.html?id=${encodeURIComponent(cat.slug)}">
            <span>» ${escapeHtml(cat.name)}</span>
            <span class="cat-count">${count}</span>
          </a>
        </div>
      `;
    }).join('');
    return `<h2>Select Category</h2>${rows}`;
  }

  function bindNoticeClose() {
    const closeBtn = document.getElementById('domain-notice-close');
    const notice = document.getElementById('domain-notice');
    if (closeBtn && notice) {
      closeBtn.addEventListener('click', () => {
        notice.classList.add('is-hidden');
        sessionStorage.setItem('ff_notice_dismissed', '1');
      });
    }
  }

  // --- Page Renderers ---

  function renderHomePage(root) {
    const movies = getMovies();
    const page = getPageNumber();
    const perPage = SITE_CONFIG.itemsPerPage;
    const trending = movies.filter((m) => m.trending);
    const totalPages = Math.max(1, Math.ceil(movies.length / perPage));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * perPage;
    const pageItems = movies.slice(start, start + perPage);

    document.title = safePage > 1
      ? `FilmyFly - Page ${safePage} - South Hindi And Bollywood`
      : 'FilmyFly The Site - South Hindi And Bollywood';

    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: false })}
      ${safePage === 1 && trending.length ? `
        <h2>🔥 Trending Movies &amp; Web Series This Week 🔥</h2>
        <div id="trending-list">${trending.map(renderMovieRow).join('')}</div>
      ` : ''}
      <h2>🔥 Latest Movies ${safePage > 1 ? `(Page ${safePage})` : ''} 🔥</h2>
      <div id="latest-list">${pageItems.map(renderMovieRow).join('')}</div>
      ${renderPagination(safePage, totalPages, (p) => `./index.html?page=${p}`)}
      ${renderCategoryDirectory()}
      <div class="seo-copy">
        <p><strong>FilmyFly</strong> par aapko milte hain latest Bollywood Hindi Movies, South Hindi Dubbed Movie, Hollywood Hindi Movies, Punjabi Movies, Animation Movies, Japanese Anime aur Web Series ke categorized listings 480p, 720p, 1080p aur HEVC ESub labels ke saath.</p>
        <p>Browse by category above, use the top search bar, or manage catalog entries and download links from the <a href="./admin.html">Admin Panel</a>.</p>
      </div>
      ${renderSeoTagsBlock(SEO_TAGS)}
      ${renderFooterShell()}
    `;
    attachImageFallbacks(root);
  }

  function renderCategoryPage(root) {
    const movies = getMovies();
    const slug = getParam('id', CATEGORIES[0].slug);
    const cat = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
    const effectiveSlug = cat.aliasOf || cat.slug;
    const filtered = movies.filter((m) => m.categorySlug === effectiveSlug);

    const page = getPageNumber();
    const perPage = SITE_CONFIG.itemsPerPage;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    document.title = `${cat.name} - FilmyFly`;

    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: true })}
      <h2>${escapeHtml(cat.name)} (${filtered.length})</h2>
      <div id="category-list">
        ${pageItems.length
          ? pageItems.map(renderMovieRow).join('')
          : '<div class="empty-state">No titles found in this category yet.</div>'}
      </div>
      ${renderPagination(safePage, totalPages, (p) => `./category.html?id=${encodeURIComponent(cat.slug)}&page=${p}`)}
      ${renderCategoryDirectory()}
      <div class="seo-copy">
        <p>Showing all listings in <strong>${escapeHtml(cat.name)}</strong> on FilmyFly with 480p, 720p, 1080p, Dual Audio and ESub metadata.</p>
      </div>
      ${renderSeoTagsBlock([cat.name, 'FilmyFly', 'Filmy4wap', '480p', '720p', '1080p', 'ESub'])}
      ${renderFooterShell()}
    `;
    attachImageFallbacks(root);
  }

  function triggerMetadataDownload(movie, qualityLabel) {
    const content = [
      `Title: ${movie.title}`,
      `Category: ${movie.categoryName}`,
      `Selected Quality: ${qualityLabel}`,
      `Genre: ${movie.genre}`,
      `Duration: ${movie.duration}`,
      `Release Date: ${movie.releaseDate}`,
      `Language: ${movie.language}`,
      `Starcast: ${movie.starcast}`,
      `Size Options: ${movie.size}`,
      '',
      `Description: ${movie.description}`,
      '',
      'Note: No link is configured for this resolution yet. Add links via admin.html.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${movie.shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${qualityLabel.toLowerCase().replace(/[^a-z0-9]+/g, '')}-info.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderMovieDetailPage(root) {
    const movies = getMovies();
    const rawId = parseInt(getParam('id', String(movies[0]?.id || 1001)), 10);
    const movie = movies.find((m) => m.id === rawId) || movies[0];
    const posterUri = resolvePosterSrc(movie, 280, 380);
    const fallbackPoster = makePosterDataUri(movie, 280, 380);
    const screenshotUri = resolveScreenshotSrc(movie);
    const fallbackScreenshot = makeScreenshotStripDataUri(movie);
    const links = movie.links || {};

    const sameCategory = movies.filter((m) => m.id !== movie.id && m.categorySlug === movie.categorySlug);
    const others = movies.filter((m) => m.id !== movie.id && m.categorySlug !== movie.categorySlug);
    const related = [...sameCategory, ...others].slice(0, 8);

    const qualityDefs = [
      { key: '480p', label: '480p [SD]', cls: 'bg1' },
      { key: '720p', label: '720p [HD]', cls: 'bg2' },
      { key: '1080p', label: '1080p [Full HD]', cls: 'bg4' },
      { key: '2160p', label: '2160p [4K UHD]', cls: 'bg5' },
    ];

    const qualityButtonsHtml = qualityDefs.map((q) => {
      const hasCustomLink = Boolean(validateHttpUrl(links[q.key] || ''));
      return `
        <button type="button" class="dl-quality-btn ${q.cls}" data-quality="${q.key}">
          ${escapeHtml(q.label)}${hasCustomLink ? ' ✓' : ''}
        </button>
      `;
    }).join('');

    document.title = `${movie.title} » FilmyFly 2026`;

    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: true })}
      <h2>${escapeHtml(movie.title)}</h2>
      <div class="movie-thumb">
        <img class="movie-cover" src="${posterUri}" data-fallback="${fallbackPoster}" alt="${escapeHtml(movie.shortTitle)} Poster" width="280" height="380">
      </div>
      <h2 class="file-info-title">👉File Info👈</h2>
      <div class="movie-info">
        <div class="fname"><strong>Name:</strong> <span class="colora">${escapeHtml(movie.title)}</span></div>
        <div class="fname"><strong>Genre:</strong> <span class="colorb">${escapeHtml(movie.genre)}</span></div>
        <div class="fname"><strong>Duration:</strong> <span class="colorc">${escapeHtml(movie.duration)}</span></div>
        <div class="fname"><strong>Release Date:</strong> <span class="colord">${escapeHtml(movie.releaseDate)}</span></div>
        <div class="fname"><strong>Language:</strong> <span class="colore">${escapeHtml(movie.language)}</span></div>
        <div class="fname"><strong>Starcast:</strong> <span class="colorf">${escapeHtml(movie.starcast)}</span></div>
        <div class="fname"><strong>Size:</strong> <span class="colorg">${escapeHtml(movie.size)}</span></div>
        <div class="fname"><strong>Description:</strong> <span class="colorg">${escapeHtml(movie.description)}</span></div>
      </div>

      <h3>Download This Movie</h3>
      <div class="dlbtn">
        <button type="button" class="dlbtn-action bg2" id="toggle-dl-panel">
          Download 480p 720p 1080p 2160p(4k) [HD]
        </button>
        <div class="dl-panel" id="dl-panel">
          <h4>Select Quality / Format</h4>
          <p>Buttons marked with <strong>✓</strong> open the link configured in <a href="./admin.html">Admin Panel</a>. Unconfigured resolutions download a sample release info sheet (<code>.txt</code>).</p>
          <div class="dl-quality-grid">${qualityButtonsHtml}</div>
          <div class="dl-status" id="dl-status" role="status"></div>
        </div>
      </div>

      <h3>Screenshot</h3>
      <div class="showimage ss">
        <img src="${screenshotUri}" data-fallback="${fallbackScreenshot}" alt="${escapeHtml(movie.shortTitle)} Preview Screenshots" width="760" height="432" loading="lazy">
      </div>

      <h3>Related Movies</h3>
      <div id="related-list">${related.map(renderMovieRow).join('')}</div>

      <div class="brcrmb" aria-label="Breadcrumb">
        <a href="./index.html">Home</a> »
        <a href="./category.html?id=${encodeURIComponent(movie.categorySlug)}">${escapeHtml(movie.categoryName)}</a> »
        <span>${escapeHtml(movie.title)}</span>
      </div>

      ${renderSeoTagsBlock([...(movie.tags || []), movie.categoryName, 'FilmyFly'])}
      ${renderFooterShell()}
    `;

    attachImageFallbacks(root);

    const toggleBtn = document.getElementById('toggle-dl-panel');
    const panel = document.getElementById('dl-panel');
    const statusBox = document.getElementById('dl-status');

    if (toggleBtn && panel) {
      toggleBtn.addEventListener('click', () => {
        panel.classList.toggle('is-open');
      });
    }

    document.querySelectorAll('.dl-quality-btn[data-quality]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-quality');
        const customLink = validateHttpUrl(links[q] || '');
        if (customLink) {
          window.open(customLink, '_blank', 'noopener,noreferrer');
          if (statusBox) {
            statusBox.textContent = `Opened configured ${q} link in a new tab.`;
            statusBox.classList.add('is-visible');
          }
          return;
        }
        if (SITE_CONFIG.downloadMirrorBaseUrl) {
          const target = `${SITE_CONFIG.downloadMirrorBaseUrl.replace(/\/$/, '')}/${movie.id}/${encodeURIComponent(q)}`;
          window.open(target, '_blank', 'noopener,noreferrer');
          return;
        }
        triggerMetadataDownload(movie, q);
        if (statusBox) {
          statusBox.textContent = `No ${q} link set yet — downloaded sample release info sheet for ${movie.shortTitle}. Add links in Admin Panel.`;
          statusBox.classList.add('is-visible');
        }
      });
    });
  }

  function renderSearchPage(root) {
    const movies = getMovies();
    const query = getParam('q', '').trim();
    const catFilter = getParam('cat', '').trim();
    const qLower = query.toLowerCase();

    const matches = movies.filter((m) => {
      if (catFilter && m.categorySlug !== catFilter) return false;
      if (!qLower) return true;
      const haystack = [
        m.title,
        m.shortTitle,
        m.categoryName,
        m.genre,
        m.language,
        m.starcast,
        m.year,
        m.description,
        ...(m.tags || []),
      ].join(' ').toLowerCase();
      return haystack.includes(qLower);
    });

    const page = getPageNumber();
    const perPage = SITE_CONFIG.itemsPerPage;
    const totalPages = Math.max(1, Math.ceil(matches.length / perPage));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * perPage;
    const pageItems = matches.slice(start, start + perPage);

    document.title = query ? `Search: ${query} - FilmyFly` : 'Search Movies - FilmyFly';

    const uniqueCats = CATEGORIES.filter((c) => !c.aliasOf);
    const chips = [
      `<a class="filter-chip${!catFilter ? ' is-active' : ''}" href="./search.html?q=${encodeURIComponent(query)}">All (${movies.length})</a>`,
      ...uniqueCats.map((c) => {
        const active = catFilter === c.slug ? ' is-active' : '';
        return `<a class="filter-chip${active}" href="./search.html?q=${encodeURIComponent(query)}&cat=${encodeURIComponent(c.slug)}">${escapeHtml(c.name)}</a>`;
      }),
    ].join('');

    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: true, searchValue: query })}
      <h2>${query ? `Search Results for "${escapeHtml(query)}" (${matches.length})` : `Browse All Catalog (${matches.length})`}</h2>
      <div class="filter-chips" aria-label="Filter by category">${chips}</div>
      <div id="search-results">
        ${pageItems.length
          ? pageItems.map(renderMovieRow).join('')
          : `<div class="empty-state">No matches found for "<strong>${escapeHtml(query)}</strong>". Try searching for <em>Bollywood</em>, <em>South</em>, <em>Anime</em>, <em>Web Series</em>, or <em>2026</em>, or submit a title on <a href="./request.html">Movie Request</a>.</div>`}
      </div>
      ${renderPagination(
        safePage,
        totalPages,
        (p) => `./search.html?q=${encodeURIComponent(query)}${catFilter ? `&cat=${encodeURIComponent(catFilter)}` : ''}&page=${p}`
      )}
      ${renderCategoryDirectory()}
      ${renderSeoTagsBlock(SEO_TAGS)}
      ${renderFooterShell()}
    `;
    attachImageFallbacks(root);
  }

  function renderGuidePage(root) {
    document.title = 'How To Use & Navigate - FilmyFly';
    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: true })}
      <h2>How To Navigate &amp; Find Movies on FilmyFly</h2>
      <div class="content-box">
        <h4>Step-by-Step Guide (मूवी कैसे खोजें)</h4>
        <ol>
          <li><strong>Use the Search Bar:</strong> Type any movie name, year (e.g. <code>2026</code>), language (<code>Hindi</code>, <code>Dual Audio</code>, <code>Punjabi</code>), or actor in the blue search bar at the top.</li>
          <li><strong>Browse Categories:</strong> Scroll to <em>Select Category</em> on the home page to filter by Bollywood, South Hindi Dubbed, Hollywood, Web Series, Animation, or Japanese Anime.</li>
          <li><strong>Check File Info:</strong> Open any listing to view its full poster, genre, duration, release date, language, starcast, size options, and preview frames.</li>
          <li><strong>Select Quality:</strong> Click the green <em>Download 480p 720p 1080p 2160p(4k) [HD]</em> button to open the resolution picker.</li>
          <li><strong>Manage Catalog &amp; Links:</strong> Site owners can add or edit entries and resolution links in the <a href="./admin.html">Admin Panel</a> and export <code>catalog.json</code> to publish on GitHub Pages.</li>
        </ol>
        <p><a href="./index.html">← Back to FilmyFly Home Page</a></p>
      </div>
      ${renderCategoryDirectory()}
      ${renderFooterShell()}
    `;
  }

  function renderRequestPage(root) {
    document.title = 'Movie Request - FilmyFly';
    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: true })}
      <h2>Request a Movie or Web Series</h2>
      <div class="content-box">
        <p>Submit the movie or web series you want added to the catalog. Requests are saved locally in your browser so you can track them immediately.</p>
        <form class="ff-form" id="movie-request-form">
          <div>
            <label for="req-title">Movie / Web Series Name *</label>
            <input type="text" id="req-title" required placeholder="e.g. Vikram 2 (2026)">
          </div>
          <div>
            <label for="req-category">Category</label>
            <select id="req-category">
              ${CATEGORIES.filter((c) => !c.aliasOf).map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label for="req-language">Preferred Language / Quality</label>
            <input type="text" id="req-language" placeholder="e.g. Hindi Dual Audio, 1080p ESub">
          </div>
          <div>
            <label for="req-notes">Additional Notes</label>
            <textarea id="req-notes" rows="3" placeholder="Optional details..."></textarea>
          </div>
          <button type="submit">Submit Request</button>
          <div class="dl-status" id="req-status" role="status"></div>
        </form>

        <div class="request-list" id="request-list"></div>
      </div>
      ${renderFooterShell()}
    `;

    const STORAGE_KEY = 'ff_movie_requests_v1';
    const form = document.getElementById('movie-request-form');
    const listEl = document.getElementById('request-list');
    const statusEl = document.getElementById('req-status');

    function loadRequests() {
      try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function paintRequests() {
      const items = loadRequests();
      if (!items.length) {
        listEl.innerHTML = '<p><em>No requests submitted yet in this browser.</em></p>';
        return;
      }
      listEl.innerHTML = `
        <h4>Your Submitted Requests (${items.length})</h4>
        ${items.map((item) => `
          <div class="request-item">
            <strong>${escapeHtml(item.title)}</strong> — ${escapeHtml(item.category)}
            ${item.language ? `(${escapeHtml(item.language)})` : ''}
            <br><small>Submitted: ${escapeHtml(item.createdAt)}</small>
            ${item.notes ? `<br>${escapeHtml(item.notes)}` : ''}
          </div>
        `).join('')}
      `;
    }

    paintRequests();

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('req-title').value.trim();
        if (!title) return;
        const entry = {
          title,
          category: document.getElementById('req-category').value,
          language: document.getElementById('req-language').value.trim(),
          notes: document.getElementById('req-notes').value.trim(),
          createdAt: new Date().toLocaleString(),
        };
        const items = loadRequests();
        items.unshift(entry);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 25)));
        form.reset();
        paintRequests();
        if (statusEl) {
          statusEl.textContent = `Request saved for "${title}".`;
          statusEl.classList.add('is-visible');
        }
      });
    }
  }

  function renderStaticPage(root) {
    const key = getParam('p', 'about').toLowerCase();
    const pageData = STATIC_PAGES[key] || STATIC_PAGES.about;

    document.title = `${pageData.title} - FilmyFly`;

    root.innerHTML = `
      ${renderHeaderShell({ showHomeBar: true })}
      <h2>${escapeHtml(pageData.heading)}</h2>
      <div class="content-box">
        ${pageData.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        ${pageData.hasContactForm ? `
          <form class="ff-form" id="contact-form">
            <div>
              <label for="contact-name">Your Name *</label>
              <input type="text" id="contact-name" required placeholder="Enter your name">
            </div>
            <div>
              <label for="contact-email">Email *</label>
              <input type="email" id="contact-email" required placeholder="you@example.com">
            </div>
            <div>
              <label for="contact-message">Message *</label>
              <textarea id="contact-message" rows="4" required placeholder="Write your message..."></textarea>
            </div>
            <button type="submit">Send Message</button>
            <div class="dl-status" id="contact-status" role="status"></div>
          </form>
        ` : ''}
        <p style="margin-top: 14px;"><a href="./index.html">← Back to FilmyFly Home Page</a></p>
      </div>
      ${renderFooterShell()}
    `;

    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');
    if (contactForm && contactStatus) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        contactForm.reset();
        contactStatus.textContent = `Thanks, ${name || 'friend'} — your message has been recorded locally.`;
        contactStatus.classList.add('is-visible');
      });
    }
  }

  window.FILMYFLY_UI = {
    escapeHtml,
    renderHeaderShell,
    renderFooterShell,
    bindNoticeClose,
    resolvePosterSrc,
  };

  document.addEventListener('DOMContentLoaded', async () => {
    const root = document.getElementById('app');
    if (!root) return;

    await initCatalog();

    const pageType = document.body.getAttribute('data-page') || 'home';
    if (pageType === 'admin') {
      return;
    }

    switch (pageType) {
      case 'category':
        renderCategoryPage(root);
        break;
      case 'movie':
        renderMovieDetailPage(root);
        break;
      case 'search':
        renderSearchPage(root);
        break;
      case 'guide':
        renderGuidePage(root);
        break;
      case 'request':
        renderRequestPage(root);
        break;
      case 'static':
        renderStaticPage(root);
        break;
      case 'home':
      default:
        renderHomePage(root);
        break;
    }

    bindNoticeClose();
  });
})();
