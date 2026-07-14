import { timeSlotsData } from './data.js';
import { renderProgressBar, initProgressBarEvents } from './progress.js';

// 什么时候吃页面
export function renderTime() {
    const state = window.appState;
    const selectedId = state.selectedTime ? state.selectedTime.id : null;
    const cuisine = state.selectedCuisine;

    const cards = timeSlotsData.map((slot, index) => {
        const isSelected = slot.id === selectedId;
        const isMatched = cuisine && slot.matchCuisines.includes(cuisine.name);
        return `
        <div class="option-card ${isSelected ? 'selected' : ''} slide-up"
             style="animation-delay: ${index * 0.08}s;"
             data-time="${slot.id}">
            <div class="text-center">
                <div class="card-icon-xl mb-2" style="color: #ff6b9d;"><i class="${slot.icon}"></i></div>
                <h3 class="text-xl font-bold mb-1" style="color: #ff6b9d;">${slot.name}</h3>
                <p class="text-xs text-gray-400 mb-2">${slot.time}</p>
                <div class="flex flex-wrap gap-1 justify-center mb-2">
                    ${slot.vibe.split('、').map(v => `<span class="text-xs bg-purple-50 text-purple-400 px-2 py-0.5 rounded-full">${v}</span>`).join('')}
                </div>
                ${isMatched ? '<span class="inline-flex items-center gap-1 text-xs bg-green-50 text-green-500 px-2 py-0.5 rounded-full"><i class="ri-check-line"></i> 与你的菜系很搭</span>' : ''}
                ${isSelected ? `
                <div class="mt-3 pt-3 border-t border-pink-200 text-left">
                    <p class="text-sm text-gray-600 leading-relaxed">${slot.desc}</p>
                    <p class="text-xs text-gray-400 mt-2 flex items-start gap-1"><i class="ri-lightbulb-line mt-0.5"></i> ${slot.tips}</p>
                </div>
                ` : ''}
            </div>
        </div>
        `;
    }).join('');

    // 如果已选菜系，显示匹配推荐
    const matchInfo = cuisine ? `
        <div class="bg-white/70 backdrop-blur rounded-2xl p-4 mb-6 text-center slide-up">
            <p class="text-sm text-gray-500">
                你已选择 <span class="font-bold text-pink-500"><i class="${cuisine.icon}"></i> ${cuisine.name}</span>
                ${selectedId ? '' : '，以下时间段都很适合哦~'}
            </p>
        </div>
    ` : '';

    return `
    <div class="page max-w-5xl mx-auto">
        ${renderProgressBar('time')}

        <div class="text-center mb-6 slide-up">
            <div class="page-icon-lg mb-3"><i class="ri-time-line"></i></div>
            <h1 class="text-3xl md:text-4xl font-bold text-gradient mb-2">什么时候吃？</h1>
            <p class="text-gray-400">选一个合适的时间段，安排好你们的约会吧~</p>
        </div>

        ${matchInfo}

        <div class="card-grid mb-8">
            ${cards}
        </div>

        <!-- 生成邀请函按钮 -->
        <div class="text-center slide-up" style="animation-delay: 0.5s;">
            <button class="btn-primary ${!state.selectedTime ? 'opacity-50 cursor-not-allowed' : ''}"
                    id="btnGenerate" ${!state.selectedTime ? 'disabled' : ''}>
                <span>生成约会邀请函</span>
                <i class="ri-mail-send-line text-xl"></i>
            </button>
            ${!state.selectedTime ? '<p class="text-sm text-gray-400 mt-2">请先选择一个时间段哦~</p>' : ''}
        </div>
    </div>
    `;
}

export function initTimeEvents() {
    initProgressBarEvents();

    // 时间选择
    document.querySelectorAll('[data-time]').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.time;
            const slot = timeSlotsData.find(t => t.id === id);
            window.appState.selectedTime = slot;
            const app = document.getElementById('app');
            app.innerHTML = renderTime();
            initTimeEvents();
            window.showToast(`选了「${slot.name}」，期待约会！`);
        });
    });

    // 生成邀请函
    const btnGenerate = document.getElementById('btnGenerate');
    if (btnGenerate && !btnGenerate.disabled) {
        btnGenerate.addEventListener('click', () => {
            window.navigate('invite');
        });
    }
}