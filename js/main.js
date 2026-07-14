import { initBackground } from './effects.js';
import { initMusicControl } from './music.js';
import { renderHome, initHomeEvents } from './home.js';
import { renderExcuses, initExcusesEvents } from './excuses.js';
import { renderFood, initFoodEvents } from './food.js';
import { renderTime, initTimeEvents } from './time.js';
import { renderInvite, initInviteEvents } from './invite.js';

// ===== 全局状态 =====
const state = {
    currentPage: 'home',
    selectedCuisine: null,
    selectedTime: null,
    selectedIdeas: [],
    completedSteps: [],
};

// 页面配置
const pageConfig = {
    home: { render: renderHome, init: initHomeEvents, step: 0 },
    excuses: { render: renderExcuses, init: initExcusesEvents, step: 0 },
    food: { render: renderFood, init: initFoodEvents, step: 1 },
    time: { render: renderTime, init: initTimeEvents, step: 2 },
    invite: { render: renderInvite, init: initInviteEvents, step: 3 },
};

// ===== 导航函数 =====
function navigate(page) {
    const app = document.getElementById('app');
    state.currentPage = page;

    // 淡出过渡
    app.style.opacity = '0';

    setTimeout(() => {
        const config = pageConfig[page];
        if (!config) return;

        app.innerHTML = config.render();
        app.style.opacity = '1';
        config.init();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

// ===== Toast 提示 =====
function showToast(message, duration = 2500) {
    const toast = document.getElementById('toast');
    toast.innerHTML = `<i class="ri-sparkling-line"></i><span>${message}</span>`;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ===== 暴露全局 =====
window.appState = state;
window.navigate = navigate;
window.showToast = showToast;

// ===== 初始化 =====
function init() {
    const app = document.getElementById('app');
    app.style.transition = 'opacity 0.3s ease';
    app.innerHTML = renderHome();
    initHomeEvents();

    // 初始化背景动画和音乐控件
    initBackground(document.getElementById('bg-canvas-container'));
    initMusicControl();
}

document.addEventListener('DOMContentLoaded', init);
