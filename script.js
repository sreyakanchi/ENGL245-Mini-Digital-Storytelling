// Moments data
const moments = [
    {
        time: "7:00 AM",
        title: "Wake Up",
        icon: "🌅",
        loop1: "Alarm goes off. You hit snooze once. Then get up.",
        loop2: "You wonder if today will be different. It won't be. But you wonder anyway.",
        loop3: "What would happen if you didn't? If you stayed in this in-between space where nothing is required of you yet?"
    },
    {
        time: "7:30 AM",
        title: "Coffee",
        icon: "☕",
        loop1: "Measure grounds. Pour water. Wait. Add oat milk.",
        loop2: "This ritual is the only thing that feels like yours. Seven minutes of warmth before the day demands things.",
        loop3: "When did this become a ritual instead of a choice? When did you stop tasting it?"
    },
    {
        time: "8:00 AM",
        title: "Commute",
        icon: "🚶",
        loop1: "Lock door. Earbuds in. Walk the same route.",
        loop2: "You pass the same tree. You've named it in your head. You've never told anyone this.",
        loop3: "How many times will you walk this path before it's the last time? Will you know when it is?"
    },
    {
        time: "12:00 PM",
        title: "Lunch",
        icon: "🍱",
        loop1: "Eat at your desk. Scroll while you chew.",
        loop2: "You eat alone because it's easier. Easier than what? You don't answer yourself.",
        loop3: "Who decided eating is productive only if you're also doing something else?"
    },
    {
        time: "5:00 PM",
        title: "Check Phone",
        icon: "📱",
        loop1: "Refresh email. Check for updates. Nothing new.",
        loop2: "Each refresh is a tiny hope. Each empty inbox is practice in disappointment.",
        loop3: "What are you actually waiting for? What would change if it came?"
    },
    {
        time: "10:00 PM",
        title: "Night Routine",
        icon: "🌙",
        loop1: "Brush teeth. Set alarm. Get into bed.",
        loop2: "You're preparing for sleep like it's a performance. Like someone is watching. No one is.",
        loop3: "Going through motions. Motion without movement. When did autopilot become your default?"
    },
    {
        time: "11:00 PM",
        title: "Try to Sleep",
        icon: "✨",
        loop1: "Close your eyes. Tomorrow will be the same.",
        loop2: "The thoughts arrive right on schedule. You know them all by name.",
        loop3: "Tomorrow is today again. And again. Until...?"
    }
];

let currentLoop = 1;
let visitedMoments = new Set();
let allMomentsVisited = false;

// Initialize
function init() {
    renderMoments();
    initParticles();
    setupEventListeners();
}

function renderMoments() {
    const container = document.getElementById('moments-container');
    container.innerHTML = '';

    moments.forEach((moment, index) => {
        const momentEl = document.createElement('div');
        momentEl.className = 'moment';
        momentEl.dataset.index = index;

        let layerText = '';
        if (currentLoop === 2) layerText = moment.loop2;
        if (currentLoop === 3) layerText = moment.loop3;

        momentEl.innerHTML = `
            <span class="moment-icon">${moment.icon}</span>
            <div class="moment-time">${moment.time}</div>
            <div class="moment-title">${moment.title}</div>
            <div class="moment-text">${moment.loop1}</div>
            ${layerText ? `<div class="moment-layer">${layerText}</div>` : ''}
        `;

        momentEl.addEventListener('click', () => handleMomentClick(index, momentEl));
        container.appendChild(momentEl);
    });
}

function handleMomentClick(index, element) {
    if (!visitedMoments.has(index)) {
        visitedMoments.add(index);
        element.classList.add('visited');
        playSound(currentLoop);

        // Hide instruction hint after first click
        if (visitedMoments.size === 1 && currentLoop === 1) {
            const hint = document.getElementById('instruction-hint');
            if (hint) {
                hint.style.transition = 'opacity 1s ease, transform 1s ease';
                hint.style.opacity = '0';
                hint.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    hint.style.display = 'none';
                }, 1000);
            }
        }

        if (visitedMoments.size === moments.length && !allMomentsVisited) {
            allMomentsVisited = true;
            showActionButton();
        }
    }
}

function showActionButton() {
    const button = document.getElementById('action-button');
    
    if (currentLoop === 1) {
        button.textContent = 'Again';
    } else if (currentLoop === 2) {
        button.textContent = 'Again?';
    } else if (currentLoop === 3) {
        button.textContent = 'Break the Loop';
    }
    
    button.classList.add('visible');
}

function setupEventListeners() {
    document.getElementById('action-button').addEventListener('click', handleActionButton);
}

function handleActionButton() {
    const button = document.getElementById('action-button');
    button.classList.remove('visible');

    if (currentLoop < 3) {
        currentLoop++;
        visitedMoments.clear();
        allMomentsVisited = false;
        
        document.body.className = `loop-${currentLoop}`;
        document.getElementById('loop-counter').textContent = currentLoop;
        
        setTimeout(() => {
            renderMoments();
        }, 500);
    } else {
        // Breakthrough
        document.body.className = 'breakthrough';
        document.querySelector('.progress').style.display = 'none';
        document.getElementById('moments-container').style.display = 'none';
        button.style.display = 'none';
    }
}

// Particle system
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Loop-based behavior
            if (currentLoop === 2) {
                this.vx += (Math.random() - 0.5) * 0.1;
                this.vy += (Math.random() - 0.5) * 0.1;
            } else if (currentLoop === 3) {
                this.vx = Math.sin(Date.now() * 0.001 + this.x * 0.01) * 2;
                this.vy = Math.cos(Date.now() * 0.001 + this.y * 0.01) * 2;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            
            if (currentLoop === 1) {
                ctx.fillStyle = `rgba(230, 213, 245, ${this.opacity})`;
            } else if (currentLoop === 2) {
                ctx.fillStyle = `rgba(177, 156, 217, ${this.opacity})`;
            } else if (currentLoop === 3) {
                const hue = (Date.now() * 0.1 + this.x) % 360;
                ctx.fillStyle = `hsla(${hue}, 80%, 60%, ${this.opacity})`;
            } else {
                ctx.fillStyle = `rgba(255, 212, 184, ${this.opacity})`;
            }
            
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Simple sound feedback (using Web Audio API)
function playSound(loop) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (loop === 1) {
        oscillator.frequency.value = 440; // A4
        gainNode.gain.value = 0.1;
    } else if (loop === 2) {
        oscillator.frequency.value = 330; // E4
        gainNode.gain.value = 0.15;
    } else if (loop === 3) {
        oscillator.frequency.value = Math.random() * 400 + 200;
        gainNode.gain.value = 0.2;
    }

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Initialize on load
init();