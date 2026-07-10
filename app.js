/* ==========================================================================
   Infinity RolePlay Client-Side Scripts - Elite Masterpiece Edition
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Custom Luxury Cursor Engine
       ========================================== */
    const cursor = document.getElementById('customCursor');
    const cursorDot = document.getElementById('customCursorDot');

    if (window.matchMedia('(pointer: fine)').matches) {
        if (cursor && cursorDot) {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';

            document.addEventListener('mousemove', (e) => {
                cursor.style.left = `${e.clientX}px`;
                cursor.style.top = `${e.clientY}px`;
                
                cursorDot.style.left = `${e.clientX}px`;
                cursorDot.style.top = `${e.clientY}px`;
            });

            const interactables = document.querySelectorAll('button, a, .char-card, .quest-side, .ip-copy-btn, .faq-trigger, .launcher-tab-btn, .app-icon-item, .iphone-home-btn, .phone-feature-card');
            interactables.forEach(item => {
                item.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
                item.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
            });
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

        card.addEventListener('mouseenter', () => {
            const roleName = card.querySelector('.char-name').innerText;
            const descText = card.getAttribute('data-desc');
            const role = card.getAttribute('data-role');

            previewRole.innerText = roleName;
            previewDesc.innerText = descText;
            charPreviewPanel.classList.add('active');

            // Apply role thematic background glow colors
            const glowColors = {
                cop: 'rgba(0, 240, 255, 0.16)',
                criminal: 'rgba(0, 255, 102, 0.16)',
                leader: 'rgba(157, 49, 252, 0.16)',
                doctor: 'rgba(255, 42, 95, 0.16)',
                soldier: 'rgba(255, 223, 0, 0.16)',
                worker: 'rgba(255, 119, 0, 0.16)'
            };

            const color = glowColors[role] || 'rgba(255, 255, 255, 0.08)';
            const themeOverlay = document.getElementById('heroThemeOverlay');
            if (themeOverlay) {
                themeOverlay.style.background = `radial-gradient(circle at 75% 50%, ${color} 0%, transparent 70%)`;
                themeOverlay.classList.add('active');
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });

    const charactersGridElement = document.getElementById('charactersGrid');
    if (charactersGridElement) {
        charactersGridElement.addEventListener('mouseleave', () => {
            const themeOverlay = document.getElementById('heroThemeOverlay');
            if (themeOverlay) {
                themeOverlay.classList.remove('active');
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
            <div class="phone-app-screen">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>Mazebank</h5>
                </div>
                <div class="bank-balance-box">
                    <div class="balance-lbl">Ваш Баланс</div>
                    <div class="balance-val">$1,452,830</div>
                </div>
                <div class="bank-history-title">История транзакций</div>
                <div class="bank-list">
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
        `,
        cars: `
            <div class="phone-app-screen">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>Мой Гараж</h5>
                </div>
                <div class="car-list">
                    <div class="car-item-card">
                        <div class="car-item-info">
                            <span class="car-item-name">Infernus HD</span>
                            <span class="car-item-plate">INF-888-SA</span>
                        </div>
                        <button class="btn-car-gps">GPS</button>
                    </div>
                    <div class="car-item-card">
                        <div class="car-item-info">
                            <span class="car-item-name">Lowrider Blade</span>
                            <span class="car-item-plate">GANG-ST-SA</span>
                        </div>
                        <button class="btn-car-gps">GPS</button>
                    </div>
                </div>
            </div>
        `,
        map: `
            <div class="phone-app-screen">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>GPS Карта</h5>
                </div>
                <div class="simulated-map">
                    <div class="map-line-draw"></div>
                    <div class="map-point point-gps" title="Вы здесь"></div>
                    <div class="map-point point-home" title="Ваш дом"></div>
                    <div class="map-point point-job" title="Работа"></div>
                </div>
                <div class="map-legend">
                    <span class="text-primary"><i class="fa-solid fa-circle"></i> Вы</span>
                    <span class="text-green"><i class="fa-solid fa-circle"></i> Дом</span>
                    <span class="text-yellow"><i class="fa-solid fa-circle"></i> Работа</span>
                </div>
            </div>
        `,
        chat: `
            <div class="phone-app-screen">
                <div class="app-header">
                    <button class="app-back-btn" id="appBackBtn"><i class="fa-solid fa-chevron-left"></i> Назад</button>
                    <h5>Диалоги</h5>
                </div>
                <div class="chat-bubbles-container">
                    <div class="bubble incoming">Привет! Приезжай к респе Grove Street, у нас терра через 10 минут!</div>
                    <div class="bubble outgoing">Ок, вылетаю с базы LSPD на вертолете. Ждите!</div>
                    <div class="bubble incoming">Захвати броники со склада, если сможешь)</div>
                </div>
            </div>
        `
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
                launcherStatusText.innerText = 'Ожидание установки GTA San Andreas...';
                launcherProgressPercent.innerText = '0%';
                launcherProgressFill.style.width = '0%';
                launcherPlayBtn.innerText = 'СКАЧАТЬ GTA';
                launcherPlayBtn.style.background = '#00f0ff';
                launcherPlayBtn.style.boxShadow = '0 5px 15px rgba(0, 240, 255, 0.35)';
            } else {
                launcherStatusText.innerText = 'Все файлы обновлены';
                launcherProgressPercent.innerText = '100%';
                launcherProgressFill.style.width = '100%';
                launcherPlayBtn.innerText = 'ИГРАТЬ';
                launcherPlayBtn.style.background = '#00ff66';
                launcherPlayBtn.style.boxShadow = '0 5px 15px rgba(0, 230, 118, 0.35)';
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
        
        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-panel').style.maxHeight = null;
                const icon = i.querySelector('.faq-icon-box i');
                if (icon) icon.className = 'fa-solid fa-plus';
            });
            
            if (!isActive) {
                item.classList.add('active');
                panel.style.maxHeight = panel.scrollHeight + 'px';
                const icon = trigger.querySelector('.faq-icon-box i');
                if (icon) icon.className = 'fa-solid fa-minus';
            }
        });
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
        chrome: 'none',
        red: 'hue-rotate(320deg) saturate(1.8) brightness(0.9)',
        blue: 'hue-rotate(180deg) saturate(1.8) brightness(1)',
        purple: 'hue-rotate(250deg) saturate(2) brightness(0.95)',
        gold: 'hue-rotate(40deg) saturate(2) brightness(1.1)'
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
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = subscribeForm.querySelector('.sub-input');
            const button = subscribeForm.querySelector('.btn-sub');
            const email = input.value.trim();

            if (email) {
                input.disabled = true;
                button.disabled = true;
                button.innerHTML = '<i class="fa-solid fa-check"></i> ГОТОВО';
                button.style.background = '#00ff66';
                button.style.boxShadow = '0 0 15px rgba(0, 255, 102, 0.4)';
                button.style.color = '#000';
                
                const policy = subscribeForm.querySelector('.sub-policy');
                if (policy) {
                    policy.innerHTML = `Спасибо! Мы отправили письмо подтверждения на адрес <strong>${email}</strong>.`;
                    policy.style.color = '#00ff66';
                    policy.style.fontWeight = '600';
                }
            }
        });
    }
});
