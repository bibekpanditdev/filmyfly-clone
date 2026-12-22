(() => {
  'use strict';

  /**
   * Centralized site configuration.
   * Set destinationUrl to your target http/https URL when ready.
   * Left empty by default so no external redirect is hardcoded.
   */
  const SITE_CONFIG = {
    destinationUrl: '',
    shareUrl: window.location.href,
    shareTitle: 'FilmyFly - Latest HD Movies & Web Series at Your Fingertips',
    initialShareCount: '8.7k',
  };

  let activeNotice = null;
  let noticeTimer = null;

  function showNotice(message) {
    if (activeNotice) {
      activeNotice.remove();
      activeNotice = null;
    }
    if (noticeTimer) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'update-notice';
    btn.textContent = message;
    btn.addEventListener('click', () => {
      btn.remove();
      activeNotice = null;
    });

    document.body.appendChild(btn);
    activeNotice = btn;
    noticeTimer = setTimeout(() => {
      if (activeNotice === btn) {
        btn.remove();
        activeNotice = null;
      }
    }, 4500);
  }

  function validateHttpUrl(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch {
      return null;
    }
    return null;
  }

  function showPopupFallback(url) {
    const actionWrap = document.getElementById('action-button');
    if (!actionWrap) return;

    actionWrap.classList.add('has-fallback');
    let help = document.querySelector('.filmyfly-actions .new-tab-help');
    if (!help) {
      help = document.createElement('p');
      help.className = 'new-tab-help';
      actionWrap.insertAdjacentElement('afterend', help);
    }

    help.textContent = 'New tab blocked? ';
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Click here to open';
    help.appendChild(link);
  }

  function bindDestinationButtons() {
    const buttons = document.querySelectorAll('[data-destination]');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const rawTarget = button.getAttribute('data-destination') || SITE_CONFIG.destinationUrl;
        const validUrl = validateHttpUrl(rawTarget);
        if (!validUrl) {
          showNotice('Destination URL is unset. Configure SITE_CONFIG.destinationUrl in app.js.');
          return;
        }

        const win = window.open(validUrl, '_blank', 'noopener,noreferrer');
        if (!win) {
          showPopupFallback(validUrl);
        }
      });
    });
  }

  function bindShareButtons() {
    const countEl = document.getElementById('share-count');
    if (countEl && SITE_CONFIG.initialShareCount) {
      countEl.textContent = SITE_CONFIG.initialShareCount;
    }

    const shareUrl = encodeURIComponent(SITE_CONFIG.shareUrl);
    const shareTitle = encodeURIComponent(SITE_CONFIG.shareTitle);

    const networkUrls = {
      telegram: `https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`,
      whatsapp: `https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      reddit: `https://www.reddit.com/submit?url=${shareUrl}&title=${shareTitle}`,
    };

    document.querySelectorAll('#st-1 .st-btn[data-network]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const network = btn.getAttribute('data-network');
        if (network === 'sharethis') {
          if (navigator.share) {
            try {
              await navigator.share({
                title: SITE_CONFIG.shareTitle,
                url: SITE_CONFIG.shareUrl,
              });
              return;
            } catch {
              // User cancelled native share; fall through to clipboard copy.
            }
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
              await navigator.clipboard.writeText(SITE_CONFIG.shareUrl);
              showNotice('Link copied to clipboard.');
              return;
            } catch {
              // Clipboard unavailable; notify cleanly.
            }
          }
          showNotice(`Share link: ${SITE_CONFIG.shareUrl}`);
          return;
        }

        const target = networkUrls[network];
        if (target) {
          window.open(target, '_blank', 'noopener,noreferrer,width=640,height=520');
        }
      });
    });
  }

  function initFeatureCardReveal() {
    const cards = document.querySelectorAll('.feature-card');
    if (!cards.length) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach((card) => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0px)';
      });
      return;
    }

    cards.forEach((card) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition = 'opacity 0.5s, transform 0.5s';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0px)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card) => observer.observe(card));
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindDestinationButtons();
    bindShareButtons();
    initFeatureCardReveal();
  });
})();
