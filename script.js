const total = 100;
const centerX = window.innerWidth / 2;
const centerY = window.innerHeight / 2;
const hearts = [];
const speed = 0.005;

for(let i = 0; i < total; i++){
    const t = (i / total) * Math.PI * 2; 
    const div = document.createElement('div');
    div.className = 'love';
    div.textContent = 'I Love You';
    document.body.appendChild(div);
    hearts.push({div, t});
}

function animate(){
    hearts.forEach(h => {
        h.t += speed;
        const x = 16 * Math.pow(Math.sin(h.t), 3) * 15;
        const y = -(13 * Math.cos(h.t) - 5 * Math.cos(2*h.t) - 2 * Math.cos(3*h.t) - Math.cos(4*h.t)) * 15;
        h.div.style.left = centerX + x + 'px';
        h.div.style.top  = centerY + y + 'px';
    });
    requestAnimationFrame(animate);
}

animate();
