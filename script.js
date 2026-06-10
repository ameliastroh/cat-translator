// Konami Code Easter Egg
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key === konamiCode[konamiIndex]) {
        konamiIndex++;

        if (konamiIndex === konamiCode.length) {
            activateKonamiEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateKonamiEasterEgg() {
    const surprise = document.getElementById('konami-surprise');
    surprise.classList.add('konami-active');

    // Create falling cats
    const fallingCatsContainer = document.querySelector('.falling-cats');
    const catEmojis = ['😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾', '🐱'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const cat = document.createElement('div');
            cat.className = 'falling-cat';
            cat.textContent = catEmojis[Math.floor(Math.random() * catEmojis.length)];
            cat.style.left = Math.random() * 100 + '%';
            cat.style.animationDuration = (Math.random() * 2 + 3) + 's';
            cat.style.fontSize = (Math.random() * 30 + 20) + 'px';
            cat.style.animationDelay = (Math.random() * 0.5) + 's';
            fallingCatsContainer.appendChild(cat);

            setTimeout(() => cat.remove(), 6000);
        }, i * 100);
    }

    // Play meow sound (simulated with console for now)
    console.log('🔊 MEOW! 🐱');
}

// Close button
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('konami-close') || e.target.classList.contains('konami-overlay')) {
        const surprise = document.getElementById('konami-surprise');
        surprise.classList.remove('konami-active');
        document.querySelector('.falling-cats').innerHTML = '';
    }
});
