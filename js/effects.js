// 背景粒子动画效果：CSS绘制飘动爱心 + 星空闪烁
export function initBackground(container) {
    if (!container) return;

    // 星空粒子（常驻闪烁）
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return; // Respect user accessibility preference

    for (let i = 0; i < 20; i++) {
        const star = document.createElement('div');
        star.className = 'star-particle';
        const size = Math.random() * 3 + 1;
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            background: ${Math.random() > 0.5 ? '#ff6b9d' : '#8A2BE2'};
            border-radius: 50%;
            animation-duration: ${Math.random() * 3 + 2}s;
            animation-delay: ${Math.random() * 3}s;
        `;
        container.appendChild(star);
    }

    // 持续生成 CSS 绘制的爱心粒子（不再用 emoji）
    const heartColors = ['#ff6b9d', '#c44569', '#8A2BE2', '#FF69B4', '#E91E63'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart-particle css-heart';
        const color = heartColors[Math.floor(Math.random() * heartColors.length)];
        const size = Math.random() * 16 + 10;
        heart.style.cssText = `
            left: ${Math.random() * 100}%;
            --heart-color: ${color};
            --heart-size: ${size}px;
            width: ${size}px;
            height: ${size}px;
            animation-duration: ${Math.random() * 4 + 5}s;
        `;
        container.appendChild(heart);

        setTimeout(() => heart.remove(), 9000);
    }

    // 每 800ms 生成一个爱心
    const heartInterval = setInterval(createHeart, 1500);
    // 初始先生成几个
    container._cleanup = () => clearInterval(heartInterval);

    for (let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 200);
    }
}
