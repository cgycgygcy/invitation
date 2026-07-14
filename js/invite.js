import { dateIdeasData, getRandomQuote } from './data.js';
import { renderProgressBar, initProgressBarEvents } from './progress.js';

// 邀请函页面
let currentQuote = '';

export function renderInvite() {
    const state = window.appState;
    const cuisine = state.selectedCuisine;
    const time = state.selectedTime;

    if (!currentQuote) {
        currentQuote = getRandomQuote();
    }

    const selectedIdeasHtml = state.selectedIdeas.length > 0 ? `
        <div class="invite-ideas-tags">
            <p class="invite-ideas-label">约 会 活 动</p>
            <div class="flex flex-wrap gap-2 justify-center">
                ${state.selectedIdeas.map(idea => `
                    <span class="text-sm bg-purple-50 text-purple-500 px-3 py-1 rounded-full">
                        ${idea.name}
                    </span>
                `).join('')}
            </div>
        </div>
    ` : '';

    const ideasCards = dateIdeasData.map((idea, index) => {
        const isSelected = state.selectedIdeas.some(i => i.id === idea.id);
        return `
        <div class="option-card card-with-bg ${isSelected ? 'selected' : ''} slide-up"
             style="animation-delay: ${index * 0.06}s;"
             data-idea="${idea.id}">
            <div class="card-bg-img" style="background-image: url('${idea.img}');"></div>
            <div class="card-content-overlay">
                <div class="text-center">
                    <div class="card-icon-lg mb-2" style="color: #8A2BE2;"><i class="${idea.icon}"></i></div>
                    <h3 class="text-base font-bold mb-1" style="color: #8A2BE2;">${idea.name}</h3>
                    <p class="text-xs text-gray-500 leading-relaxed">${idea.desc}</p>
                    <div class="mt-2 text-xs text-gray-400 flex items-center justify-center gap-1">
                        <i class="ri-time-line"></i> ${idea.duration}
                    </div>
                    ${isSelected ? '<p class="text-xs text-green-500 mt-2 flex items-center justify-center gap-1"><i class="ri-check-line"></i> 已添加到邀请函</p>' : ''}
                </div>
            </div>
        </div>
        `;
    }).join('');

    return `
    <div class="page max-w-3xl mx-auto">
        ${renderProgressBar('invite')}

        <div class="text-center mb-6 slide-up">
            <div class="page-icon-lg mb-3"><i class="ri-mail-send-line"></i></div>
            <h1 class="text-3xl md:text-4xl font-bold text-gradient mb-2">你的约会邀请函</h1>
            <p class="text-gray-400">已经生成啦，快发给TA吧~</p>
        </div>

        <!-- 邀请函卡片 - 全新设计 -->
        <div class="invitation-card-new mb-8 scale-in" id="invitationCard">
            <!-- 双层边框装饰 -->
            <div class="invite-border-outer"></div>
            <div class="invite-border-inner"></div>

            <!-- 四角装饰已移除 -->

            <div class="invite-inner-content">
                <!-- 顶部标识 -->
                <div class="invite-header">
                    <div class="invite-header-line"></div>
                    <p class="font-script invite-script-title">Date Invitation</p>
                    <div class="invite-header-line"></div>
                </div>
                <p class="invite-subtitle-en">A Romantic Date Invitation</p>

                <!-- 分隔花纹 - 简约花边 -->
                <div class="invite-divider">
                    <span class="invite-divider-line"></span>
                    <span class="invite-divider-icon" aria-hidden="true"><i class="ri-flower-line"></i></span>
                    <span class="invite-divider-line"></span>
                </div>

                <!-- 主标题 -->
                <h2 class="invite-main-title">诚 挚 邀 请 你</h2>
                <p class="invite-main-subtitle">与我共赴一场浪漫之约</p>

                <!-- 信息卡片 - 去除emoji图标，纯文字优雅设计 -->
                <div class="invite-info-row">
                    <div class="invite-info-item">
                        <p class="invite-info-label">菜 系</p>
                        <p class="invite-info-value" style="color: ${cuisine.color};">${cuisine.name}</p>
                        <span class="invite-info-underline" style="background: ${cuisine.color};"></span>
                    </div>
                    <div class="invite-info-divider"></div>
                    <div class="invite-info-item">
                        <p class="invite-info-label">时 间</p>
                        <p class="invite-info-value invite-value-pink">${time.name}</p>
                        <p class="invite-info-time">${time.time}</p>
                    </div>
                    <div class="invite-info-divider"></div>
                    <div class="invite-info-item">
                        <p class="invite-info-label">日 期</p>
                        <input class="invite-info-input invite-value-pink" id="dateInput" type="date" placeholder="选日期" />
                        <span class="invite-info-underline" style="background: #ff6b9d;"></span>
                    </div>
                    <div class="invite-info-divider"></div>
                    <div class="invite-info-item">
                        <p class="invite-info-label">地 点</p>
                        <input class="invite-info-input invite-value-pink" id="locationInput" type="text" placeholder="输入地点" />
                        <span class="invite-info-underline" style="background: #ff6b9d;"></span>
                    </div>
                </div>

                <!-- 浪漫寄语 -->
                <div class="invite-quote-box">
                    <span class="invite-quote-mark" aria-hidden="true"><i class="ri-double-quotes-l"></i></span>
                    <p class="invite-quote-text">${currentQuote}</p>
                    <span class="invite-quote-mark invite-quote-mark-r" aria-hidden="true"><i class="ri-double-quotes-r"></i></span>
                </div>

                ${selectedIdeasHtml}

                <!-- 底部签名 -->
                <div class="invite-footer">
                    <div class="invite-divider">
                        <span class="invite-divider-line"></span>
<span class="invite-divider-icon"><img src="assets/floral-divider.png" alt="floral divider" aria-hidden="true"></span>
                        <span class="invite-divider-line"></span>
                    </div>
                    <p class="invite-footer-text">期 待 你 的 回 复</p>
                    <div class="invite-footer-heart"><i class="ri-heart-3-fill"></i></div>
                </div>
            </div>
        </div>

        <!-- 操作按钮 -->
        <div class="flex flex-wrap gap-3 justify-center mb-8 slide-up" style="animation-delay: 0.3s;">
            <button class="btn-primary" id="btnSaveImg">
                <i class="ri-camera-line"></i><span>保存为图片</span>
            </button>
            <button class="btn-secondary" id="btnShare">
                <i class="ri-share-forward-line"></i><span>分享文字</span>
            </button>
            <button class="btn-ghost" id="btnRefresh">
                <i class="ri-refresh-line"></i><span>换一句邀请语</span>
            </button>
            <button class="btn-ghost" id="btnReselect">
                <i class="ri-arrow-go-back-line"></i><span>重新选择</span>
            </button>
        </div>

        <!-- 更多约会创意 -->
        <div class="mb-4 slide-up" style="animation-delay: 0.4s;">
            <div class="flex items-center gap-2 mb-4">
                <span class="text-2xl text-purple-500"><i class="ri-focus-3-line"></i></span>
                <h2 class="text-xl font-bold text-gray-700">更多约会创意</h2>
            </div>
            <p class="text-sm text-gray-400 mb-4">点击添加到邀请函，让约会更丰富~</p>
        </div>

        <div class="card-grid mb-8">
            ${ideasCards}
        </div>
    </div>
    `;
}

