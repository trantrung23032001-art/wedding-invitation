/* ===================================
   HAMBURGER MENU - WEDDING INVITATION
   JavaScript cho menu mobile
   =================================== */

(function() {
    // Tạo HTML cho hamburger menu
    function createHamburgerMenu() {
        // Tạo nút hamburger - đặt vào trong header-actions container
        const headerActions = document.querySelector('.header .header-actions');
        
        // Only create hamburger button if header-actions exists (for template pages)
        if (!headerActions) {
            return; // Don't create hamburger on templates.html
        }
        
        const hamburgerBtn = document.createElement('button');
        hamburgerBtn.className = 'hamburger-btn';
        hamburgerBtn.innerHTML = '<span></span><span></span><span></span>';
        hamburgerBtn.setAttribute('aria-label', 'Menu');
        headerActions.appendChild(hamburgerBtn);

        // Tạo overlay
        const overlay = document.createElement('div');
        overlay.className = 'hamburger-overlay';
        document.body.appendChild(overlay);

        // Tạo menu sidebar
        const menu = document.createElement('nav');
        menu.className = 'hamburger-menu';
        
        // Check if this is templates.html page
        const isTemplatesPage = window.location.pathname.includes('templates.html');
        
        if (isTemplatesPage) {
            // Menu cho trang templates.html - simple close button only
            menu.innerHTML = `
                <button class="hamburger-close" aria-label="Đóng menu">&times;</button>
            `;
        } else {
            // Menu cho các trang template thiệp cưới
            menu.innerHTML = `
                <button class="hamburger-close" aria-label="Đóng menu">&times;</button>
                <ul class="nav-links">
                    <li><a href="#couple">Cô Dâu & Chú Rể</a></li>
                    <li><a href="#event">Thông Tin Tiệc</a></li>
                    <li><a href="#gallery">Khoảnh Khắc</a></li>
                    <li><a href="#rsvp">Xác Nhận Tham Dự</a></li>
                    <li><a href="#countdown">Đếm Ngược</a></li>
                    <li class="music-toggle-item"><a href="#" class="music-toggle"><span class="music-icon">🎵</span> <span class="music-text">Bật Nhạc</span></a></li>
                </ul>
            `;
        }
        document.body.appendChild(menu);

        // Toggle menu - chỉ mở/đóng khi click vào hamburger button
        hamburgerBtn.addEventListener('click', function() {
            const isActive = menu.classList.contains('active');
            if (isActive) {
                menu.classList.remove('active');
                overlay.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                document.body.style.overflow = '';
            } else {
                menu.classList.add('active');
                overlay.classList.add('active');
                hamburgerBtn.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
        
        // Click vào overlay -> đóng menu
        overlay.addEventListener('click', function() {
            menu.classList.remove('active');
            overlay.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Click vào nút đóng -> đóng menu
        const closeBtn = menu.querySelector('.hamburger-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                menu.classList.remove('active');
                overlay.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Đóng menu khi click vào link (trừ music toggle)
        const navLinks = menu.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (!link.classList.contains('music-toggle')) {
                    menu.classList.remove('active');
                    overlay.classList.remove('active');
                    hamburgerBtn.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Music toggle (only for non-templates pages)
        if (!isTemplatesPage) {
            const musicToggle = menu.querySelector('.music-toggle');
            const musicText = menu.querySelector('.music-text');
            const musicIcon = menu.querySelector('.music-icon');
            const audio = document.getElementById('weddingMusic');
            
            if (musicToggle && audio) {
                let isPlaying = false;
                
                musicToggle.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (isPlaying) {
                        audio.pause();
                        musicText.textContent = 'Bật Nhạc';
                        musicIcon.textContent = '🎵';
                    } else {
                        audio.play().catch(function(err) { console.log('Audio play failed:', err); });
                        musicText.textContent = 'Tắt Nhạc';
                        musicIcon.textContent = '🔇';
                    }
                    isPlaying = !isPlaying;
                });

                // Đồng bộ với nút music gốc (nếu có)
                const originalMusicBtn = document.querySelector('.music-btn');
                if (originalMusicBtn) {
                    originalMusicBtn.addEventListener('click', function() {
                        isPlaying = !isPlaying;
                        if (isPlaying) {
                            musicText.textContent = 'Tắt Nhạc';
                            musicIcon.textContent = '🔇';
                        } else {
                            musicText.textContent = 'Bật Nhạc';
                            musicIcon.textContent = '🎵';
                        }
                    });
                }
            }
        }
    }

    // Khởi tạo khi DOM loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createHamburgerMenu);
    } else {
        createHamburgerMenu();
    }
})();
