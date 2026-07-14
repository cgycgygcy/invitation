import { cuisinesData } from './data.js';
import { renderProgressBar, initProgressBarEvents } from './progress.js';

// 吃什么选择页面
export function renderFood() {
    const state = window.appState;
    const selectedId = state.selectedCuisine ? state.selectedCuisine.id : null;

    const cards = cuisinesData.map((cuisine, index) => {
        const isSelected = cuisine.id === selectedId;
        return `
        <div class="option-card card-with-bg ${isSelected ? 'selected' : ''} slide-up"
             style="animation-delay: ${index * 0.08}s;"
             data-cuisine="${cuisine.id}">
            <div class="card-bg-img" style="background-image: url('${cuisine.img}');"></div>
            <div class="card-content-overlay">
                <div class="text-center">
                    <div class="card-icon-xl mb-3" style="color: ${cuisine.color};"><i class="${cuisine.icon}"></i></div>
                    <h3 class="text-xl font-bold mb-1" style="color: ${cuisine.color};">${cuisine.name}</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">${cuisine.desc}</p>
                    ${isSelected ? `
                    <div class="mt-3 pt-3 border-t border-pink-200 text-left">
                        <p class="text-xs text-gray-400 mb-2 flex items-center gap-1"><i class="ri-sparkling-line"></i> 氛围特点</p>
                        <p class="text-sm text-gray-600">${cuisine.vibe}</p>
                        <p class="text-xs text-gray-400 mt-2 mb-1 flex items-center gap-1"><i class="ri-store-2-line"></i> 推荐餐厅</p>
                        <div class="flex flex-wrap gap-1">
                            ${cuisine.restaurants.map(r => `<span class="text-xs px-2 py-0.5 rounded-full" style="background: ${cuisine.color}15; color: ${cuisine.color};">${r}</span>`).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
        `;
    }).join('');

    return `
    <div class="page max-w-5xl mx-auto">
        ${renderProgressBar('food')}

        <div class="text-center mb-8 slide-up">
            <div class="page-icon-lg mb-3"><i class="ri-restaurant-2-line"></i></div>
            <h1 class="text-3xl md:text-4xl font-bold text-gradient mb-2">今天吃什么？</h1>
            <p class="text-gray-400">选一个心仪的菜系，纠结的话试试转盘吧~</p>
        </div>

        <div class="card-grid mb-8">
            ${cards}
        </div>

        <!-- 转盘功能 -->
        <div class="text-center mb-8 slide-up" style="animation-delay: 0.4s;">
            <button class="btn-ghost" id="btnWheel">
                <i class="ri-compass-3-line"></i>
                <span>选择困难？转盘帮你选！</span>
            </button>
        </div>

        <!-- 继续按钮 -->
        <div class="text-center slide-up" style="animation-delay: 0.5s;">
            <button class="btn-primary ${!state.selectedCuisine ? 'opacity-50 cursor-not-allowed' : ''}"
                    id="btnNext" ${!state.selectedCuisine ? 'disabled' : ''}>
                <span>继续选择时间</span>
                <i class="ri-time-line text-xl"></i>
            </button>
            ${!state.selectedCuisine ? '<p class="text-sm text-gray-400 mt-2">请先选择一个菜系哦~</p>' : ''}
        </div>

        <!-- 转盘弹窗 -->
        <div id="wheelModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4" style="background: rgba(0,0,0,0.4);">
            <div class="bg-white rounded-3xl p-8 max-w-md w-full scale-in relative text-center">
                <button class="absolute top-4 right-5 text-2xl text-gray-300 hover:text-gray-600" id="wheelClose"><i class="ri-close-line"></i></button>
                <h2 class="text-2xl font-bold text-gradient mb-2">美食转盘</h2>
                <p class="text-gray-400 text-sm mb-6">让命运替你做决定吧！</p>
                <div class="wheel-container">
                    <div class="wheel-pointer"></div>
                    <div class="wheel" id="wheel"></div>
                </div>
                <div class="mt-6">
                    <div id="wheelResult" class="text-2xl font-bold text-gradient mb-4" style="min-height: 2rem;"></div>
                    <button class="btn-primary" id="btnSpin">转动转盘</button>
                </div>
            </div>
        </div>
    </div>
    `;
}

export function initFoodEvents() {
    initProgressBarEvents();

    // 菜系选择
    document.querySelectorAll('[data-cuisine]').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.cuisine;
            const cuisine = cuisinesData.find(c => c.id === id);
            window.appState.selectedCuisine = cuisine;
            // 重新渲染当前页
            const app = document.getElementById('app');
            app.innerHTML = renderFood();
            initFoodEvents();
            window.showToast(`选了「${cuisine.name}」，好品味！`);
        });
    });

    // 转盘
    document.getElementById('btnWheel').addEventListener('click', openWheel);
    document.getElementById('wheelClose').addEventListener('click', closeWheel);
    document.getElementById('wheelModal').addEventListener('click', (e) => {
        if (e.target.id === 'wheelModal') closeWheel();
    });
    document.getElementById('btnSpin').addEventListener('click', spinWheel);

    // 继续按钮
    const btnNext = document.getElementById('btnNext');
    if (btnNext && !btnNext.disabled) {
        btnNext.addEventListener('click', () => {
            window.navigate('time');
        });
    }
}

// ===== 转盘功能 =====
function openWheel() {
    const modal = document.getElementById('wheelModal');
    const wheel = document.getElementById('wheel');
    const result = document.getElementById('wheelResult');
    result.textContent = '';
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';

    // 绘制转盘
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#8A2BE2', '#27AE60', '#E67E22'];
    const segments = cuisinesData.length;
    const angle = 360 / segments;

    // 用 conic-gradient 绘制
    let gradient = 'conic-gradient(';
    cuisinesData.forEach((c, i) => {
        gradient += `${colors[i % colors.length]} ${i * angle}deg ${(i + 1) * angle}deg`;
        if (i < segments - 1) gradient += ', ';
    });
    gradient += ')';
    wheel.style.background = gradient;

    // 添加图标标签
    wheel.innerHTML = cuisinesData.map((c, i) => {
        const rotation = i * angle + angle / 2;
        return `
        <div style="
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%) rotate(${rotation}deg) translateY(-90px);
            font-size: 28px;
            color: white;
        "><i class="${c.icon}"></i><span style="display:block;font-size:12px;margin-top:4px;">${c.name}</span></div>
        `;
    }).join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeWheel() {
    const modal = document.getElementById('wheelModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function spinWheel() {
    const wheel = document.getElementById('wheel');
    const result = document.getElementById('wheelResult');
    const btnSpin = document.getElementById('btnSpin');

    btnSpin.disabled = true;
    btnSpin.textContent = '转动中...';
    result.textContent = '';

    const segments = cuisinesData.length;
    const angle = 360 / segments;
    const targetIndex = Math.floor(Math.random() * segments);

    // 至少转5圈 + 随机角度，让指针（顶部）指向目标
    const targetAngle = 360 * 5 + (360 - targetIndex * angle - angle / 2);
    const currentRotation = parseFloat(wheel.style.transform.replace(/[^0-9.-]/g, '')) || 0;
    const finalRotation = currentRotation + targetAngle;

    wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
    wheel.style.transform = `rotate(${finalRotation}deg)`;

    setTimeout(() => {
        const selected = cuisinesData[targetIndex];
        result.innerHTML = `<span class="text-5xl block mb-2" style="color: ${selected.color};"><i class="${selected.icon}"></i></span>就吃「${selected.name}」吧！`;

        // 自动选中该菜系
        window.appState.selectedCuisine = selected;

        btnSpin.disabled = false;
        btnSpin.innerHTML = '再转一次';

        // 添加"就用这个"按钮
        if (!document.getElementById('btnUseThis')) {
            const useBtn = document.createElement('button');
            useBtn.className = 'btn-ghost mt-3 ml-3';
            useBtn.id = 'btnUseThis';
            useBtn.innerHTML = '<span>就用这个！</span>';
            useBtn.addEventListener('click', () => {
                closeWheel();
                const app = document.getElementById('app');
                app.innerHTML = renderFood();
                initFoodEvents();
                window.showToast(`选了「${selected.name}」，好品味！`);
            });
            btnSpin.parentNode.appendChild(useBtn);
        }
    }, 4100);
}