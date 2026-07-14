// 首页 - 约会邀请入口
let rejectCount = 0;

const rejectMessages = [
    '真的不要吗？',
    '要不再想想？',
    '再考虑一下嘛~',
    '你忍心拒绝吗？',
];

export function renderHome() {
    return `
    <div class="page flex flex-col items-center justify-center text-center" style="min-height: 100vh; position: relative;">
        <div class="scale-in" style="animation-delay: 0.1s;">
            <div class="home-heart-icon heartbeat">
                <i class="ri-heart-3-fill"></i>
            </div>
        </div>

        <h1 class="text-4xl md:text-6xl font-bold text-gradient mb-3 scale-in" style="animation-delay: 0.2s;">
            亲爱的，有个问题想问你
        </h1>

        <p class="text-xl md:text-2xl text-gray-500 mb-2 font-script scale-in" style="animation-delay: 0.35s;">
            Would you like to go on a date with me?
        </p>

        <p class="text-lg md:text-xl text-gray-400 mb-10 max-w-md scale-in" style="animation-delay: 0.5s;">
            这个问题我想了很久，希望你能认真考虑一下哦~
        </p>

        <div class="flex flex-col sm:flex-row gap-4 scale-in relative items-center justify-center w-full max-w-xs sm:max-w-none" style="animation-delay: 0.65s;" id="btnContainer">
            <button class="btn-primary bounce-anim" id="btnYes" style="transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); position: relative; z-index: 2;">
                <span>要约会！</span>
                <i class="ri-heart-fill text-xl"></i>
            </button>
            <button class="btn-secondary" id="btnNo" style="transition: all 0.4s ease; position: relative; z-index: 1;">
                <span>不要</span>
                <i class="ri-close-circle-line text-xl"></i>
            </button>
        </div>

        <div class="mt-12 flex flex-wrap gap-6 text-sm text-gray-400 scale-in justify-center" style="animation-delay: 0.8s;">
            <span class="flex items-center gap-1"><i class="ri-rose-line"></i> 浪漫氛围</span>
            <span class="flex items-center gap-1"><i class="ri-restaurant-2-line"></i> 美食选择</span>
            <span class="flex items-center gap-1"><i class="ri-mail-send-line"></i> 精美邀请函</span>
        </div>
    </div>
    `;
}

function showFloatingMessage(text) {
    const msg = document.createElement('div');
    msg.innerHTML = `<i class="ri-heart-pulse-line mr-1"></i>${text}`;
    msg.style.cssText = `
        position: fixed;
        font-size: 1.5rem;
        font-weight: 700;
        color: #ff6b9d;
        background: rgba(255, 255, 255, 0.95);
        padding: 0.8rem 1.6rem;
        border-radius: 9999px;
        box-shadow: 0 8px 25px rgba(255, 107, 157, 0.3);
        z-index: 999;
        pointer-events: none;
        white-space: nowrap;
        border: 2px solid rgba(255, 107, 157, 0.2);
        animation: floatMsg 2.5s ease forwards;
    `;

    // 随机位置（避开顶部和底部）
    const msgWidth = 280;
    const maxX = Math.max(20, window.innerWidth - msgWidth - 20);
    const maxY = window.innerHeight - 120;
    msg.style.left = Math.max(20, Math.random() * maxX) + 'px';
    msg.style.top = Math.max(80, Math.random() * maxY) + 'px';

    document.body.appendChild(msg);

    setTimeout(() => msg.remove(), 2500);
}

export function initHomeEvents() {
    rejectCount = 0;

    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');

    btnYes.addEventListener('click', () => {
        window.showToast('太棒了！让我们开始规划约会吧~');
        setTimeout(() => window.navigate('food'), 600);
    });

    btnNo.addEventListener('click', (e) => {
        e.stopPropagation();

        if (rejectCount >= 4) return;

        rejectCount++;

        // 显示随机位置的浮动消息
        const msgIndex = Math.min(rejectCount - 1, rejectMessages.length - 1);
        showFloatingMessage(rejectMessages[msgIndex]);

        // "要约会"按钮不断放大
        const yesScale = 1 + rejectCount * 0.3;
        btnYes.style.transform = `scale(${yesScale})`;

        // "不要"按钮缩小、变淡
        const noScale = Math.max(0.1, 1 - rejectCount * 0.22);
        btnNo.style.transform = `scale(${noScale})`;
        btnNo.style.opacity = Math.max(0, 1 - rejectCount * 0.25);

        if (rejectCount >= 4) {
            // 第4次后"不要"按钮被完全覆盖
            btnNo.style.opacity = '0';
            btnNo.style.transform = 'scale(0)';
            btnNo.style.pointerEvents = 'none';
            btnNo.style.position = 'absolute';
            btnNo.style.zIndex = '-1';
            btnNo.style.width = '0';
            btnNo.style.height = '0';
            btnNo.style.overflow = 'hidden';

            // "要约会"按钮进一步放大，完全占据位置
            btnYes.style.transform = 'scale(1.8)';
            window.showToast('看来你只能选要约会了~', 3000);
        }
    });
}
