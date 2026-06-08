/* -------------------------------------------------------------
 * MATRIX GREEN CODE RAIN CANVAS RENDERING COMPONENT
 * ------------------------------------------------------------- */
window.addEventListener('load', () => {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Resize canvas dynamically
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters pool
    const matrixChars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz$@#%&[]{}"
    const charArray = matrixChars.split("");

    const fontSize = 14;
    let columns = canvas.width / fontSize;
    
    // Raindrops position array
    let rainDrops = [];
    const initRainDrops = () => {
        columns = canvas.width / fontSize;
        rainDrops = [];
        for (let x = 0; x < columns; x++) {
            rainDrops[x] = Math.random() * -100; // negative start for staggering
        }
    };
    initRainDrops();

    // Re-calculate column count on resize
    window.addEventListener('resize', initRainDrops);

    // Draw rain loop
    const draw = () => {
        // Transparent black backdrop overlay for trail fading effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#0f0'; // pure phosphorus emerald green
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const char = charArray[Math.floor(Math.random() * charArray.length)];
            
            // Bright white leading head character for high fidelity
            if (Math.random() > 0.98) {
                ctx.fillStyle = '#ffffff';
            } else {
                ctx.fillStyle = '#00ff3c';
            }

            ctx.fillText(char, i * fontSize, rainDrops[i] * fontSize);
            
            // Move drops down
            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i] += 0.75; // speed
        }
    };

    setInterval(draw, 33); // roughly 30 FPS
});
