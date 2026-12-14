/* ==========================================================================
   Olympic Lax Report — Interactive Application Logic
   ========================================================================== */

(function () {
  const data = window.OLYMPIC_LAX_DATA;
  if (!data) return;

  const state = {
    category: "all",
    format: "sixes"
  };

  // DOM References
  const campaignGridEl = document.getElementById("campaign-grid");
  const campaignCountEl = document.getElementById("campaign-count");
  const campaignTabs = document.querySelectorAll("#campaign-filters .filter-pill");

  const formatPanelEl = document.getElementById("format-panel");
  const formatButtons = document.querySelectorAll(".format-switch__btn");
  const timelineTrackEl = document.getElementById("timeline-track");
  const teamGridEl = document.getElementById("team-grid");

  const mediaModal = document.getElementById("media-modal");
  const modalBody = document.getElementById("modal-body");
  const openPressModalBtn = document.getElementById("open-press-modal-btn");
  const pressPreviewThumbBtn = document.getElementById("press-preview-thumb-btn");

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  // ------------------------------------------------------------------------
  // Utilities
  // ------------------------------------------------------------------------
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ------------------------------------------------------------------------
  // Live LA28 Countdown (Target: July 24, 2028 09:00 PDT / 16:00 UTC)
  // ------------------------------------------------------------------------
  function updateCountdown() {
    const target = Date.UTC(2028, 6, 24, 16, 0, 0);
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");
    const utilEl = document.getElementById("utility-countdown");

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(mins).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(secs).padStart(2, "0");
    if (utilEl) {
      utilEl.textContent = `LA28 Lacrosse Face-Off in ${days} Days • July 24–29, 2028`;
    }
  }

  // ------------------------------------------------------------------------
  // Social Media & Campaign Gallery
  // ------------------------------------------------------------------------
  function getFilteredCampaignMedia() {
    if (state.category === "all") return data.campaignMedia;
    return data.campaignMedia.filter((item) => item.category === state.category);
  }

  function renderCaptionMarkup(item) {
    if (Array.isArray(item.slideCaptions) && item.slideCaptions.length > 0) {
      return `
        <div class="campaign-slides">
          ${item.slideCaptions
            .map(
              (slide) => `
              <div class="campaign-slide-item">
                <strong class="campaign-slide-item__label">${escapeHtml(slide.label)}</strong>
                <p class="campaign-slide-item__text">${escapeHtml(slide.text)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }
    return `<p class="campaign-card__caption">&ldquo;${escapeHtml(item.caption)}&rdquo;</p>`;
  }

  function renderCampaignMedia() {
    if (!campaignGridEl) return;
    const items = getFilteredCampaignMedia();

    if (campaignCountEl) {
      campaignCountEl.textContent = `${items.length} ${items.length === 1 ? "Campaign Piece" : "Campaign Pieces"}`;
    }

    campaignGridEl.innerHTML = items
      .map((item) => {
        const wideClass = item.wide ? " campaign-card--wide" : "";
        return `
          <article class="campaign-card${wideClass}" data-id="${escapeHtml(item.id)}">
            <div class="campaign-card__topbar">
              <div class="campaign-card__handle">
                <span class="campaign-dot campaign-dot--${escapeHtml(item.kickerColor)}" aria-hidden="true"></span>
                <span>${escapeHtml(item.handle)}</span>
              </div>
              <span class="campaign-card__platform">${escapeHtml(item.platform)}</span>
            </div>

            <button
              type="button"
              class="campaign-card__visual"
              data-open-media="${escapeHtml(item.id)}"
              aria-label="Inspect ${escapeHtml(item.title)} full size"
            >
              <img
                src="${escapeHtml(item.imageUrl)}"
                alt="${escapeHtml(item.imageAlt)}"
                loading="lazy"
              />
              <span class="campaign-card__zoom-pill">Click to Expand</span>
            </button>

            <div class="campaign-card__body">
              <div class="campaign-card__meta">
                <span class="material-card__category">${escapeHtml(item.category)}</span>
              </div>
              <h3 class="campaign-card__title">${escapeHtml(item.title)}</h3>
              ${renderCaptionMarkup(item)}
              <p class="campaign-card__hashtags">${escapeHtml(item.hashtags)}</p>

              <div class="campaign-card__footer">
                <button type="button" class="card-open-btn" data-open-media="${escapeHtml(item.id)}">
                  Inspect Graphic &amp; Details &rarr;
                </button>
                <a
                  href="${escapeHtml(item.imageUrl)}"
                  download
                  class="campaign-card__download"
                >
                  Download
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    campaignGridEl.querySelectorAll("[data-open-media]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openMediaModal(btn.getAttribute("data-open-media"));
      });
    });
  }

  // ------------------------------------------------------------------------
  // Format Switcher (Sixes vs Traditional Field)
  // ------------------------------------------------------------------------
  function renderFormat() {
    if (!formatPanelEl) return;
    const list = data.formats[state.format] || data.formats.sixes;
    formatPanelEl.innerHTML = list
      .map(
        (stat) => `
        <article class="format-stat">
          <span class="format-stat__label">${escapeHtml(stat.label)}</span>
          <strong class="format-stat__value">${escapeHtml(stat.value)}</strong>
          <p class="format-stat__desc">${escapeHtml(stat.desc)}</p>
        </article>
      `
      )
      .join("");
  }

  // ------------------------------------------------------------------------
  // Olympic History Timeline & Team Grid
  // ------------------------------------------------------------------------
  function renderTimeline() {
    if (!timelineTrackEl) return;
    timelineTrackEl.innerHTML = data.timeline
      .map(
        (entry) => `
        <article class="timeline-card">
          <span class="timeline-card__year">${escapeHtml(entry.year)}</span>
          <span class="timeline-card__city">${escapeHtml(entry.city)}</span>
          <p class="timeline-card__desc">${escapeHtml(entry.desc)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderTeam() {
    if (!teamGridEl) return;
    teamGridEl.innerHTML = data.teamMembers
      .map(
        (member) => `
        <article class="team-card">
          <div class="team-avatar" style="background:${escapeHtml(member.color)}" aria-hidden="true">
            ${escapeHtml(member.initials)}
          </div>
          <h3 class="team-card__name">${escapeHtml(member.name)}</h3>
          <p class="team-card__role">${escapeHtml(member.role)}</p>
          <p class="team-card__bio">${escapeHtml(member.bio)}</p>
          <a href="${escapeHtml(member.targetSection || "#social-campaign")}" class="team-card__btn">
            View Focus Area &rarr;
          </a>
        </article>
      `
      )
      .join("");
  }

  // ------------------------------------------------------------------------
  // Lightbox / Document Modal
  // ------------------------------------------------------------------------
  function openMediaModal(id) {
    const item = data.campaignMedia.find((entry) => entry.id === id);
    if (!item || !modalBody) return;

    modalBody.innerHTML = `
      <span class="tag tag--la28">${escapeHtml(item.category)} &bull; ${escapeHtml(item.platform)}</span>
      <h2 id="modal-title" class="modal__title">${escapeHtml(item.title)}</h2>
      <p class="modal__meta">
        <strong>Channel / Placement:</strong> ${escapeHtml(item.handle)}
      </p>
      <div class="modal__preview modal__preview--image">
        <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.imageAlt)}" />
      </div>
      ${
        Array.isArray(item.slideCaptions) && item.slideCaptions.length > 0
          ? renderCaptionMarkup(item)
          : `<p class="modal__caption">&ldquo;${escapeHtml(item.caption)}&rdquo;</p>`
      }
      <p class="campaign-card__hashtags">${escapeHtml(item.hashtags)}</p>
      <p>${escapeHtml(item.summary)}</p>
      <ul class="modal__highlights">
        ${item.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
      </ul>
      <div class="modal__actions">
        <a class="btn btn--primary" href="${escapeHtml(item.imageUrl)}" target="_blank" rel="noopener noreferrer">
          Open Full Image
        </a>
        <a class="btn btn--ghost" href="${escapeHtml(item.imageUrl)}" download>
          Download Asset
        </a>
      </div>
    `;

    openModal(mediaModal);
  }

  function openPressReleasePdfModal() {
    if (!modalBody) return;
    modalBody.innerHTML = `
      <span class="tag tag--la28">OFFICIAL PRESS RELEASE &bull; DESIGNED SHEET</span>
      <h2 id="modal-title" class="modal__title">Lacrosse Makes Historic Return in LA 2028 Olympics</h2>
      <p class="modal__meta">
        <strong>Format:</strong> Designed 1-Page Press Release Sheet &bull; <strong>Event:</strong> July 24&ndash;29, 2028
      </p>
      <div class="modal__preview modal__preview--image">
        <img
          src="assets/materials/spmc391-press-release-preview.png"
          alt="Designed 1-page press release sheet: Lacrosse Makes Historic Return in LA 2028 Olympics"
        />
      </div>
      <div class="modal__actions">
        <a class="btn btn--primary" href="assets/materials/spmc391-press-release.pdf" target="_blank" rel="noopener noreferrer">
          Open PDF in New Tab
        </a>
        <a class="btn btn--ghost" href="assets/materials/spmc391-press-release.pdf" download="SPMC-391-Press-Release.pdf">
          Download PDF
        </a>
      </div>
    `;

    openModal(mediaModal);
  }

  function openModal(el) {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    if (!el) return;
    el.hidden = true;
    document.body.style.overflow = "";
  }

  // ------------------------------------------------------------------------
  // Event Bindings
  // ------------------------------------------------------------------------
  campaignTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.category = tab.dataset.category;
      campaignTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderCampaignMedia();
    });
  });

  formatButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.format = btn.dataset.format;
      formatButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderFormat();
    });
  });

  if (openPressModalBtn) {
    openPressModalBtn.addEventListener("click", openPressReleasePdfModal);
  }
  if (pressPreviewThumbBtn) {
    pressPreviewThumbBtn.addEventListener("click", openPressReleasePdfModal);
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(mediaModal));
  });

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const nextHidden = !mobileDrawer.hidden;
      mobileDrawer.hidden = nextHidden;
      mobileMenuBtn.setAttribute("aria-expanded", String(!nextHidden));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(mediaModal);
    }
  });

  // Initial Render
  updateCountdown();
  setInterval(updateCountdown, 1000);
  renderCampaignMedia();
  renderFormat();
  renderTimeline();
  renderTeam();
})();
