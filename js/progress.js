// 进度条组件 - 用于除首页外的流程页面
const steps = [
    { id: 'home', label: '是否约会', icon: 'ri-heart-line' },
    { id: 'food', label: '吃什么', icon: 'ri-restaurant-2-line' },
    { id: 'time', label: '什么时候', icon: 'ri-time-line' },
    { id: 'invite', label: '邀请函', icon: 'ri-mail-send-line' },
];

export function renderProgressBar(currentStep) {
    const currentStepIndex = steps.findIndex(s => s.id === currentStep);

    let html = `<div class="flex justify-center mb-6 slide-up">
        <div class="progress-wrapper flex items-center gap-1 flex-wrap justify-center max-w-full">`;

    steps.forEach((step, index) => {
        const isDone = index < currentStepIndex;
        const isActive = index === currentStepIndex;
        const statusClass = isActive ? 'active' : (isDone ? 'done' : '');
        const clickable = isDone ? 'cursor-pointer' : 'cursor-default';

        html += `
            <div class="progress-step ${statusClass} ${clickable}" data-step="${step.id}">
                <div class="progress-dot">${isDone ? '<i class="ri-check-line"></i>' : `<i class="${step.icon}"></i>`}</div>
                <span class="progress-label">${step.label}</span>
            </div>
        `;

        if (index < steps.length - 1) {
            const lineDone = index < currentStepIndex;
            html += `<div class="progress-line ${lineDone ? 'done' : ''}"></div>`;
        }
    });

    html += `</div></div>`;
    return html;
}

export function initProgressBarEvents() {
    document.querySelectorAll('.progress-step.done').forEach(el => {
        el.addEventListener('click', () => {
            const step = el.dataset.step;
            if (step) {
                window.navigate(step);
            }
        });
    });
}
