// ============================================
// WhatsApp Chat Animation - Babalar Günü
// ============================================

const chatBody = document.getElementById('chatBody');
const contactStatus = document.getElementById('contactStatus');
const replayBtn = document.getElementById('replayBtn');

// --- Configuration ---
const messages = [
    {
        text: "Baba, teşekkür ederim her şey için... 🙏",
        type: "sent",
        delay: 1500,
        typingDuration: 2000,
    },
    {
        text: "Senin gibi bir babaya sahip olduğum için çok şanslıyım",
        type: "sent",
        delay: 1000,
        typingDuration: 1800,
    },
    {
        text: "İyi ki varsın baba... 🥺",
        type: "sent",
        delay: 1200,
        typingDuration: 1500,
    },
    {
        text: "Verdiğin emeklerin, gösterdiğin sabrın karşılığını hiçbir zaman ödeyemem",
        type: "sent",
        delay: 1000,
        typingDuration: 2200,
    },
    {
        text: "Ama bilmeni isterim ki her zaman yanındayım ❤️",
        type: "sent",
        delay: 1000,
        typingDuration: 1600,
    },
    {
        emoji: true,
        text: "🎉",
        type: "sent",
        delay: 800,
        typingDuration: 600,
    },
    {
        text: "Babalar Günün Kutlu Olsun ❤️",
        type: "sent",
        delay: 600,
        typingDuration: 1400,
        isFinal: true,
    },
];

// --- Helpers ---
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}

function updateStatusBarTime() {
    const el = document.getElementById('statusTime');
    if (el) el.textContent = getCurrentTime();
}

// --- Floating Hearts ---
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '🤍', '💜'];

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (8 + Math.random() * 12) + 's';
        heart.style.animationDelay = (Math.random() * 15) + 's';
        heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
        container.appendChild(heart);
    }
}

// --- Heart Burst Effect ---
function createHeartBurst(x, y) {
    const burst = document.createElement('div');
    burst.className = 'heart-burst';
    burst.style.left = x + 'px';
    burst.style.top = y + 'px';
    document.body.appendChild(burst);

    const emojis = ['❤️', '💕', '💖', '✨', '🎉', '💗', '🥳'];
    for (let i = 0; i < 12; i++) {
        const h = document.createElement('div');
        h.className = 'burst-heart';
        h.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        const angle = (i / 12) * Math.PI * 2;
        const dist = 60 + Math.random() * 80;
        h.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
        h.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
        h.style.setProperty('--rot', (Math.random() * 360) + 'deg');
        h.style.animationDelay = (Math.random() * 0.2) + 's';

        burst.appendChild(h);
    }

    setTimeout(() => burst.remove(), 1500);
}

// --- Typing Indicator ---
function showTypingIndicator() {
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typingIndicator';

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.className = 'typing-dot';
        typing.appendChild(dot);
    }

    chatBody.appendChild(typing);
    scrollToBottom();
    contactStatus.textContent = 'yazıyor...';
    contactStatus.classList.add('typing');
}

function hideTypingIndicator() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
    contactStatus.textContent = 'çevrimiçi';
    contactStatus.classList.remove('typing');
}

// --- Create Message ---
function createMessage(msg) {
    const wrapper = document.createElement('div');
    wrapper.className = `message-wrapper ${msg.type}`;

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';

    const text = document.createElement('div');
    text.className = 'message-text' + (msg.emoji ? ' emoji-large' : '');
    text.textContent = msg.text;

    const meta = document.createElement('div');
    meta.className = 'message-meta';

    const time = document.createElement('span');
    time.className = 'message-time';
    time.textContent = getCurrentTime();

    meta.appendChild(time);

    if (msg.type === 'sent') {
        const ticks = document.createElement('span');
        ticks.className = 'message-ticks';
        ticks.innerHTML = `<svg viewBox="0 0 16 11" fill="none">
            <path d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.011-2.095a.463.463 0 0 0-.336-.153.457.457 0 0 0-.336.153.457.457 0 0 0 0 .611l2.357 2.458a.463.463 0 0 0 .336.153.457.457 0 0 0 .347-.178l6.518-8.05a.457.457 0 0 0 0-.611z" fill="#53bdeb"/>
            <path d="M14.757.653a.457.457 0 0 0-.305-.102.493.493 0 0 0-.381.178l-6.19 7.636-1.016-1.06a.126.126 0 0 0-.178 0l-.611.611a.126.126 0 0 0 0 .178l1.829 1.905a.463.463 0 0 0 .336.153.457.457 0 0 0 .347-.178l6.518-8.05a.457.457 0 0 0-.35-.271z" fill="#53bdeb"/>
        </svg>`;
        meta.appendChild(ticks);
    }

    bubble.appendChild(text);
    bubble.appendChild(meta);
    wrapper.appendChild(bubble);

    return wrapper;
}

// --- Scroll ---
function scrollToBottom() {
    chatBody.scrollTo({
        top: chatBody.scrollHeight,
        behavior: 'smooth'
    });
}

// --- Main Animation Sequence ---
let animationTimeout = null;
let isPlaying = false;

async function sleep(ms) {
    return new Promise(resolve => {
        animationTimeout = setTimeout(resolve, ms);
    });
}

async function playMessages() {
    if (isPlaying) return;
    isPlaying = true;
    replayBtn.classList.remove('visible');

    // Clear existing messages (keep date divider)
    const dateDivider = chatBody.querySelector('.date-divider');
    chatBody.innerHTML = '';
    if (dateDivider) chatBody.appendChild(dateDivider);

    await sleep(800);

    for (let i = 0; i < messages.length; i++) {
        const msg = messages[i];

        await sleep(msg.delay);

        // Show typing
        showTypingIndicator();

        await sleep(msg.typingDuration);

        // Hide typing, show message
        hideTypingIndicator();

        const messageEl = createMessage(msg);
        chatBody.appendChild(messageEl);
        scrollToBottom();

        // Heart burst on final message
        if (msg.isFinal) {
            await sleep(300);
            const rect = messageEl.getBoundingClientRect();
            createHeartBurst(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
            );

            // Extra floating hearts
            setTimeout(() => {
                for (let j = 0; j < 8; j++) {
                    setTimeout(() => {
                        const h = document.createElement('div');
                        h.className = 'heart';
                        h.textContent = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
                        h.style.left = (20 + Math.random() * 60) + '%';
                        h.style.animationDuration = (4 + Math.random() * 4) + 's';
                        h.style.animationDelay = '0s';
                        h.style.fontSize = (1.2 + Math.random() * 1) + 'rem';
                        document.getElementById('floatingHearts').appendChild(h);
                    }, j * 150);
                }
            }, 200);
        }
    }

    isPlaying = false;

    // Show replay button
    await sleep(1500);
    replayBtn.classList.add('visible');
}

function replayAnimation() {
    playMessages();
}

// --- Initialize ---
updateStatusBarTime();
setInterval(updateStatusBarTime, 30000);
createFloatingHearts();

// Start the chat animation
playMessages();
