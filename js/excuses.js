import { excusesData, generateRandomExcuse } from './data.js';
import { renderProgressBar, initProgressBarEvents } from './progress.js';

// 推托借口页面
export function renderExcuses() {
    const cards = excusesData.map((cat, index) => `
        <div class="option-card slide-up" style="animation-delay: ${index * 0.08}s;" data-category="${index}">
            <div class="flex items-center gap-3 mb-3">
                <span class="card-icon-lg" style="color: ${cat.color};"><i class="${cat.icon}"></i></span>
                <div>
                    <h3 class="text-lg font-bold" style="color: ${cat.color};">${cat.category}</h3>
                    <p class="text-xs text-gray-400">${cat.items.length} 个借口可选</p>
                </div>
            </div>
            <p class="text-sm text-gray-500 leading-relaxed">${cat.items[0].substring(0, 30)}...</p>
        </div>
    `).join('');

    return `
    <div class="page max-w-5xl mx-auto">
        ${renderProgressBar('home')}

        <div class="text-center mb-8 slide-up">
            <div class="page-icon-lg mb-3"><i class="ri-emotion-unhappy-line"></i></div>
            <h1 class="text-3xl md:text-4xl font-bold text-gradient mb-2">哎呀，不约会吗？</h1>
            <p class="text-gray-400">没关系，选一个借口委婉拒绝吧，或者改变主意也行哦~</p>
        </div>

        <div class="card-grid mb-8">
            ${cards}
        </div>

        <!-- 随机生成区 -->
        <div class="text-center mb-8 slide-up" style="animation-delay: 0.4s;">
            <button class="btn-ghost" id="btnRandomExcuse">
                <i class="ri-shuffle-line"></i>
                <span>随机生成一个借口</span>
            </button>
        </div>

        <!-- 改变主意 -->
        <div class="text-center slide-up" style="animation-delay: 0.5s;">
            <div class="inline-block bg-white/70 backdrop-blur rounded-2xl p-6 shadow-lg">
                <p class="text-gray-500 mb-4">想好了吗？其实约会也没那么可怕~</p>
                <button class="btn-primary" id="btnChangeMind">
                    <span>改变主意，去约会！</span>
                    <i class="ri-heart-fill text-xl"></i>
                </button>
            </div>
        </div>

        <!-- 借口详情弹窗 -->
        <div id="excuseModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4" style="background: rgba(0,0,0,0.4);">
            <div class="bg-white rounded-3xl p-8 max-w-lg w-full scale-in relative">
                <button class="absolute top-4 right-5 text-2xl text-gray-300 hover:text-gray-600" id="modalClose"><i class="ri-close-line"></i></button>
                <div id="modalContent"></div>
            </div>
        </div>
    </div>
    `;
}

export function initExcusesEvents() {
    initProgressBarEvents();

    // 点击分类卡片展示完整借口
    document.querySelectorAll('[data-category]').forEach(card => {
        card.addEventListener('click', () => {
            const catIndex = parseInt(card.dataset.category);
            showExcuseModal(excusesData[catIndex]);
        });
    });

    // 随机生成借口
    document.getElementById('btnRandomExcuse').addEventListener('click', () => {
        const randomExcuse = generateRandomExcuse();
        showRandomExcuse(randomExcuse);
    });

    // 改变主意
    document.getElementById('btnChangeMind').addEventListener('click', () => {
        window.showToast('太好啦！那我们开始规划约会吧~');
        setTimeout(() => window.navigate('food'), 600);
    });

    // 弹窗关闭
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('excuseModal').addEventListener('click', (e) => {
        if (e.target.id === 'excuseModal') closeModal();
    });
}

function showExcuseModal(category) {
    const modal = document.getElementById('excuseModal');
    const content = document.getElementById('modalContent');

    const itemsHtml = category.items.map((item, i) => `
        <div class="bg-pink-50 rounded-xl p-4 mb-3 cursor-pointer hover:bg-pink-100 transition-all excuse-item" data-text="${item.replace(/"/g, '&quot;')}">
            <p class="text-gray-700 leading-relaxed">${item}</p>
            <div class="text-right mt-2">
                <span class="text-xs text-pink-400 flex items-center justify-end gap-1"><i class="ri-file-copy-line"></i> 点击复制</span>
            </div>
        </div>
    `).join('');

    content.innerHTML = `
        <div class="text-center mb-5">
            <span class="text-5xl" style="color: ${category.color};"><i class="${category.icon}"></i></span>
            <h2 class="text-2xl font-bold mt-3" style="color: ${category.color};">${category.category}</h2>
            <p class="text-gray-400 text-sm mt-1">选一个最适合你的借口</p>
        </div>
        <div class="max-h-80 overflow-y-auto">${itemsHtml}</div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // 绑定复制事件
    document.querySelectorAll('.excuse-item').forEach(item => {
        item.addEventListener('click', () => {
            copyToClipboard(item.dataset.text);
        });
    });
}

function showRandomExcuse(excuse) {
    const modal = document.getElementById('excuseModal');
    const content = document.getElementById('modalContent');

    content.innerHTML = `
        <div class="text-center">
            <span class="text-5xl text-pink-500"><i class="ri-shuffle-line"></i></span>
            <h2 class="text-2xl font-bold mt-3 text-gradient">随机生成的借口</h2>
            <div class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 mt-5 mb-4">
                <p class="text-gray-700 text-lg leading-relaxed">${excuse}</p>
            </div>
            <button class="btn-primary" id="btnCopyRandom">
                <i class="ri-file-copy-line"></i><span>复制借口</span>
            </button>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    document.getElementById('btnCopyRandom').addEventListener('click', () => {
        copyToClipboard(excuse);
    });
}

function closeModal() {
    const modal = document.getElementById('excuseModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            window.showToast('复制成功！快去发给TA吧~');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        window.showToast('复制成功！快去发给TA吧~');
    } catch (e) {
        window.showToast('复制失败，请手动复制~');
    }
    document.body.removeChild(textarea);
}
