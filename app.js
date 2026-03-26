// Using data from data.js: vocabData array
let currentCategoryIndex = 0;
let currentCardIndex = 0;
let isFlipped = false;

// DOM Elements
const views = {
    leadForm: document.getElementById('lead-form-view'),
    home: document.getElementById('home-view'),
    flashcard: document.getElementById('flashcard-view')
};

const leadForm = document.getElementById('lead-form');
const categoryGrid = document.getElementById('category-grid');
const flashcard = document.getElementById('flashcard');
const krText = document.getElementById('kr-text');
const krTextBack = document.getElementById('kr-text-back');
const vnText = document.getElementById('vn-text');
const sttFront = document.getElementById('card-stt-front');
const sttBack = document.getElementById('card-stt-back');
const progressText = document.getElementById('progress-text');
const currentCategoryTitle = document.getElementById('current-category-title');

// Buttons
const backBtn = document.getElementById('back-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const speakBtnFront = document.getElementById('speak-btn-front');
const speakBtnBack = document.getElementById('speak-btn-back');

// Icons array for generic categories
const icons = [
    'fa-plane-arrival', 'fa-suitcase-rolling', 'fa-money-bill-transfer', 
    'fa-taxi', 'fa-hotel', 'fa-utensils', 'fa-bag-shopping', 
    'fa-train-subway', 'fa-hospital', 'fa-store', 'fa-map-location-dot'
];

// Vibrant colors array
const categoryColors = [
    { bg: '#FFF4E5', color: '#F39C12', border: '#fde0b4' }, // Orange
    { bg: '#E3F2FD', color: '#2980B9', border: '#badaf5' }, // Blue
    { bg: '#FDECEF', color: '#E74C3C', border: '#fad1d5' }, // Red
    { bg: '#E8F8F5', color: '#16A085', border: '#c3efdf' }, // Green
    { bg: '#FEF9E7', color: '#D4AC0D', border: '#faeebe' }, // Yellow
    { bg: '#F5EEF8', color: '#8E44AD', border: '#ebd1f5' }  // Purple
];

function init() {
    // Check if user already submitted form
    const isRegistered = localStorage.getItem('hikorean_user');
    if (isRegistered) {
        views.leadForm.classList.remove('active');
        views.home.classList.add('active');
    }

    renderCategories();
    
    // Event Listeners
    leadForm.addEventListener('submit', handleLeadSubmit);
    backBtn.addEventListener('click', goHome);
    
    flashcard.addEventListener('click', (e) => {
        // Prevent flip if clicking on speaker
        if(e.target.closest('.speaker-btn')) return;
        flipCard();
    });
    
    prevBtn.addEventListener('click', prevCard);
    nextBtn.addEventListener('click', nextCard);
    
    speakBtnFront.addEventListener('click', (e) => {
        e.stopPropagation();
        speakKorean();
    });
    speakBtnBack.addEventListener('click', (e) => {
        e.stopPropagation();
        speakKorean();
    });
    
    // Key bindings for web
    document.addEventListener('keydown', (e) => {
        if(views.flashcard.classList.contains('active')) {
            if(e.code === 'Space') {
                e.preventDefault();
                flipCard();
            }
            if(e.code === 'ArrowRight') nextCard();
            if(e.code === 'ArrowLeft') prevCard();
        }
    });

    // Touch swipe for mobile
    let touchstartX = 0;
    let touchendX = 0;
    
    flashcard.addEventListener('touchstart', e => {
        touchstartX = e.changedTouches[0].screenX;
    }, {passive: true});

    flashcard.addEventListener('touchend', e => {
        touchendX = e.changedTouches[0].screenX;
        handleSwipe(e);
    }, {passive: true});

    function handleSwipe(e) {
        if(e?.target?.closest('.speaker-btn')) return;
        
        const threshold = 50;
        if (touchendX < touchstartX - threshold) nextCard(); // swipe left
        if (touchendX > touchstartX + threshold) prevCard(); // swipe right
    }
}

function handleLeadSubmit(e) {
    e.preventDefault();
    
    // Save to local storage
    const userInfo = {
        name: document.getElementById('user-name').value,
        dob: document.getElementById('user-dob').value,
        phone: document.getElementById('user-phone').value,
        level: document.getElementById('user-level').value,
        isStudent: document.querySelector('input[name="is-student"]:checked') ? document.querySelector('input[name="is-student"]:checked').value : 'Không',
        goal: document.getElementById('user-goal').value,
        wantConsulting: document.getElementById('want-consulting').checked ? "Có" : "Không",
        date: new Date().toISOString()
    };
    localStorage.setItem('hikorean_user', JSON.stringify(userInfo));
    
    // Optional: Here you could send this data to a Google Sheet via Fetch API
    console.log("New Lead:", userInfo);
    
    // Transition to Home View
    views.leadForm.style.opacity = '0';
    setTimeout(() => {
        views.leadForm.classList.remove('active');
        views.leadForm.style.opacity = '1';
        views.home.classList.add('active');
    }, 300);
}

function renderCategories() {
    categoryGrid.innerHTML = '';
    
    if(typeof vocabData === 'undefined') {
        categoryGrid.innerHTML = '<p>Lỗi tải dữ liệu. Vui lòng kiểm tra file data.js.</p>';
        return;
    }
    
    vocabData.forEach((category, index) => {
        const iconClass = icons[index % icons.length];
        const col = categoryColors[index % categoryColors.length];
        
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <div class="category-icon" style="background: ${col.bg}; color: ${col.color}; border: 1px solid ${col.border};"><i class="fa-solid ${iconClass}"></i></div>
            <div class="category-title" style="font-size: 1.05rem; font-weight: 800; color: #333;">${category.title}</div>
            <div class="category-count" style="margin-top: 15px; font-size: 0.9rem; background: #f1f3f5; color: #6c757d; font-weight: 600; padding: 6px 16px; border-radius: 20px; display: inline-block;">${category.items.length} câu</div>
        `;
        
        card.addEventListener('click', () => openCategory(index));
        categoryGrid.appendChild(card);
    });
}

function openCategory(index) {
    currentCategoryIndex = index;
    currentCardIndex = 0;
    
    // Update UI
    currentCategoryTitle.textContent = "Chủ đề " + (index + 1);
    
    views.home.classList.remove('active');
    views.flashcard.classList.add('active');
    
    updateCard();
}

function goHome() {
    views.flashcard.classList.remove('active');
    views.home.classList.add('active');
    if(isFlipped) {
        flashcard.classList.remove('is-flipped');
        isFlipped = false;
    }
}

function updateCard() {
    const category = vocabData[currentCategoryIndex];
    if(!category || !category.items[currentCardIndex]) return;
    
    const item = category.items[currentCardIndex];
    
    // Reset flip without animation temporarily
    if(isFlipped) {
        flashcard.style.transition = 'none';
        flashcard.classList.remove('is-flipped');
        isFlipped = false;
        setTimeout(() => {
            flashcard.style.transition = 'transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1)';
        }, 50);
    }
    
    krText.textContent = item.kr;
    krTextBack.textContent = item.kr;
    vnText.textContent = item.vn;
    sttFront.textContent = item.stt;
    sttBack.textContent = item.stt;
    progressText.textContent = `${currentCardIndex + 1}/${category.items.length}`;
}

function flipCard() {
    isFlipped = !isFlipped;
    flashcard.classList.toggle('is-flipped', isFlipped);
}

function nextCard() {
    const category = vocabData[currentCategoryIndex];
    if (currentCardIndex < category.items.length - 1) {
        currentCardIndex++;
        updateCard();
    } else {
        // End of category
        alert('Chúc mừng! Bạn đã hoàn thành chủ đề này 🎉');
        goHome();
    }
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
    }
}

function speakKorean() {
    const category = vocabData[currentCategoryIndex];
    if(!category) return;
    const text = category.items[currentCardIndex].kr;
    
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';
        utterance.rate = 0.85; // Slightly slower for learning
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Trình duyệt của bạn không hỗ trợ phát âm.");
    }
}

// Start app
document.addEventListener('DOMContentLoaded', init);