export function initInviteEvents() {
    initProgressBarEvents();

    // 保存为图片
    document.getElementById('btnSaveImg').addEventListener('click', saveAsImage);

    // 分享文字
    document.getElementById('btnShare').addEventListener('click', shareText);

    // 换邀请语
    document.getElementById('btnRefresh').addEventListener('click', () => {
        currentQuote = getRandomQuote();
        const app = document.getElementById('app');
        app.innerHTML = renderInvite();
        initInviteEvents();
        window.showToast('换了一句新的邀请语~');
    });

    // 重新选择
    document.getElementById('btnReselect').addEventListener('click', () => {
        window.appState.selectedCuisine = null;
        window.appState.selectedTime = null;
        window.appState.selectedIdeas = [];
        currentQuote = '';
        window.navigate('food');
    });

    // 约会创意选择
    document.querySelectorAll('[data-idea]').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.idea;
            const idea = dateIdeasData.find(i => i.id === id);
            const state = window.appState;
            const existIdx = state.selectedIdeas.findIndex(i => i.id === id);

            if (existIdx >= 0) {
                state.selectedIdeas.splice(existIdx, 1);
                window.showToast(`已移除「${idea.name}」`);
            } else {
                state.selectedIdeas.push(idea);
                window.showToast(`已添加「${idea.name}」到邀请函`);
            }

            const app = document.getElementById('app');
            app.innerHTML = renderInvite();
            initInviteEvents();
        });
    });
}

function saveAsImage() {
    const card = document.getElementById('invitationCard');
    window.showToast('正在生成图片，请稍候...');

    html2canvas(card, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = '约会邀请函.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        window.showToast('图片已保存！快发给TA吧~');
    }).catch(() => {
        window.showToast('保存失败，请尝试分享文字功能~');
    });
}

function shareText() {
    const state = window.appState;
    const cuisine = state.selectedCuisine;
    const time = state.selectedTime;
    const ideas = state.selectedIdeas;

    let text = `约会邀请函\n\n`;
    text += `我诚挚地邀请你，与我共赴一场浪漫之约\n\n`;
    text += `菜系：${cuisine.name}\n`;
    text += `时间：${time.name}（${time.time}）\n`;
    const dateVal = document.getElementById('dateInput')?.value || '待定';
    const locVal = document.getElementById('locationInput')?.value || '待定';
    text += `日期：${dateVal}\n`;
    text += `地点：${locVal}\n`;

    if (ideas.length > 0) {
        text += `\n约会活动：\n`;
        ideas.forEach(idea => {
            text += `  ${idea.name}\n`;
        });
    }

    text += `\n"${currentQuote}"\n\n`;
    text += `期待你的回复`;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            window.showToast('邀请文字已复制！快去发给TA~');
        }).catch(() => fallbackCopy(text));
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
        window.showToast('邀请文字已复制！快去发给TA~');
    } catch (e) {
        window.showToast('复制失败，请手动复制~');
    }
    document.body.removeChild(textarea);
}