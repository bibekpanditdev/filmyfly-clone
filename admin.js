(() => {
  'use strict';

  const DATA = window.FILMYFLY_DATA;
  if (!DATA) return;

  const {
    CATEGORIES,
    validateHttpUrl,
    initCatalog,
    getMovies,
    saveMovies,
    resetMovies,
    getNextId,
    makePosterDataUri,
  } = DATA;

  let editingId = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function countLinks(movie) {
    const links = movie.links || {};
    return ['480p', '720p', '1080p', '2160p'].filter((k) => Boolean(validateHttpUrl(links[k] || ''))).length;
  }

  function exportCatalogJson() {
    const payload = JSON.stringify({ updatedAt: new Date().toISOString(), movies: getMovies() }, null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'catalog.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function showAdminStatus(message) {
    const el = document.getElementById('admin-status');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
  }

  function fillFormForEdit(movie) {
    editingId = movie.id;
    document.getElementById('admin-form-heading').textContent = `Edit Listing #${movie.id}`;
    document.getElementById('m-title').value = movie.title || '';
    document.getElementById('m-short-title').value = movie.shortTitle || '';
    document.getElementById('m-year').value = movie.year || '2026';
    document.getElementById('m-category').value = movie.categorySlug || 'bollywood-hindi-movies';
    document.getElementById('m-trending').checked = Boolean(movie.trending);
    document.getElementById('m-genre').value = movie.genre || '';
    document.getElementById('m-duration').value = movie.duration || '';
    document.getElementById('m-release').value = movie.releaseDate || '';
    document.getElementById('m-language').value = movie.language || '';
    document.getElementById('m-starcast').value = movie.starcast || '';
    document.getElementById('m-size').value = movie.size || '';
    document.getElementById('m-description').value = movie.description || '';
    document.getElementById('m-tags').value = (movie.tags || []).join(', ');
    document.getElementById('m-poster-url').value = movie.posterUrl || '';
    document.getElementById('m-screenshot-url').value = movie.screenshotUrl || '';
    document.getElementById('m-link-480p').value = (movie.links && movie.links['480p']) || '';
    document.getElementById('m-link-720p').value = (movie.links && movie.links['720p']) || '';
    document.getElementById('m-link-1080p').value = (movie.links && movie.links['1080p']) || '';
    document.getElementById('m-link-2160p').value = (movie.links && movie.links['2160p']) || '';

    document.getElementById('admin-submit-btn').textContent = 'Update Movie';
    document.getElementById('admin-cancel-btn').style.display = 'inline-flex';
    document.getElementById('admin-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetForm() {
    editingId = null;
    const form = document.getElementById('admin-form');
    if (form) form.reset();
    document.getElementById('m-year').value = '2026';
    document.getElementById('admin-form-heading').textContent = 'Add New Movie / Web Series';
    document.getElementById('admin-submit-btn').textContent = 'Save Movie';
    document.getElementById('admin-cancel-btn').style.display = 'none';
  }

  function renderTable() {
    const tbody = document.getElementById('admin-table-body');
    const countBadge = document.getElementById('admin-total-count');
    if (!tbody) return;

    const searchVal = (document.getElementById('admin-filter-search')?.value || '').trim().toLowerCase();
    const catVal = document.getElementById('admin-filter-category')?.value || '';
    const movies = getMovies();

    if (countBadge) {
      countBadge.textContent = `${movies.length} total listings`;
    }

    const filtered = movies.filter((m) => {
      if (catVal && m.categorySlug !== catVal) return false;
      if (!searchVal) return true;
      return `${m.title} ${m.categoryName} ${m.language} ${m.year} ${m.id}`.toLowerCase().includes(searchVal);
    });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:16px;">No matching listings.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map((m) => {
      const thumb = validateHttpUrl(m.posterUrl || '') || makePosterDataUri(m, 60, 65);
      const linkCount = countLinks(m);
      return `
        <tr>
          <td>
            <img src="${thumb}" alt="${escapeHtml(m.shortTitle)}" width="40" height="44" style="border-radius:3px;border:1px solid #ccc;object-fit:cover;display:block;">
          </td>
          <td>
            <strong style="color:${escapeHtml(m.color)};">${escapeHtml(m.title)}</strong>
            ${m.trending ? ' <span class="row-badge" style="background:#c40000;">Trending</span>' : ''}
            <br><small>ID #${m.id} • ${escapeHtml(m.language)} • ${escapeHtml(m.year)}</small>
          </td>
          <td>
            <span class="row-badge" style="background:${escapeHtml(m.color)};">${escapeHtml(m.categoryName)}</span>
          </td>
          <td><strong>${linkCount}/4</strong> links</td>
          <td>
            <div class="admin-row-actions">
              <a class="admin-mini-btn" href="./movie.html?id=${encodeURIComponent(m.id)}">View</a>
              <button type="button" class="admin-mini-btn" data-edit-id="${m.id}">Edit</button>
              <button type="button" class="admin-mini-btn is-danger" data-delete-id="${m.id}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-edit-id'));
        const target = getMovies().find((m) => m.id === id);
        if (target) fillFormForEdit(target);
      });
    });

    tbody.querySelectorAll('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-delete-id'));
        const next = getMovies().filter((m) => m.id !== id);
        saveMovies(next);
        if (editingId === id) resetForm();
        renderTable();
        showAdminStatus(`Deleted listing #${id}. Export catalog.json when ready to publish.`);
      });
    });
  }

  function renderAdminPage(root) {
    const UI = window.FILMYFLY_UI;
    const uniqueCats = CATEGORIES.filter((c) => !c.aliasOf);
    const catOptions = uniqueCats
      .map((c) => `<option value="${escapeHtml(c.slug)}">${escapeHtml(c.name)}</option>`)
      .join('');

    root.innerHTML = `
      ${UI.renderHeaderShell({ showHomeBar: true })}
      <h2>⚙️ FilmyFly Admin Panel — Upload &amp; Manage Movies &amp; Links</h2>
      <div class="admin-wrap">
        <div class="admin-toolbar">
          <div>
            <strong>Catalog Manager</strong> — <span id="admin-total-count">0 total listings</span>
            <br><small>Changes save instantly in this browser. Click <strong>Export catalog.json</strong> and commit it to GitHub to publish for all visitors.</small>
          </div>
          <div class="admin-toolbar-actions">
            <a href="./index.html" class="admin-btn is-muted">View Site</a>
            <button type="button" class="admin-btn is-green" id="admin-export-btn">Export catalog.json</button>
            <label class="admin-btn" style="margin:0;">
              Import JSON
              <input type="file" id="admin-import-input" accept="application/json,.json" style="display:none;">
            </label>
            <button type="button" class="admin-btn is-red" id="admin-reset-btn">Reset Defaults</button>
          </div>
        </div>

        <div class="dl-status" id="admin-status" role="status" style="margin-bottom:12px;"></div>

        <h3 id="admin-form-heading">Add New Movie / Web Series</h3>
        <form class="admin-form-grid" id="admin-form">
          <div class="full-span">
            <label for="m-title">Full Release Title *</label>
            <input type="text" id="m-title" required placeholder="e.g. Operation Meridian (2026) (Hindi + Tamil) Dual Audio UnCut South Movie HD ESub">
          </div>

          <div>
            <label for="m-short-title">Short Poster Title</label>
            <input type="text" id="m-short-title" placeholder="e.g. OPERATION MERIDIAN">
          </div>

          <div>
            <label for="m-category">Category *</label>
            <select id="m-category" required>${catOptions}</select>
          </div>

          <div>
            <label for="m-year">Year</label>
            <input type="text" id="m-year" value="2026" placeholder="2026">
          </div>

          <div>
            <label for="m-language">Language</label>
            <input type="text" id="m-language" placeholder="e.g. Hindi + English (Dual Audio)">
          </div>

          <div>
            <label for="m-genre">Genre</label>
            <input type="text" id="m-genre" placeholder="e.g. Action, Thriller, Drama">
          </div>

          <div>
            <label for="m-duration">Duration</label>
            <input type="text" id="m-duration" placeholder="e.g. 2h 20min or 8 Episodes">
          </div>

          <div>
            <label for="m-release">Release Date</label>
            <input type="text" id="m-release" placeholder="e.g. 22 December 2026">
          </div>

          <div>
            <label for="m-size">File Sizes</label>
            <input type="text" id="m-size" placeholder="e.g. 420MB / 1.1GB / 2.4GB / 5.0GB">
          </div>

          <div class="full-span">
            <label for="m-starcast">Starcast</label>
            <input type="text" id="m-starcast" placeholder="Actor 1, Actor 2, Actor 3">
          </div>

          <div class="full-span">
            <label for="m-description">Description</label>
            <textarea id="m-description" rows="3" placeholder="Short plot summary..."></textarea>
          </div>

          <div>
            <label for="m-poster-url">Poster Image URL (optional — auto-generated if blank)</label>
            <input type="url" id="m-poster-url" placeholder="https://example.com/poster.jpg">
          </div>

          <div>
            <label for="m-screenshot-url">Screenshot Image URL (optional — auto-generated if blank)</label>
            <input type="url" id="m-screenshot-url" placeholder="https://example.com/screenshots.jpg">
          </div>

          <div class="full-span">
            <label for="m-tags">Tags (comma-separated)</label>
            <input type="text" id="m-tags" placeholder="Bollywood, Dual Audio, 1080p, ESub">
          </div>

          <div class="full-span admin-links-box">
            <strong>Download / Stream Links (https://...)</strong>
            <div class="admin-links-grid">
              <div>
                <label for="m-link-480p">480p [SD] Link</label>
                <input type="url" id="m-link-480p" placeholder="https://...">
              </div>
              <div>
                <label for="m-link-720p">720p [HD] Link</label>
                <input type="url" id="m-link-720p" placeholder="https://...">
              </div>
              <div>
                <label for="m-link-1080p">1080p [Full HD] Link</label>
                <input type="url" id="m-link-1080p" placeholder="https://...">
              </div>
              <div>
                <label for="m-link-2160p">2160p [4K UHD] Link</label>
                <input type="url" id="m-link-2160p" placeholder="https://...">
              </div>
            </div>
          </div>

          <div class="full-span admin-checkbox-row">
            <input type="checkbox" id="m-trending">
            <label for="m-trending" style="margin:0;">Pin to "Trending Movies &amp; Web Series This Week" on Homepage</label>
          </div>

          <div class="full-span" style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" class="admin-btn is-green" id="admin-submit-btn">Save Movie</button>
            <button type="button" class="admin-btn is-muted" id="admin-cancel-btn" style="display:none;">Cancel Edit</button>
          </div>
        </form>

        <h3>Manage Existing Listings</h3>
        <div class="admin-filter-bar" style="margin-top:10px;">
          <input type="text" id="admin-filter-search" placeholder="Filter by title, language, year, or ID...">
          <select id="admin-filter-category">
            <option value="">All Categories</option>
            ${catOptions}
          </select>
        </div>

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Poster</th>
                <th>Title</th>
                <th>Category</th>
                <th>Links</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="admin-table-body"></tbody>
          </table>
        </div>
      </div>
      ${UI.renderFooterShell()}
    `;

    UI.bindNoticeClose();
    renderTable();

    document.getElementById('admin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('m-title').value.trim();
      if (!title) return;

      const catSlug = document.getElementById('m-category').value;
      const cat = CATEGORIES.find((c) => c.slug === catSlug) || CATEGORIES[1];
      const existing = editingId !== null ? getMovies().find((m) => m.id === editingId) : null;

      const entry = {
        id: existing ? existing.id : getNextId(),
        trending: document.getElementById('m-trending').checked,
        title,
        shortTitle: document.getElementById('m-short-title').value.trim() || title.split('(')[0].trim().toUpperCase().slice(0, 28),
        year: document.getElementById('m-year').value.trim() || '2026',
        categorySlug: cat.aliasOf || cat.slug,
        categoryName: cat.name,
        color: cat.color,
        palette: existing ? existing.palette : ['#182032', '#264673', '#ffdd95'],
        genre: document.getElementById('m-genre').value.trim() || 'Drama',
        duration: document.getElementById('m-duration').value.trim() || '2h 00min',
        releaseDate: document.getElementById('m-release').value.trim() || '2026',
        language: document.getElementById('m-language').value.trim() || 'Hindi',
        starcast: document.getElementById('m-starcast').value.trim() || 'TBA',
        size: document.getElementById('m-size').value.trim() || '400MB / 1.0GB / 2.2GB',
        description: document.getElementById('m-description').value.trim(),
        posterUrl: document.getElementById('m-poster-url').value.trim(),
        screenshotUrl: document.getElementById('m-screenshot-url').value.trim(),
        tags: document.getElementById('m-tags').value.split(',').map((t) => t.trim()).filter(Boolean),
        links: {
          '480p': document.getElementById('m-link-480p').value.trim(),
          '720p': document.getElementById('m-link-720p').value.trim(),
          '1080p': document.getElementById('m-link-1080p').value.trim(),
          '2160p': document.getElementById('m-link-2160p').value.trim(),
        },
      };

      const list = getMovies().slice();
      if (existing) {
        const idx = list.findIndex((m) => m.id === existing.id);
        list[idx] = entry;
        saveMovies(list);
        showAdminStatus(`Updated #${entry.id} "${entry.title}".`);
      } else {
        list.unshift(entry);
        saveMovies(list);
        showAdminStatus(`Added #${entry.id} "${entry.title}" to the top of Latest Movies.`);
      }

      resetForm();
      renderTable();
    });

    document.getElementById('admin-cancel-btn').addEventListener('click', resetForm);
    document.getElementById('admin-export-btn').addEventListener('click', () => {
      exportCatalogJson();
      showAdminStatus('Exported catalog.json. Place it in the repo root and push to GitHub to publish for all visitors.');
    });

    document.getElementById('admin-import-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.movies) ? parsed.movies : null);
        if (!list || !list.length) {
          showAdminStatus('Import failed: JSON must contain a non-empty movies array.');
          return;
        }
        saveMovies(list);
        resetForm();
        renderTable();
        showAdminStatus(`Imported ${list.length} listings from ${file.name}.`);
      } catch {
        showAdminStatus('Import failed: invalid JSON file.');
      } finally {
        e.target.value = '';
      }
    });

    document.getElementById('admin-reset-btn').addEventListener('click', () => {
      resetMovies();
      resetForm();
      renderTable();
      showAdminStatus('Restored default built-in catalog.');
    });

    document.getElementById('admin-filter-search').addEventListener('input', renderTable);
    document.getElementById('admin-filter-category').addEventListener('change', renderTable);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const root = document.getElementById('app');
    if (!root || document.body.getAttribute('data-page') !== 'admin') return;
    await initCatalog();
    renderAdminPage(root);
  });
})();
