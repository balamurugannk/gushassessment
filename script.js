/* ─────────────────────────────────────────
   PRODUCT IMAGE CAROUSEL (Product page)
───────────────────────────────────────── */
const mainImage = document.getElementById("mainImage");
const thumbs    = document.querySelectorAll(".thumb");

if (mainImage && thumbs.length > 0) {
    let current = 0;

    function showImage(index) {
        mainImage.src = thumbs[index].src;
        thumbs.forEach(t => t.classList.remove("active"));
        thumbs[index].classList.add("active");
        current = index;
    }

    thumbs.forEach((thumb, index) => {
        thumb.addEventListener("click", () => showImage(index));
    });

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (nextBtn) {
        nextBtn.onclick = () => {
            current = (current + 1) % thumbs.length;
            showImage(current);
        };
    }

    if (prevBtn) {
        prevBtn.onclick = () => {
            current = (current - 1 + thumbs.length) % thumbs.length;
            showImage(current);
        };
    }

    showImage(0);
}


/* ─────────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────────── */
function toggle(id) {
    const item = document.getElementById(id);
    if (!item) return;

    const isOpen       = item.classList.contains('open');
    const chevronPoly  = item.querySelector('.chevron svg polyline');

    // Close all
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('open');
        const p = el.querySelector('.chevron svg polyline');
        if (p) p.setAttribute('points', '6 9 12 15 18 9');
    });

    // Open clicked (if it was closed)
    if (!isOpen) {
        item.classList.add('open');
        if (chevronPoly) chevronPoly.setAttribute('points', '18 15 12 9 6 15');
    }
}


/* ─────────────────────────────────────────
   INDUSTRY CAROUSEL (Applications section)
───────────────────────────────────────── */
const track   = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (track && prevBtn && nextBtn) {
    let currentIndex = 0;

    function cardWidth() {
        const card = track.querySelector('.card');
        if (!card) return 0;
        const gap = parseInt(getComputedStyle(track).gap) || 14;
        return card.offsetWidth + gap;
    }

    function totalCards() {
        return track.querySelectorAll('.card').length;
    }

    function visibleCount() {
        const cw = cardWidth();
        return cw > 0 ? Math.floor(track.parentElement.offsetWidth / cw) : 1;
    }

    function maxIndex() {
        return Math.max(0, totalCards() - visibleCount());
    }

    function updateButtons() {
        prevBtn.classList.toggle('disabled', currentIndex === 0);
        nextBtn.classList.toggle('disabled', currentIndex >= maxIndex());
    }

    function slide(dir) {
        currentIndex += dir;
        currentIndex  = Math.max(0, Math.min(currentIndex, maxIndex()));
        track.style.transform = `translateX(-${currentIndex * cardWidth()}px)`;
        updateButtons();
    }

    // Expose slide() for onclick in HTML
    window.slide = slide;

    // Touch / swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) slide(diff > 0 ? 1 : -1);
    });

    // Reset on resize
    window.addEventListener('resize', () => {
        currentIndex = 0;
        track.style.transform = 'translateX(0)';
        updateButtons();
    });

    updateButtons();
}


/* ─────────────────────────────────────────
   MANUFACTURING PROCESS TABS
───────────────────────────────────────── */
const panelMap = {
    raw:       'panel-raw',
    extrusion: 'panel-extrusion',
    cooling:   'panel-cooling',
    sizing:    'panel-sizing',
    quality:   'panel-quality',
    marking:   'panel-marking',
    cutting:   'panel-cutting',
    packaging: 'panel-packaging'
};

function setTab(btn, key) {
    const targetId = panelMap[key];
    if (!targetId) return;

    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');

    const panel = document.getElementById(targetId);
    if (panel) panel.style.display = 'flex';
}

// Expose tab functions globally for onclick in HTML
window.toggle = toggle;
window.setTab = setTab;