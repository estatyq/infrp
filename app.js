/* ==========================================================================
   Infinity RolePlay Client-Side Scripts - Elite Masterpiece Edition
   ========================================================================== */

const initApp = () => {

    /* ==========================================
       1. Custom Luxury Cursor Engine
       ========================================== */
    const cursor = document.getElementById('customCursor');
    const cursorDot = document.getElementById('customCursorDot');

    if (window.matchMedia('(pointer: fine)').matches) {
        if (cursor && cursorDot) {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';

            let mouseX = window.innerWidth / 2;
            let mouseY = window.innerHeight / 2;
            let cursorX = mouseX;
            let cursorY = mouseY;

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            });

            const renderCursor = () => {
                const lerpFactor = 0.16;
                cursorX += (mouseX - cursorX) * lerpFactor;
                cursorY += (mouseY - cursorY) * lerpFactor;

                cursor.style.left = `${cursorX}px`;
                cursor.style.top = `${cursorY}px`;

                requestAnimationFrame(renderCursor);
            };
            renderCursor();

            const bindInteractables = () => {
                const interactables = document.querySelectorAll('button, a, .char-card, .quest-side, .ip-copy-btn, .faq-trigger, .launcher-tab-btn, .app-icon-item, .iphone-home-btn, .phone-feature-card, input, select, textarea');
                interactables.forEach(item => {
                    // Prevent duplicate listeners
                    item.removeEventListener('mouseenter', addHoverClass);
                    item.removeEventListener('mouseleave', removeHoverClass);
                    item.addEventListener('mouseenter', addHoverClass);
                    item.addEventListener('mouseleave', removeHoverClass);
                });
            };

            function addHoverClass() {
                cursor.classList.add('hovered');
            }
            function removeHoverClass() {
                cursor.classList.remove('hovered');
            }

            bindInteractables();
            
            const observer = new MutationObserver(bindInteractables);
            const iphoneScreen = document.querySelector('.iphone-screen');
            if (iphoneScreen) {
                observer.observe(iphoneScreen, { childList: true, subtree: true });
            }
        }
    }


    /* ==========================================
       2. Navbar Scroll Effect
       ========================================== */
    const navbar = document.getElementById('mainNavbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call


    /* ==========================================
       3. Mobile Menu Toggle
       ========================================== */
    const burgerToggle = document.getElementById('burgerToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    burgerToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        burgerToggle.classList.toggle('active');
        
        // Animating burger lines
        const lines = burgerToggle.querySelectorAll('.line');
        if (mobileMenu.classList.contains('active')) {
            lines[0].style.transform = 'translateY(7px) rotate(45deg)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
            lines[2].style.width = '100%';
        } else {
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
            lines[2].style.width = '70%';
        }
    });

    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            
            const lines = burgerToggle.querySelectorAll('.line');
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
            lines[2].style.width = '70%';
        });
    });


    /* ==========================================
       4. Interactive Particles Canvas Background
       ========================================== */
    const canvas = document.getElementById('particlesCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        let mouse = { x: null, y: null, radius: 100 };

        const resizeCanvas = () => {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
            initParticles();
        };

        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
                this.baseAlpha = Math.random() * 0.4 + 0.1;
                this.alpha = this.baseAlpha;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color.replace('ALPHA', this.alpha.toFixed(2));
                ctx.shadowBlur = this.size * 2;
                ctx.shadowColor = this.color.replace('ALPHA', '0.5');
                ctx.fill();
            }

            update() {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y < 0) {
                    this.y = canvas.height;
                    this.x = Math.random() * canvas.width;
                }

                if (mouse.x !== null && mouse.y !== null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let force = (mouse.radius - distance) / mouse.radius;
                        this.x -= dx / distance * force * 3;
                        this.y -= dy / distance * force * 3;
                    }
                }

                this.x += this.directionX;
                this.y += this.directionY;

                this.alpha -= 0.002;
                if (this.alpha <= 0) {
                    this.alpha = this.baseAlpha;
                }

                this.draw();
            }
        }

        const initParticles = () => {
            particlesArray = [];
            let numberOfParticles = (canvas.width * canvas.height) / 18000;
            numberOfParticles = Math.min(80, Math.max(30, numberOfParticles));
            
            const colors = [
                'rgba(0, 240, 255, ALPHA)',
                'rgba(157, 49, 252, ALPHA)'
            ];

            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2.5) + 1.2;
                let x = Math.random() * canvas.width;
                let y = Math.random() * canvas.height;
                let directionX = (Math.random() * 0.4) - 0.2;
                let directionY = -(Math.random() * 0.6) - 0.2;
                let color = colors[Math.floor(Math.random() * colors.length)];

                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        };

        const animateParticles = () => {
            requestAnimationFrame(animateParticles);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.shadowBlur = 0;
            
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateParticles();
    }


    /* ==========================================
       5. 3D Card Tilt, Hologram reflections & Preview
       ========================================== */
    const tiltCards = document.querySelectorAll('.tilt-card');
    const charPreviewPanel = document.getElementById('charPreviewPanel');
    const previewRole = document.getElementById('previewRole');
    const previewDesc = document.getElementById('previewDesc');
    const heroBg = document.getElementById('heroBg');

    tiltCards.forEach(card => {
        const spotlight = card.querySelector('.spotlight-pointer');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            if (spotlight) {
                spotlight.style.left = `${x}px`;
                spotlight.style.top = `${y}px`;
            }

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        // Preload faction backgrounds for instant hover loading
        const bgUrls = [
            '/assets/images/bg_cop.png',
            '/assets/images/bg_criminal.png',
            '/assets/images/bg_leader.png',
            '/assets/images/bg_doctor.png',
            '/assets/images/bg_soldier.png',
            '/assets/images/bg_worker.png'
        ];
        bgUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });

        const layerA = document.getElementById('heroThemeLayerA');
        const layerB = document.getElementById('heroThemeLayerB');
        let currentLayer = 'A';

        card.addEventListener('mouseenter', () => {
            const roleName = card.querySelector('.char-name').innerText;
            const descText = card.getAttribute('data-desc');
            const role = card.getAttribute('data-role');

            previewRole.innerText = roleName;
            previewDesc.innerText = descText;
            charPreviewPanel.classList.add('active');

            // Apply role thematic background images and glow colors
            const roleBackgrounds = {
                cop: '/assets/images/bg_cop.png',
                criminal: '/assets/images/bg_criminal.png',
                leader: '/assets/images/bg_leader.png',
                doctor: '/assets/images/bg_doctor.png',
                soldier: '/assets/images/bg_soldier.png',
                worker: '/assets/images/bg_worker.png'
            };

            const glowColors = {
                cop: 'rgba(0, 240, 255, 0.22)',
                criminal: 'rgba(0, 255, 102, 0.22)',
                leader: 'rgba(157, 49, 252, 0.22)',
                doctor: 'rgba(255, 42, 95, 0.22)',
                soldier: 'rgba(255, 223, 0, 0.22)',
                worker: 'rgba(255, 119, 0, 0.22)'
            };

            const color = glowColors[role] || 'rgba(255, 255, 255, 0.08)';
            const bgUrl = roleBackgrounds[role];
            
            if (layerA && layerB) {
                const targetLayer = currentLayer === 'A' ? layerB : layerA;
                const activeLayer = currentLayer === 'A' ? layerA : layerB;

                if (bgUrl) {
                    targetLayer.style.backgroundImage = `radial-gradient(circle at 75% 50%, ${color} 0%, rgba(10, 10, 12, 0.85) 80%), url('${bgUrl}')`;
                } else {
                    targetLayer.style.backgroundImage = `radial-gradient(circle at 75% 50%, ${color} 0%, transparent 70%)`;
                }

                targetLayer.classList.add('active');
                activeLayer.classList.remove('active');

                // Toggle active layer
                currentLayer = currentLayer === 'A' ? 'B' : 'A';
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });

    const charactersGridElement = document.getElementById('charactersGrid');
    if (charactersGridElement) {
        charactersGridElement.addEventListener('mouseleave', () => {
            const layerA = document.getElementById('heroThemeLayerA');
            const layerB = document.getElementById('heroThemeLayerB');
            if (layerA && layerB) {
                layerA.classList.remove('active');
                layerB.classList.remove('active');
            }
            const charPreviewPanelElement = document.getElementById('charPreviewPanel');
            if (charPreviewPanelElement) {
                charPreviewPanelElement.classList.remove('active');
            }
        });
    }


    /* ==========================================
       6. Faction Quest Split Clicks
       ========================================== */
    const questSides = document.querySelectorAll('.quest-side');
    const downloadModal = document.getElementById('downloadModal');

    questSides.forEach(side => {
        side.addEventListener('click', () => {
            const targetSection = document.getElementById('guide');
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => {
                    downloadModal.classList.add('active');
                }, 800);
            }
        });
    });


    /* ==========================================
       7. Interactive In-Game Smartphone Simulator
       ========================================== */
    const iphoneBodyContent = document.getElementById('iphoneBodyContent');
    const iphoneHomeBtn = document.getElementById('iphoneHomeBtn');
    const appIcons = document.querySelectorAll('.app-icon-item');
    const phoneFeatureCards = document.querySelectorAll('.phone-feature-card');

    const defaultHomescreen = `
        <div class="app-homescreen">
            <div class="homescreen-grid">
                <div class="app-icon-item" data-app="bank">
                    <div class="icon-wrap bg-yellow"><i class="fa-solid fa-wallet"></i></div>
                    <span>Банк</span>
                </div>
                <div class="app-icon-item" data-app="cars">
                    <div class="icon-wrap bg-cyan"><i class="fa-solid fa-car"></i></div>
                    <span>Автопарк</span>
                </div>
                <div class="app-icon-item" data-app="map">
                    <div class="icon-wrap bg-green"><i class="fa-solid fa-map-location-dot"></i></div>
                    <span>Навигатор</span>
                </div>
                <div class="app-icon-item" data-app="chat">
                    <div class="icon-wrap bg-purple"><i class="fa-solid fa-comment-dots"></i></div>
                    <span>Мессенджер</span>
                </div>
            </div>
        </div>
    `;

    const appScreens = {
        bank: `
            <div class="phone-app-screen bank-app">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>Mazebank</h5>
                </div>
                <div class="bank-app-body">
                    <div class="bank-balance-box">
                        <div class="balance-lbl">Ваш Баланс</div>
                        <div class="balance-val" id="bankBalanceVal">$1,452,830</div>
                    </div>
                    
                    <div class="bank-actions">
                        <button class="btn-bank-transfer" id="btnOpenTransfer"><i class="fa-solid fa-money-bill-transfer"></i> Перевод средств</button>
                    </div>

                    <div class="bank-history-title">История транзакций</div>
                    <div class="bank-list" id="bankTransactionsList">
                        <div class="bank-item">
                            <span class="bank-item-name">Зарплата EMS</span>
                            <span class="bank-item-amount plus">+$12,500</span>
                        </div>
                        <div class="bank-item">
                            <span class="bank-item-name">Покупка бензина</span>
                            <span class="bank-item-amount minus">-$450</span>
                        </div>
                        <div class="bank-item">
                            <span class="bank-item-name">Аренда авто</span>
                            <span class="bank-item-amount minus">-$2,000</span>
                        </div>
                    </div>
                </div>

                <!-- Animated Transfer Form Overlay -->
                <div class="bank-transfer-overlay" id="bankTransferOverlay" style="display: none; transform: translateY(100%);">
                    <div class="transfer-overlay-header">
                        <h6>Новый перевод</h6>
                        <button class="btn-close-transfer" id="btnCloseTransfer">&times;</button>
                    </div>
                    <div class="transfer-form">
                        <div class="phone-input-group">
                            <label>Номер карты получателя:</label>
                            <input type="number" placeholder="452830" id="transferCardInput">
                        </div>
                        <div class="phone-input-group">
                            <label>Сумма перевода ($):</label>
                            <input type="number" placeholder="1000" id="transferAmountInput">
                        </div>
                        <button class="btn-phone-submit" id="btnSendTransfer">Отправить перевод</button>
                    </div>
                </div>
            </div>
        `,
        cars: `
            <div class="phone-app-screen garage-app">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>Мой Гараж</h5>
                </div>
                <div class="car-list">
                    <div class="car-item-card" id="carInfernus">
                        <div class="car-item-info">
                            <span class="car-item-name">Infernus HD</span>
                            <span class="car-item-plate">INF-888-SA</span>
                            <span class="car-status text-green" id="infernusStatus">На улице</span>
                        </div>
                        <div class="car-actions">
                            <button class="btn-car-gps" data-car="infernus"><i class="fa-solid fa-map-location-dot"></i> GPS</button>
                            <button class="btn-car-tow" data-car="infernus"><i class="fa-solid fa-truck-ramp-box"></i> Эвакуировать</button>
                        </div>
                    </div>
                    <div class="car-item-card" id="carBlade">
                        <div class="car-item-info">
                            <span class="car-item-name">Lowrider Blade</span>
                            <span class="car-item-plate">GANG-ST-SA</span>
                            <span class="car-status text-green" id="bladeStatus">На улице</span>
                        </div>
                        <div class="car-actions">
                            <button class="btn-car-gps" data-car="blade"><i class="fa-solid fa-map-location-dot"></i> GPS</button>
                            <button class="btn-car-tow" data-car="blade"><i class="fa-solid fa-truck-ramp-box"></i> Эвакуировать</button>
                        </div>
                    </div>
                </div>
            </div>
        `,
        map: `
            <div class="phone-app-screen map-app">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>GPS Навигатор</h5>
                </div>
                <div class="simulated-map" id="simulatedMap">
                    <div class="map-scroll-container">
                        <!-- Route SVG overlay -->
                        <svg class="map-route-svg" viewBox="0 0 450 450">
                            <path d="" stroke="#00f0ff" stroke-width="4" stroke-dasharray="8,6" fill="none" id="mapRoutePath"></path>
                        </svg>

                        <!-- Markers -->
                        <div class="map-point point-you" style="left: 220px; top: 220px;" title="Вы здесь"></div>
                        <div class="map-point point-home" style="left: 120px; top: 150px;" title="Ваш дом"></div>
                        <div class="map-point point-job" style="left: 340px; top: 310px;" title="Работа"></div>
                        <div class="map-point point-car point-infernus" style="left: 90px; top: 340px; display: none;" title="Infernus HD"></div>
                        <div class="map-point point-car point-blade" style="left: 300px; top: 120px; display: none;" title="Lowrider Blade"></div>
                    </div>
                </div>
                
                <!-- GPS Notification Banner overlay -->
                <div class="gps-route-overlay" id="gpsRouteOverlay" style="display: none; opacity: 0;">
                    Маршрут построен
                </div>

                <div class="map-navigation-panel">
                    <button class="btn-nav-target" data-target="home"><i class="fa-solid fa-house"></i> Дом</button>
                    <button class="btn-nav-target" data-target="job"><i class="fa-solid fa-briefcase"></i> Работа</button>
                    <button class="btn-nav-target" id="btnNavClear"><i class="fa-solid fa-trash-can"></i> Сброс</button>
                </div>
            </div>
        `,
        chat: `
            <div class="phone-app-screen chat-app">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>Сладкий (Grove)</h5>
                </div>
                <div class="chat-app-body">
                    <div class="chat-bubbles-container" id="chatBubblesContainer">
                        <div class="bubble incoming">Привет! Приезжай к респе Grove Street, у нас терра через 10 минут!</div>
                        <div class="bubble outgoing">Ок, вылетаю с базы LSPD на вертолете. Ждите!</div>
                        <div class="bubble incoming">Захвати броники со склада, если сможешь)</div>
                    </div>
                    <div class="chat-input-row">
                        <input type="text" placeholder="Сообщение..." id="chatInput">
                        <button id="btnSendChat"><i class="fa-solid fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>
        `
    };

    // Persistent Phone States
    let phoneState = {
        bankBalance: 1452830,
        transactions: [
            { name: 'Зарплата EMS', amount: 12500, plus: true },
            { name: 'Покупка бензина', amount: 450, plus: false },
            { name: 'Аренда авто', amount: 2000, plus: false }
        ],
        cars: {
            infernus: { name: 'Infernus HD', plate: 'INF-888-SA', status: 'На улице', isTowed: false },
            blade: { name: 'Lowrider Blade', plate: 'GANG-ST-SA', status: 'На улице', isTowed: false }
        },
        chatHistory: [
            { text: 'Привет! Приезжай к респе Grove Street, у нас терра через 10 минут!', type: 'incoming' },
            { text: 'Ок, вылетаю с базы LSPD на вертолете. Ждите!', type: 'outgoing' },
            { text: 'Захвати броники со склада, если сможешь)', type: 'incoming' }
        ],
        activeGpsTarget: null
    };

    const initBankApp = () => {
        const balanceVal = document.getElementById('bankBalanceVal');
        const transactionsList = document.getElementById('bankTransactionsList');
        const btnOpenTransfer = document.getElementById('btnOpenTransfer');
        const btnCloseTransfer = document.getElementById('btnCloseTransfer');
        const bankTransferOverlay = document.getElementById('bankTransferOverlay');
        const btnSendTransfer = document.getElementById('btnSendTransfer');
        const transferCardInput = document.getElementById('transferCardInput');
        const transferAmountInput = document.getElementById('transferAmountInput');

        if (balanceVal) balanceVal.innerText = `$${phoneState.bankBalance.toLocaleString()}`;
        if (transactionsList) {
            transactionsList.innerHTML = phoneState.transactions.map(t => `
                <div class="bank-item">
                    <span class="bank-item-name">${t.name}</span>
                    <span class="bank-item-amount ${t.plus ? 'plus' : 'minus'}">${t.plus ? '+' : '-'}$${t.amount.toLocaleString()}</span>
                </div>
            `).join('');
        }

        if (btnOpenTransfer && bankTransferOverlay) {
            btnOpenTransfer.addEventListener('click', () => {
                bankTransferOverlay.style.display = 'block';
                setTimeout(() => {
                    bankTransferOverlay.style.transform = 'translateY(0)';
                }, 10);
            });
        }
        if (btnCloseTransfer && bankTransferOverlay) {
            btnCloseTransfer.addEventListener('click', () => {
                bankTransferOverlay.style.transform = 'translateY(100%)';
                setTimeout(() => {
                    bankTransferOverlay.style.display = 'none';
                }, 350);
            });
        }

        if (btnSendTransfer) {
            btnSendTransfer.addEventListener('click', () => {
                const card = transferCardInput ? transferCardInput.value.trim() : '';
                const amount = transferAmountInput ? parseInt(transferAmountInput.value) : 0;

                if (!card || card.length < 4) {
                    alert('Введите номер карты получателя (мин. 4 цифры)!');
                    return;
                }
                if (isNaN(amount) || amount <= 0) {
                    alert('Укажите корректную сумму перевода!');
                    return;
                }
                if (amount > phoneState.bankBalance) {
                    alert('Недостаточно средств на балансе!');
                    return;
                }

                phoneState.bankBalance -= amount;
                phoneState.transactions.unshift({ name: `Перевод на карту ${card}`, amount: amount, plus: false });

                if (balanceVal) {
                    let currentDisplay = phoneState.bankBalance + amount;
                    const step = Math.ceil(amount / 20);
                    const animInterval = setInterval(() => {
                        currentDisplay -= step;
                        if (currentDisplay <= phoneState.bankBalance) {
                            currentDisplay = phoneState.bankBalance;
                            clearInterval(animInterval);
                        }
                        balanceVal.innerText = `$${currentDisplay.toLocaleString()}`;
                    }, 20);
                }

                if (transactionsList) {
                    const newItem = document.createElement('div');
                    newItem.className = 'bank-item';
                    newItem.innerHTML = `
                        <span class="bank-item-name">Перевод на карту ${card}</span>
                        <span class="bank-item-amount minus">-$$${amount.toLocaleString()}</span>
                    `;
                    transactionsList.insertBefore(newItem, transactionsList.firstChild);
                }

                if (bankTransferOverlay) {
                    bankTransferOverlay.style.transform = 'translateY(100%)';
                    setTimeout(() => {
                        bankTransferOverlay.style.display = 'none';
                    }, 350);
                }
            });
        }
    };

    const initCarsApp = () => {
        const btnCarGps = document.querySelectorAll('.btn-car-gps');
        const btnCarTow = document.querySelectorAll('.btn-car-tow');

        Object.keys(phoneState.cars).forEach(key => {
            const car = phoneState.cars[key];
            const statusEl = document.getElementById(`${key}Status`);
            if (statusEl) {
                statusEl.innerText = car.status;
                if (car.isTowed) {
                    statusEl.className = 'car-status text-yellow';
                } else {
                    statusEl.className = 'car-status text-green';
                }
            }
        });

        btnCarGps.forEach(btn => {
            btn.addEventListener('click', () => {
                const carKey = btn.getAttribute('data-car');
                phoneState.activeGpsTarget = carKey;
                openApp('map');
            });
        });

        btnCarTow.forEach(btn => {
            btn.addEventListener('click', () => {
                const carKey = btn.getAttribute('data-car');
                const car = phoneState.cars[carKey];
                const statusEl = document.getElementById(`${carKey}Status`);

                if (car.isTowed) {
                    alert('Автомобиль уже находится на парковке!');
                    return;
                }

                btn.style.pointerEvents = 'none';
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Буксировка...';

                setTimeout(() => {
                    car.status = 'На парковке';
                    car.isTowed = true;
                    if (statusEl) {
                        statusEl.innerText = 'На парковке';
                        statusEl.className = 'car-status text-yellow';
                    }
                    btn.style.pointerEvents = 'all';
                    btn.innerHTML = '<i class="fa-solid fa-truck-ramp-box"></i> Эвакуировать';
                    alert(`${car.name} успешно отбуксирован на парковку!`);
                }, 1500);
            });
        });
    };

    const initMapApp = () => {
        const simulatedMap = document.getElementById('simulatedMap');
        const mapRoutePath = document.getElementById('mapRoutePath');
        const gpsRouteOverlay = document.getElementById('gpsRouteOverlay');
        const btnNavTargets = document.querySelectorAll('.btn-nav-target');
        const btnNavClear = document.getElementById('btnNavClear');

        const mapPoints = {
            you: { x: 220, y: 220 },
            home: { x: 120, y: 150 },
            job: { x: 340, y: 310 },
            infernus: { x: 90, y: 340 },
            blade: { x: 300, y: 120 }
        };

        if (simulatedMap) {
            simulatedMap.scrollLeft = 220 - simulatedMap.clientWidth / 2;
            simulatedMap.scrollTop = 220 - simulatedMap.clientHeight / 2;
            
            let isDown = false;
            let startX, startY;
            let scrollLeft, scrollTop;

            // Mouse Events
            simulatedMap.addEventListener('mousedown', (e) => {
                isDown = true;
                simulatedMap.style.cursor = 'grabbing';
                startX = e.clientX;
                startY = e.clientY;
                scrollLeft = simulatedMap.scrollLeft;
                scrollTop = simulatedMap.scrollTop;
            });

            simulatedMap.addEventListener('mouseleave', () => {
                isDown = false;
                simulatedMap.style.cursor = 'grab';
            });

            simulatedMap.addEventListener('mouseup', () => {
                isDown = false;
                simulatedMap.style.cursor = 'grab';
            });

            simulatedMap.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const deltaX = e.clientX - startX;
                const deltaY = e.clientY - startY;
                simulatedMap.scrollLeft = scrollLeft - deltaX;
                simulatedMap.scrollTop = scrollTop - deltaY;
            });

            // Touch Events for Mobile
            simulatedMap.addEventListener('touchstart', (e) => {
                isDown = true;
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                scrollLeft = simulatedMap.scrollLeft;
                scrollTop = simulatedMap.scrollTop;
            }, { passive: true });

            simulatedMap.addEventListener('touchend', () => {
                isDown = false;
            });

            simulatedMap.addEventListener('touchmove', (e) => {
                if (!isDown) return;
                const deltaX = e.touches[0].clientX - startX;
                const deltaY = e.touches[0].clientY - startY;
                simulatedMap.scrollLeft = scrollLeft - deltaX;
                simulatedMap.scrollTop = scrollTop - deltaY;
            }, { passive: true });
        }

        const drawRoute = (toKey) => {
            const start = mapPoints.you;
            const end = mapPoints[toKey];
            if (!start || !end) return;

            if (toKey === 'infernus') {
                const inf = document.querySelector('.point-infernus');
                if (inf) inf.style.display = 'block';
            }
            if (toKey === 'blade') {
                const bld = document.querySelector('.point-blade');
                if (bld) bld.style.display = 'block';
            }

            if (mapRoutePath) {
                const midX = start.x;
                const midY = end.y;
                mapRoutePath.setAttribute('d', `M ${start.x} ${start.y} L ${midX} ${midY} L ${end.x} ${end.y}`);
            }

            if (simulatedMap) {
                setTimeout(() => {
                    simulatedMap.scrollTo({
                        left: end.x - simulatedMap.clientWidth / 2,
                        top: end.y - simulatedMap.clientHeight / 2,
                        behavior: 'smooth'
                    });
                }, 100);
            }

            if (gpsRouteOverlay) {
                gpsRouteOverlay.style.display = 'block';
                const dist = Math.round(Math.hypot(end.x - start.x, end.y - start.y) * 2.2);
                gpsRouteOverlay.innerHTML = `<i class="fa-solid fa-location-arrow"></i> Маршрут построен (${dist}м)`;
                setTimeout(() => {
                    gpsRouteOverlay.style.opacity = '1';
                }, 10);
            }

            btnNavTargets.forEach(btn => {
                if (btn.getAttribute('data-target') === toKey) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        };

        const clearRoute = () => {
            if (mapRoutePath) mapRoutePath.setAttribute('d', '');
            if (gpsRouteOverlay) {
                gpsRouteOverlay.style.opacity = '0';
                setTimeout(() => {
                    gpsRouteOverlay.style.display = 'none';
                }, 300);
            }
            document.querySelectorAll('.point-car').forEach(el => el.style.display = 'none');
            btnNavTargets.forEach(btn => btn.classList.remove('active'));
            phoneState.activeGpsTarget = null;
        };

        btnNavTargets.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-target');
                phoneState.activeGpsTarget = target;
                drawRoute(target);
            });
        });

        if (btnNavClear) {
            btnNavClear.addEventListener('click', clearRoute);
        }

        if (phoneState.activeGpsTarget) {
            drawRoute(phoneState.activeGpsTarget);
        }
    };

    const initChatApp = () => {
        const chatBubblesContainer = document.getElementById('chatBubblesContainer');
        const chatInput = document.getElementById('chatInput');
        const btnSendChat = document.getElementById('btnSendChat');

        const renderChat = () => {
            if (chatBubblesContainer) {
                chatBubblesContainer.innerHTML = phoneState.chatHistory.map(m => `
                    <div class="bubble ${m.type}">${m.text}</div>
                `).join('');
                chatBubblesContainer.scrollTop = chatBubblesContainer.scrollHeight;
            }
        };

        renderChat();

        const sendMessage = () => {
            const text = chatInput ? chatInput.value.trim() : '';
            if (!text) return;

            phoneState.chatHistory.push({ text: text, type: 'outgoing' });
            if (chatInput) chatInput.value = '';
            renderChat();

            setTimeout(() => {
                let reply = 'Grove Street 4 Life! ✊';
                const lowerText = text.toLowerCase();

                if (lowerText.includes('привет') || lowerText.includes('ку') || lowerText.includes('здаров')) {
                    reply = 'Здорово! Как сам? Го заедем на СТО глянуть кастомный тюнинг?';
                } else if (lowerText.includes('где') || lowerText.includes('куда') || lowerText.includes('ты')) {
                    reply = 'Я сейчас около респы, жду пацанов. Погнали с нами!';
                } else if (lowerText.includes('почему') || lowerText.includes('зачем')) {
                    reply = 'У нас нет выбора, бро, бизнес сам себя не защитит!';
                } else {
                    const replies = [
                        'Эй, я на задании, давай спишемся через пару минут!',
                        'Захвати броники со склада, если будешь мимо проезжать.',
                        'Глянь навигатор в телефоне, я отметил точку сбора.',
                        'Ты лучший, бро! На связи.'
                    ];
                    reply = replies[Math.floor(Math.random() * replies.length)];
                }

                phoneState.chatHistory.push({ text: reply, type: 'incoming' });
                renderChat();
            }, 1200);
        };

        if (btnSendChat) {
            btnSendChat.addEventListener('click', sendMessage);
        }

        if (chatInput) {
            chatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });
        }
    };

    const loadHomescreen = () => {
        if (iphoneBodyContent) {
            iphoneBodyContent.innerHTML = defaultHomescreen;
            bindAppIcons();
        }
    };

    const openApp = (appName) => {
        if (iphoneBodyContent && appScreens[appName]) {
            iphoneBodyContent.innerHTML = appScreens[appName];
            
            const backBtn = document.getElementById('appBackBtn');
            if (backBtn) {
                backBtn.addEventListener('click', loadHomescreen);
            }

            if (appName === 'bank') initBankApp();
            if (appName === 'cars') initCarsApp();
            if (appName === 'map') initMapApp();
            if (appName === 'chat') initChatApp();
        }
    };

    const bindAppIcons = () => {
        const icons = document.querySelectorAll('.app-icon-item');
        icons.forEach(icon => {
            icon.addEventListener('click', () => {
                const app = icon.getAttribute('data-app');
                openApp(app);
            });
        });
    };

    // Initialize phone clicks
    loadHomescreen();
    if (iphoneHomeBtn) {
        iphoneHomeBtn.addEventListener('click', loadHomescreen);
    }

    // Phone feature description cards hover triggers app opens
    phoneFeatureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            phoneFeatureCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const appTarget = card.getAttribute('data-target-app');
            openApp(appTarget);
        });
    });


    /* ==========================================
       8. Scroll Reveal Animations
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    /* ==========================================
       9. Simulated Live Server Stats & Fluctuation
       ========================================== */
    const onlineCounter = document.getElementById('onlineCounter');
    const copOnline = document.getElementById('copOnline');
    const gangOnline = document.getElementById('gangOnline');
    const workerOnline = document.getElementById('workerOnline');
    const pingValue = document.getElementById('pingValue');

    let copsCount = 124;
    let gangsCount = 312;
    let workersCount = 349;
    
    setInterval(() => {
        copsCount = Math.max(90, Math.min(180, copsCount + Math.floor(Math.random() * 5) - 2));
        gangsCount = Math.max(250, Math.min(390, gangsCount + Math.floor(Math.random() * 7) - 3));
        workersCount = Math.max(280, Math.min(420, workersCount + Math.floor(Math.random() * 7) - 3));
        
        const totalOnline = copsCount + gangsCount + workersCount;
        
        if (onlineCounter) onlineCounter.innerText = `${totalOnline} / 1000`;
        if (copOnline) copOnline.innerText = copsCount;
        if (gangOnline) gangOnline.innerText = gangsCount;
        if (workerOnline) workerOnline.innerText = workersCount;

        if (pingValue) {
            const currentPing = Math.floor(Math.random() * 8) + 21;
            pingValue.innerText = `${currentPing} ms`;
        }
        
        const mobileCounter = document.querySelector('#mobileMenu .status-value');
        if (mobileCounter) mobileCounter.innerText = `${totalOnline} / 1000`;
    }, 4500);


    /* ==========================================
       10. Click-to-Copy Server IP Address
       ========================================== */
    const copyIpBtn = document.getElementById('copyIpBtn');
    const copyIpBtnMobile = document.getElementById('copyIpBtnMobile');
    const altIpCopyBtn = document.getElementById('altIpCopyBtn');
    const ipTooltip = document.getElementById('ipTooltip');

    const copyToClipboard = (text, element) => {
        navigator.clipboard.writeText(text).then(() => {
            if (element === copyIpBtn && ipTooltip) {
                ipTooltip.innerText = 'IP скопирован!';
                ipTooltip.style.color = '#00ff66';
                
                setTimeout(() => {
                    ipTooltip.innerText = 'Скопировать IP';
                    ipTooltip.style.color = '#fff';
                }, 2000);
            } else {
                const originalContent = element.innerHTML;
                element.innerHTML = '<span>IP скопирован!</span> <i class="fa-solid fa-check text-green"></i>';
                element.style.borderColor = '#00ff66';
                
                setTimeout(() => {
                    element.innerHTML = originalContent;
                    element.style.borderColor = '';
                }, 2000);
            }
        }).catch(err => {
            console.error('Не удалось скопировать IP: ', err);
        });
    };

    if (copyIpBtn) {
        copyIpBtn.addEventListener('click', () => {
            copyToClipboard(copyIpBtn.getAttribute('data-ip'), copyIpBtn);
        });
    }

    if (copyIpBtnMobile) {
        copyIpBtnMobile.addEventListener('click', () => {
            copyToClipboard(copyIpBtnMobile.getAttribute('data-ip'), copyIpBtnMobile);
        });
    }

    if (altIpCopyBtn) {
        altIpCopyBtn.addEventListener('click', () => {
            copyToClipboard(altIpCopyBtn.getAttribute('data-ip'), altIpCopyBtn);
        });
    }


    /* ==========================================
       11. Media Showcase Screenshot Carousel Slider
       ========================================== */
    const slides = document.querySelectorAll('.slide');
    const currentIdxEl = document.getElementById('currentIdx');
    const prevSlideBtn = document.getElementById('prevSlideBtn');
    const nextSlideBtn = document.getElementById('nextSlideBtn');
    let currentSlideIndex = 0;

    const updateSlider = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
        if (currentIdxEl) currentIdxEl.innerText = index + 1;
    };

    if (nextSlideBtn) {
        nextSlideBtn.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlider(currentSlideIndex);
        });
    }

    if (prevSlideBtn) {
        prevSlideBtn.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            updateSlider(currentSlideIndex);
        });
    }


    /* ==========================================
       12. How-To-Play Guide & Integrated Launcher Simulator
       ========================================== */
    const stepCards = document.querySelectorAll('.guide-step-card');
    const launcherPlayBtn = document.getElementById('launcherPlayBtn');
    const launcherStatusText = document.getElementById('launcherStatusText');
    const launcherProgressPercent = document.getElementById('launcherProgressPercent');
    const launcherProgressFill = document.getElementById('launcherProgressFill');
    const launcherNickInput = document.getElementById('launcherNickInput');

    stepCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            stepCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const stepNum = card.getAttribute('data-step');
            if (stepNum === '1') {
                if (launcherStatusText) launcherStatusText.innerText = 'Ожидание установки GTA San Andreas...';
                if (launcherProgressPercent) launcherProgressPercent.innerText = '0%';
                if (launcherProgressFill) launcherProgressFill.style.width = '0%';
                if (launcherPlayBtn) {
                    launcherPlayBtn.innerText = 'СКАЧАТЬ GTA';
                    launcherPlayBtn.style.background = '#00f0ff';
                    launcherPlayBtn.style.boxShadow = '0 5px 15px rgba(0, 240, 255, 0.35)';
                }
            } else {
                if (launcherStatusText) launcherStatusText.innerText = 'Все файлы обновлены';
                if (launcherProgressPercent) launcherProgressPercent.innerText = '100%';
                if (launcherProgressFill) launcherProgressFill.style.width = '100%';
                if (launcherPlayBtn) {
                    launcherPlayBtn.innerText = 'ИГРАТЬ';
                    launcherPlayBtn.style.background = '#00ff66';
                    launcherPlayBtn.style.boxShadow = '0 5px 15px rgba(0, 230, 118, 0.35)';
                }
            }
        });
    });

    // Launcher Sidebar tab switcher
    const launcherSidebarItems = document.querySelectorAll('.launcher-sidebar .sidebar-item');
    const launcherTabPanels = document.querySelectorAll('.launcher-tab-panel');

    launcherSidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-launcher-tab');
            
            launcherSidebarItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            launcherTabPanels.forEach(panel => {
                panel.classList.remove('active');
                panel.style.display = 'none';
            });

            const activePanel = document.getElementById(`launcherPanel${targetTab.charAt(0).toUpperCase() + targetTab.slice(1)}`);
            if (activePanel) {
                activePanel.classList.add('active');
                activePanel.style.display = 'flex';
            }
        });
    });

    let isSimulating = false;
    if (launcherPlayBtn) {
        launcherPlayBtn.addEventListener('click', () => {
            if (isSimulating) return;

            if (launcherPlayBtn.innerText === 'СКАЧАТЬ GTA') {
                window.open('https://gta-sa-download-link.example', '_blank');
                return;
            }
            
            const nick = launcherNickInput ? launcherNickInput.value.trim() : '';
            if (!nick.includes('_') || nick.length < 5) {
                alert('Пожалуйста, укажите никнейм в формате Имя_Фамилия перед началом игры!');
                if (launcherNickInput) launcherNickInput.focus();
                return;
            }

            isSimulating = true;
            launcherPlayBtn.classList.add('simulating');
            launcherPlayBtn.innerText = 'ПРОВЕРКА...';
            launcherPlayBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                launcherStatusText.innerText = 'Загрузка игровых ресурсов...';
                launcherPlayBtn.innerText = 'ЗАГРУЗКА...';
                
                let progress = 0;
                launcherProgressFill.style.width = '0%';
                launcherProgressPercent.innerText = '0%';
                
                const progressInterval = setInterval(() => {
                    progress += Math.floor(Math.random() * 8) + 3;
                    if (progress >= 100) {
                        progress = 100;
                        clearInterval(progressInterval);
                        
                        launcherProgressFill.style.width = '100%';
                        launcherProgressPercent.innerText = '100%';
                        launcherStatusText.innerText = 'Запуск игры GTA SAMP...';
                        launcherPlayBtn.innerText = 'ЗАПУСК...';
                        launcherPlayBtn.style.background = '#ffdf00';
                        
                        setTimeout(() => {
                            alert(`Игра успешно запущена! Подключение к серверу play.inf-rp.com с никнеймом ${nick}...`);
                            
                            isSimulating = false;
                            launcherPlayBtn.classList.remove('simulating');
                            launcherPlayBtn.style.pointerEvents = 'all';
                            launcherPlayBtn.style.background = '';
                            launcherPlayBtn.innerText = 'ИГРАТЬ';
                            launcherStatusText.innerText = 'Все файлы обновлены';
                        }, 1500);
                    } else {
                        launcherProgressFill.style.width = `${progress}%`;
                        launcherProgressPercent.innerText = `${progress}%`;
                    }
                }, 120);

            }, 1000);
        });
    }


    /* ==========================================
       13. FAQ Accordion Trigger
       ========================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const panel = item.querySelector('.faq-panel');
        
        if (trigger) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                faqItems.forEach(i => {
                    i.classList.remove('active');
                    const p = i.querySelector('.faq-panel');
                    if (p) p.style.maxHeight = null;
                    const icon = i.querySelector('.faq-icon-box i');
                    if (icon) icon.className = 'fa-solid fa-plus';
                });
                
                if (!isActive) {
                    item.classList.add('active');
                    if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
                    const icon = trigger.querySelector('.faq-icon-box i');
                    if (icon) icon.className = 'fa-solid fa-minus';
                }
            });
        }
    });


    /* ==========================================
       14. Modals Overlays Dialog Logic
       ========================================== */
    const loginModal = document.getElementById('loginModal');
    const openLoginBtn = document.getElementById('openLoginBtn');
    const openLoginBtnMobile = document.getElementById('openLoginBtnMobile');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeDownloadModal = document.getElementById('closeDownloadModal');

    const openModal = (modal) => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = (modal) => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (openLoginBtn) openLoginBtn.addEventListener('click', () => openModal(loginModal));
    if (openLoginBtnMobile) openLoginBtnMobile.addEventListener('click', () => openModal(loginModal));
    if (closeLoginModal) closeLoginModal.addEventListener('click', () => closeModal(loginModal));

    const startPlayBtn = document.getElementById('startPlayBtn');
    const downloadLauncherBtnMain = document.getElementById('downloadLauncherBtnMain');
    
    if (startPlayBtn) startPlayBtn.addEventListener('click', () => openModal(downloadModal));
    if (downloadLauncherBtnMain) downloadLauncherBtnMain.addEventListener('click', () => openModal(downloadModal));
    if (closeDownloadModal) closeDownloadModal.addEventListener('click', () => closeModal(downloadModal));

    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === downloadModal) closeModal(downloadModal);
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal(loginModal);
            closeModal(downloadModal);
        }
    });

    const tabButtons = document.querySelectorAll('.launcher-tab-btn');
    const tabContents = document.querySelectorAll('.launcher-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `tab-${targetId}`) {
                    content.classList.add('active');
                }
            });
        });
    });

    const openStoreBtns = document.querySelectorAll('.open-store-btn');
    openStoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Донат-магазин Infinity RolePlay находится в разработке и скоро будет доступен!');
        });
    });

    /* ==========================================
       15. Interactive Car Tuning Customizer
       ========================================== */
    const tuningCarImg = document.getElementById('tuningCarImg');
    const carNeonGlow = document.getElementById('carNeonGlow');
    const btnTestHydraulics = document.getElementById('btnTestHydraulics');
    const carFrame = document.getElementById('carFrame');
    const colorDots = document.querySelectorAll('.color-dot');
    const neonBtns = document.querySelectorAll('.neon-btn');

    // Body Color options
    const colorFilters = {
        chrome: 'grayscale(1) brightness(1.6) contrast(1.15)',
        red: 'hue-rotate(110deg) saturate(1.8)',
        blue: 'hue-rotate(-40deg) saturate(1.8)',
        purple: 'hue-rotate(40deg) saturate(1.8)',
        gold: 'hue-rotate(180deg) saturate(1.5) brightness(1.2)'
    };

    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            colorDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            const colorKey = dot.getAttribute('data-color');
            if (tuningCarImg && colorFilters[colorKey]) {
                tuningCarImg.style.filter = colorFilters[colorKey];
            }
        });
    });

    // Underglow Neon options
    const neonGlows = {
        none: { background: 'none', shadow: 'none' },
        cyan: { background: 'var(--color-primary)', shadow: '0 0 40px var(--color-primary)' },
        purple: { background: 'var(--color-secondary)', shadow: '0 0 40px var(--color-secondary)' },
        green: { background: 'var(--color-green)', shadow: '0 0 40px var(--color-green)' },
        pink: { background: 'var(--color-red)', shadow: '0 0 40px var(--color-red)' }
    };

    neonBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            neonBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const neonKey = btn.getAttribute('data-neon');
            if (carNeonGlow && neonGlows[neonKey]) {
                const glow = neonGlows[neonKey];
                if (neonKey === 'none') {
                    carNeonGlow.classList.remove('active');
                    carNeonGlow.style.background = '';
                    carNeonGlow.style.boxShadow = '';
                } else {
                    carNeonGlow.style.background = glow.background;
                    carNeonGlow.style.boxShadow = glow.shadow;
                    carNeonGlow.classList.add('active');
                }
            }
        });
    });

    // Hydraulics Bounce trigger
    if (btnTestHydraulics && carFrame) {
        btnTestHydraulics.addEventListener('click', () => {
            carFrame.classList.add('hydraulic-bounce-active');
            
            // Disable button during test to prevent double-clicks
            btnTestHydraulics.style.pointerEvents = 'none';
            btnTestHydraulics.querySelector('span').innerText = 'ТЕСТИРОВАНИЕ...';

            setTimeout(() => {
                carFrame.classList.remove('hydraulic-bounce-active');
                btnTestHydraulics.style.pointerEvents = 'all';
                btnTestHydraulics.querySelector('span').innerText = 'ПРОТЕСТИРОВАТЬ ГИДРАВЛИКУ (КЛИК!)';
            }, 1000);
        });
    }

    // Functional Newsletter Subscription
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        // Disable default browser tooltips so our premium shake-error animation handles it
        subscribeForm.setAttribute('novalidate', 'true');
        
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = subscribeForm.querySelector('.sub-input');
            const button = subscribeForm.querySelector('.btn-sub');
            const email = input.value.trim();

            // Premium custom validation
            if (!email || !email.includes('@') || email.length < 5) {
                if (input) {
                    input.classList.remove('shake-error');
                    void input.offsetWidth; // Trigger reflow to restart CSS animation
                    input.classList.add('shake-error');
                    
                    // Shake cursor too for extra luxury tactile feedback!
                    const cursor = document.getElementById('customCursor');
                    if (cursor) {
                        cursor.classList.add('shake-error');
                        setTimeout(() => cursor.classList.remove('shake-error'), 500);
                    }
                    
                    setTimeout(() => {
                        input.classList.remove('shake-error');
                    }, 500);
                }
                return;
            }

            if (email) {
                input.disabled = true;
                button.disabled = true;
                button.innerHTML = '<i class="fa-solid fa-check"></i> ГОТОВО';
                button.style.background = '#00ff66';
                button.style.boxShadow = '0 0 15px rgba(0, 255, 102, 0.4)';
                button.style.color = '#000';
                
                const policy = subscribeForm.querySelector('.sub-policy');
                if (policy) {
                    policy.innerHTML = `Спасибо! Письмо подтверждения успешно отправлено на <strong>${email}</strong>.`;
                    policy.style.color = '#00ff66';
                    policy.style.fontWeight = '600';
                    policy.style.fontSize = '0.9rem';
                    policy.style.textShadow = '0 0 10px rgba(0, 255, 102, 0.2)';
                }
            }
        });
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
