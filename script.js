document.addEventListener('DOMContentLoaded', function() {
     // Core Elements
     const passwordOverlay = document.getElementById('passwordOverlay');
     const passwordInput = document.getElementById('passwordInput');
     const submitBtn = document.getElementById('submitBtn');
     const errorMsg = document.getElementById('errorMsg');
     const letter = document.getElementById('letter');
     const rainContainer = document.getElementById('rainContainer');
     const sparkleContainer = document.getElementById('sparkleContainer');
     // Particle Container
     const particleContainer = document.createElement('div');
     particleContainer.className = 'particle-container';
     particleContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5;';
     document.body.appendChild(particleContainer);
     const loveQuotes = document.getElementById('loveQuotes');
     const quoteText = document.getElementById('quoteText');
     const quoteAuthor = document.getElementById('quoteAuthor');
     const progressScreen = document.getElementById('progressScreen');
     const progressText = document.getElementById('progressText');
    
    // Music Player Elements
    const musicToggle = document.getElementById('musicToggle');
    const musicInfo = document.getElementById('musicInfo');
    const trackName = document.querySelector('.track-name');
    const progressFill = document.getElementById('progressFill');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeIcon = document.getElementById('volumeIcon');
    const bgMusic1 = document.getElementById('bgMusic1');
    const bgMusic2 = document.getElementById('bgMusic2');
    const bgMusic3 = document.getElementById('bgMusic3');
    const successSound = document.getElementById('successSound');
    
    // State
    let currentTrack = 0;
    let isPlaying = false;
    let isInitialized = false;
    let heartInterval = null;
    let quoteInterval = null;
    
    const tracks = [
        { element: bgMusic1, name: 'Romantic Melody 🎵', index: 1 },
        { element: bgMusic2, name: 'Soft Piano 💕', index: 2 },
        { element: bgMusic3, name: 'Gentle Strings 🌹', index: 3 }
    ];
    
    const loveQuotesList = [
        { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
        { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
        { text: "Whatever our souls are made of, his and mine are the same.", author: "Emily Bronte" },
        { text: "I would rather spend one lifetime with you, than face all the ages of this world alone.", author: "Aragorn" },
        { text: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.", author: "Maya Angelou" },
        { text: "Wherever a beautiful soul has been, there is a trail of beautiful memories.", author: "Ralph Waldo Emerson" },
        { text: "To love and be loved is to feel the sun from both sides.", author: "David Viscott" },
        { text: "Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls to arrive at its destination full of hope.", author: "Maya Angelou" },
        { text: "The minute I heard my first love story, I started looking for you.", author: "Rumi" },
        { text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" }
    ];
    
    let currentQuoteIndex = 0;
    let currentAudio = bgMusic1;
    
    // Memory data
    const memories = [
        { 
            title: "First conversation", 
            desc: "Nahiya ko mag chat dre, kay basi hindi imo acc ni HEHEH, swerte ko dre kay nakilala taka",
            date: "03/12/26",
            image: "firstcover.jpg" // our actual image path
        },
        { 
            title: "Tung gin sugot mona ko",
            desc: "Wala ko nag asa nga sugton moko kay cling mo hindi ka anay may uyb HEHEH, pero gin sugot mo yapon ko abi ko maghulat pako sang dugay, Thanks Babe I love you more",
            date: "04/01/26",
            image: "nagooka.jpg" // r actual image path
        },
        { 
            title: "First noton nga away",
            desc: "Abi ko dre na matapos ang tanan, abi ko hindi na maayos naton pero nakita ko simo nga seryuso kagid dre pud na kon na realize na ara na gali ko sa tama nga baye, tas dre pud naisipan ng d na taka byaan",
            date: "04/18/26",
            image: "unangaaway.jpg"
        },
        { 
            title: "Last chat naton kina",
            desc: "Ga pangita gid ka paraan para ma update ko HEHEHEhe, unta mag dugay pata, try ko tanan nga best ko para mag dugay pa rs naton HEHEHe, I love you more chie swerte ko kay gin hatag ka ni lord akon HEHEH",
            date: "05/01/26",
            image: "last.jpg"
        },
        { 
            title: "Puyaters",
            desc: "Wala ko nag expect nga mananghid gid ka sakon para matulog sa balay ka cm mo, tas abi ko mawalaan naka time sakon HEHEH, pero dre gid gali ta nag pulaw nga sabay, HEHEHEHE, unta magbag'o ugali mo babe.",
            date: "04/28/26",
            image: "sleep.jpg" // with your actual image path
        },
        { 
            title: "**", 
            desc: "First time ko plang nagka uyab nga gina sabayan ko tulog HEHEH, Bisan maldita kaw plangga yapon tak HEHE",
            date: "04/28/26",
            image: "tulog.jpg" // Replace with your actual image path
        },
        { 
            title: "Suyo",
            desc: "Maka kadlaw gid ko kay dw baliktad pa HAHAHAHA, ikw pa ga suyo sakon biskan lake ko HAHAHA dapat ako mag himo sina simo HAHAHA, kahuruya pero oky lng HAHA.",
            date: "04/27/26",
            image: "suyo.jpg" // Replace with your actual image path
        },
       
    ];
    
    // Initialize Audio
    function initAudio() {
        if (isInitialized) return;
        isInitialized = true;
        
        const volume = volumeSlider.value / 100;
        tracks.forEach(track => { track.element.volume = volume; });
        successSound.volume = Math.min(0.6, volume * 1.2);
        
        tracks.forEach(track => { setupAudio(track.element); });
        
        playCurrentTrack();
        
        // Start effects
        createRain();
        createSparkles();
        createParticles();
        startHeartAnimation();
        startQuoteRotation();
        
        loveQuotes.classList.add('show');
    }
    
    // Initialize Memories Gallery
    function initMemories() {
        const gallery = document.getElementById('memoriesGallery');
        if (!gallery) return;
        
        gallery.innerHTML = '';
        memories.forEach((memory, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <div class="memory-image">
                    <img src="${memory.image}" alt="${memory.title}" onerror="this.onerror=null; this.src='https://via.placeholder.com/400x300?text=Image+Not+Found'; this.alt='Image not available';">
                    <div class="memory-date">${memory.date}</div>
                </div>
                <div class="memory-content">
                    <h3 class="memory-title">${memory.title}</h3>
                    <p class="memory-description">${memory.desc}</p>
                </div>
            `;
            
            card.addEventListener('click', () => {
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 200);
            });
            
            gallery.appendChild(card);
        });
    }
    
    function playCurrentTrack() {
        tracks.forEach(t => t.element.pause());
        currentAudio = tracks[currentTrack].element;
        const playPromise = currentAudio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                isPlaying = true;
                musicToggle.classList.add('playing');
            }).catch(err => console.log('Autoplay failed:', err));
        }
    }
    
    function setupAudio(audio) {
        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('ended', function() {
            this.currentTime = 0;
            if (isPlaying) this.play();
        });
        audio.addEventListener('error', e => console.log('Audio error:', e));
    }
    
    function updateProgress() {
        const audio = this;
        if (audio.duration && audio.duration > 0) {
            progressFill.style.width = (audio.currentTime / audio.duration * 100) + '%';
        }
    }
    
    // Rain effects
    function createRain() {
        for (let i = 0; i < 100; i++) {
            const raindrop = document.createElement('div');
            raindrop.className = 'rain-drop';
            raindrop.style.left = Math.random() * 100 + '%';
            raindrop.style.animationDuration = 0.5 + Math.random() * 1 + 's';
            raindrop.style.animationDelay = Math.random() * 5 + 's';
            raindrop.style.opacity = 0.3 + Math.random() * 0.5;
            raindrop.style.width = '1px';
            raindrop.style.height = (10 + Math.random() * 15) + 'px';
            rainContainer.appendChild(raindrop);
        }
    }
    
    function createSparkles() {
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDuration = 2 + Math.random() * 3 + 's';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkleContainer.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 5000);
        }, 300);
    }
    
    function createParticles() {
        setInterval(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.bottom = '0';
            particle.style.animationDuration = 4 + Math.random() * 4 + 's';
            particleContainer.appendChild(particle);
            setTimeout(() => particle.remove(), 8000);
        }, 1000);
    }
    
    // Floating Hearts Animation
    function startHeartAnimation() {
        heartInterval = setInterval(() => {
            createFloatingHeart();
        }, 2000);
    }
    
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = ['❤️', '💕', '💖', '💗', '💘', '💝'][Math.floor(Math.random() * 6)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (10 + Math.random() * 20) + 'px';
        heart.style.animationDuration = (5 + Math.random() * 4) + 's';
        document.body.appendChild(heart);
        
        setTimeout(() => { heart.remove(); }, 9000);
    }
    
    // Love Quotes Rotation
    function startQuoteRotation() {
        quoteInterval = setInterval(() => {
            currentQuoteIndex = (currentQuoteIndex + 1) % loveQuotesList.length;
            updateQuote();
        }, 8000);
    }
    
    function updateQuote() {
        const q = loveQuotesList[currentQuoteIndex];
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;
        
        setTimeout(() => {
            quoteText.textContent = q.text;
            quoteAuthor.textContent = "- " + q.author;
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
        }, 300);
    }
    
    // Show Progress Screen
    function showProgress(text) {
        progressText.textContent = text;
        progressScreen.classList.add('show');
    }
    
    function hideProgress() {
        progressScreen.classList.remove('show');
    }
    
    // Music Controls
    musicToggle.addEventListener('click', function() {
        if (!isInitialized) {
            initAudio();
            return;
        }
        
        if (isPlaying) {
            currentAudio.pause();
            musicToggle.classList.remove('playing');
            isPlaying = false;
        } else {
            const playPromise = currentAudio.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    musicToggle.classList.add('playing');
                    isPlaying = true;
                }).catch(err => console.log('Play failed:', err));
            }
        }
    });
    
    volumeSlider.addEventListener('input', function() {
        const volume = this.value / 100;
        tracks.forEach(t => { t.element.volume = volume; });
        successSound.volume = Math.min(0.6, volume * 1.2);
        
        if (volume === 0) {
            volumeIcon.textContent = '🔇';
            volumeIcon.classList.add('muted');
        } else if (volume < 0.5) {
            volumeIcon.textContent = '🔉';
            volumeIcon.classList.remove('muted');
        } else {
            volumeIcon.textContent = '🔊';
            volumeIcon.classList.remove('muted');
        }
    });
    
    // Music Info track list click
    musicInfo.addEventListener('click', function(e) {
        if (e.target === this || e.target === progressFill.parentElement) {
            const trackList = document.querySelector('.track-list');
            if (!trackList) return;
            
            if (trackList.classList.contains('show')) {
                trackList.classList.remove('show');
            } else {
                trackList.classList.add('show');
                setTimeout(() => { trackList.classList.remove('show'); }, 5000);
            }
        }
    });
    
    // Memories button
    const memoriesBtn = document.getElementById('memoriesBtn');
    const memoriesModal = document.getElementById('memoriesModal');
    const memoriesClose = document.getElementById('memoriesClose');
    
    if (memoriesBtn && memoriesModal && memoriesClose) {
        memoriesBtn.addEventListener('click', () => {
            memoriesModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
        
        memoriesClose.addEventListener('click', () => {
            memoriesModal.classList.remove('show');
            document.body.style.overflow = '';
        });
        
        memoriesModal.addEventListener('click', (e) => {
            if (e.target === memoriesModal) {
                memoriesModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }
    
    const trackList = document.createElement('div');
    trackList.className = 'track-list';
    tracks.forEach((track, index) => {
        const trackItem = document.createElement('div');
        trackItem.className = 'track-item' + (index === 0 ? ' active' : '');
        trackItem.innerHTML = `<span class="track-num">${track.index}</span>${track.name}`;
        trackItem.addEventListener('click', () => {
            currentAudio.pause();
            currentTrack = index;
            document.querySelectorAll('.track-item').forEach((item, i) => {
                item.classList.toggle('active', i === index);
            });
            trackName.textContent = track.name;
            progressFill.style.width = '0%';
            if (isPlaying) playCurrentTrack();
            trackList.classList.remove('show');
        });
        trackList.appendChild(trackItem);
    });
    musicInfo.appendChild(trackList);
    
    // Password Check
    const correctPassword = "040126";
    
    submitBtn.addEventListener('click', function() {
        const enteredPassword = passwordInput.value.trim();
        
        if (enteredPassword === correctPassword) {
            showProgress('Unlocking your heart...');
            
            // Initialize audio and effects
            initAudio();
            
            passwordOverlay.classList.add('hidden');
            
            setTimeout(() => {
                letter.classList.add('show');
                hideProgress();
            }, 800);
            
            try {
                successSound.currentTime = 0
                successSound.play().catch(err => console.log('Sound play prevented:', err));
            } catch (err) { console.log('Sound error:', err); }
            
            celebrate();
            
            passwordInput.value = '';
            errorMsg.textContent = '';
        } else {
            errorMsg.textContent = 'Wrong password! Try again ❤️';
            passwordInput.value = '';
            passwordInput.focus();
            
            passwordInput.style.animation = 'shake 0.5s';
            setTimeout(() => { passwordInput.style.animation = ''; }, 500);
        }
    });
    
    function celebrate() {
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.width = '8px';
                confetti.style.height = '8px';
                confetti.style.borderRadius = '50%';
                confetti.style.background = ['#ff6b6b','#ff9a9e','#fbc2eb','#a6c1ee','#ffd700'][Math.floor(Math.random() * 5)];
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '1000';
                confetti.style.animation = `fallConfetti ${2 + Math.random() * 2}s linear forwards`;
                document.body.appendChild(confetti);
                setTimeout(() => { confetti.remove(); }, 4000);
            }, i * 100);
        }
        
        if (!document.querySelector('#confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fallConfetti {
                    to { transform: translateY(110vh) rotate(360deg); opacity: 0; }
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') submitBtn.click();
    });
    
    // Click on love quotes to cycle
    loveQuotes.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex + 1) % loveQuotesList.length;
        updateQuote();
    });

    // Initialize memories gallery on page load
    initMemories();
});