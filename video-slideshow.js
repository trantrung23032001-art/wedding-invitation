// Video Slideshow PRO - Full Featured JavaScript
// Like Canva/CapCut

class VideoSlideshowPro {
    constructor() {
        // State
        this.slides = [];
        this.currentSlideIndex = 0;
        this.selectedFilter = 'none';
        this.selectedTransition = 'fade';
        this.aspectRatio = '16:9';
        this.videoDuration = 30;
        this.textOverlays = [];
        this.selectedTextIndex = -1;
        this.stickers = [];
        this.selectedMusic = null;
        this.musicSettings = { trimStart: 0, trimEnd: 100, fadeIn: 0, fadeOut: 0, volume: 100 };
        this.watermark = { enabled: false, text: 'Quang Trung Wedding', position: 'bottom-right' };
        this.exportSettings = { quality: '720', fps: 30, format: 'webm' };
        this.isPlaying = false;
        this.previewStartTime = null;
        
        // Undo/Redo
        this.history = [];
        this.historyIndex = -1;
        this.maxHistory = 50;
        
        // Photo Editor
        this.selectedSlideForEdit = null;
        this.photoEditorSettings = { crop: null, rotate: 0, flipH: false, flipV: false };
        
        // Text Animations
        this.textAnimations = ['none', 'fadeIn', 'slideIn', 'bounce', 'typewriter', 'zoomIn', 'flip', 'rollIn'];
        
        // Speed control
        this.speedOptions = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];
        
        // Filters presets
        this.filters = {
            none: 'none',
            vintage: 'sepia(0.3) contrast(1.1) brightness(0.9)',
            bw: 'grayscale(1) contrast(1.2)',
            sepia: 'sepia(0.8)',
            warm: 'sepia(0.2) saturate(1.3) hue-rotate(-10deg)',
            cool: 'saturate(0.8) hue-rotate(10deg)',
            bright: 'brightness(1.2) contrast(1.1)',
            dark: 'brightness(0.7) contrast(1.3)',
            vivid: 'saturate(1.5) contrast(1.1)',
            muted: 'saturate(0.6) brightness(0.9)',
            golden: 'sepia(0.4) saturate(1.4) hue-rotate(-20deg)',
            blue: 'hue-rotate(180deg) saturate(0.8)',
            pink: 'hue-rotate(300deg) saturate(1.2)',
            green: 'hue-rotate(100deg) saturate(1.1)',
            artistic: 'contrast(1.5) saturate(1.5) hue-rotate(20deg)'
        };
        
        // Templates
        this.templates = {
            romantic: { filter: 'warm', transition: 'fade', fonts: ['Dancing Script', 'Playfair Display'], colors: ['#FF6B6B', '#FFB6C1'] },
            modern: { filter: 'none', transition: 'slide-left', fonts: ['Roboto', 'Arial'], colors: ['#333', '#666'] },
            classic: { filter: 'vintage', transition: 'dissolve', fonts: ['Playfair Display', 'Great Vibes'], colors: ['#8B4513', '#D4AF37'] },
            beach: { filter: 'warm', transition: 'slide-up', fonts: ['Pacifico', 'Roboto'], colors: ['#00BFFF', '#FFD700'] },
            garden: { filter: 'vivid', transition: 'fade', fonts: ['Dancing Script', 'Roboto'], colors: ['#FF69B4', '#32CD32'] },
            vintage: { filter: 'sepia', transition: 'blur', fonts: ['Great Vibes', 'Playfair Display'], colors: ['#8B7355', '#D2B48C'] },
            luxury: { filter: 'golden', transition: 'zoom-in', fonts: ['Playfair Display', 'Great Vibes'], colors: ['#D4AF37', '#FFD700'] },
            minimalist: { filter: 'none', transition: 'fade', fonts: ['Roboto', 'Arial'], colors: ['#000', '#FFF'] },
            bohemian: { filter: 'warm', transition: 'slide-right', fonts: ['Pacifico', 'Dancing Script'], colors: ['#DEB887', '#CD853F'] },
            traditional: { filter: 'vivid', transition: 'fade', fonts: ['Playfair Display', 'Roboto'], colors: ['#DC143C', '#FFD700'] }
        };
        
        // Stickers
        this.stickersData = {
            hearts: ['❤️', '💕', '💖', '💗', '💓', '💞', '💘', '💝', '♥️', '🤍'],
            flowers: ['🌸', '🌹', '🌺', '🌻', '🌼', '🌷', '💐', '🌵', '🌲', '🌳'],
            rings: ['💍', '💎', '👑', '💒', '🎀', '🎁', '🎊', '🎉', '✨', '⭐'],
            emoji: ['😊', '😍', '🥰', '😘', '🤗', '😁', '🥺', '😊', '🌟', '💫'],
            shapes: ['⭕', '⭐', '💫', '✨', '🔶', '🔷', '🔸', '🔹', '💠', '🎯']
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.initCanvas();
        this.loadStickers('hearts');
        this.updateCanvasSize();
    }
    
    bindEvents() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e));
        });
        
        // Upload area
        const uploadArea = document.getElementById('uploadArea');
        const imageInput = document.getElementById('imageInput');
        
        uploadArea.addEventListener('click', () => imageInput.click());
        imageInput.addEventListener('change', (e) => this.handleImageUpload(e));
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            this.handleFiles(e.dataTransfer.files);
        });
        
        // Aspect ratio
        document.getElementById('aspectRatio').addEventListener('change', (e) => {
            this.aspectRatio = e.target.value;
            this.updateCanvasSize();
        });
        
        // Templates
        document.getElementById('templateSelect').addEventListener('change', (e) => {
            this.applyTemplate(e.target.value);
        });
        
        // Save/Load project
        document.getElementById('btnSaveProject').addEventListener('click', () => this.saveProject());
        document.getElementById('btnLoadProject').addEventListener('click', () => document.getElementById('projectInput').click());
        document.getElementById('projectInput').addEventListener('change', (e) => this.loadProject(e));
        
        // Add text
        document.getElementById('btnAddText').addEventListener('click', () => this.addText());
        
        // Text presets
        document.querySelectorAll('.text-preset').forEach(btn => {
            btn.addEventListener('click', (e) => this.applyTextPreset(e.currentTarget.dataset.preset));
        });
        
        // Text options
        document.getElementById('textContent').addEventListener('input', (e) => this.updateSelectedText(e.target.value));
        document.getElementById('textFont').addEventListener('change', (e) => this.updateTextFont(e.target.value));
        document.getElementById('textColor').addEventListener('input', (e) => this.updateTextColor(e.target.value));
        document.getElementById('textBgColor').addEventListener('input', (e) => this.updateTextBgColor(e.target.value));
        document.getElementById('textBgOpacity').addEventListener('input', (e) => this.updateTextBgOpacity(e.target.value));
        
        document.querySelectorAll('.btn-align').forEach(btn => {
            btn.addEventListener('click', (e) => this.updateTextAlign(e.currentTarget.dataset.align));
        });
        
        document.getElementById('btnDeleteText').addEventListener('click', () => this.deleteSelectedText());
        
        // Filters
        document.querySelectorAll('.filter-item').forEach(item => {
            item.addEventListener('click', (e) => this.selectFilter(e.currentTarget.dataset.filter));
        });
        
        // Filter sliders
        document.getElementById('brightnessSlider').addEventListener('input', (e) => this.updateFilterValue('brightness', e.target.value));
        document.getElementById('contrastSlider').addEventListener('input', (e) => this.updateFilterValue('contrast', e.target.value));
        document.getElementById('saturationSlider').addEventListener('input', (e) => this.updateFilterValue('saturation', e.target.value));
        document.getElementById('warmthSlider').addEventListener('input', (e) => this.updateFilterValue('warmth', e.target.value));
        document.getElementById('btnResetFilters').addEventListener('click', () => this.resetFilters());
        
        // Music
        document.getElementById('btnUploadMusic').addEventListener('click', () => document.getElementById('musicInput').click());
        document.getElementById('musicInput').addEventListener('change', (e) => this.handleMusicUpload(e));
        
        document.querySelectorAll('.music-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn-play-music')) {
                    this.selectMusic(item.dataset.music, item.querySelector('span').textContent);
                }
            });
        });
        
        document.querySelectorAll('.btn-play-music').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMusicPlay(btn);
            });
        });
        
        // Music editor sliders
        document.getElementById('trimStart').addEventListener('input', (e) => {
            this.musicSettings.trimStart = e.target.value;
            document.getElementById('trimStartValue').textContent = this.formatTime(e.target.value / 100 * this.videoDuration);
        });
        document.getElementById('trimEnd').addEventListener('input', (e) => {
            this.musicSettings.trimEnd = e.target.value;
            document.getElementById('trimEndValue').textContent = this.formatTime(e.target.value / 100 * this.videoDuration);
        });
        document.getElementById('fadeIn').addEventListener('input', (e) => {
            this.musicSettings.fadeIn = e.target.value;
            document.getElementById('fadeInValue').textContent = e.target.value + 's';
        });
        document.getElementById('fadeOut').addEventListener('input', (e) => {
            this.musicSettings.fadeOut = e.target.value;
            document.getElementById('fadeOutValue').textContent = e.target.value + 's';
        });
        document.getElementById('musicVolume').addEventListener('input', (e) => {
            this.musicSettings.volume = e.target.value;
            document.getElementById('volumeValue').textContent = e.target.value + '%';
        });
        
        // Sticker categories
        document.querySelectorAll('.sticker-cat-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.sticker-cat-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.loadStickers(e.currentTarget.dataset.cat);
            });
        });
        
        // Transition
        document.getElementById('transitionSelect').addEventListener('change', (e) => {
            this.selectedTransition = e.target.value;
        });
        document.getElementById('transitionDuration').addEventListener('input', (e) => {
            document.getElementById('transitionDurationValue').textContent = e.target.value + 's';
        });
        
        // Duration
        document.getElementById('videoDuration').addEventListener('change', (e) => {
            if (e.target.value === 'custom') {
                document.getElementById('customDuration').style.display = 'block';
            } else {
                document.getElementById('customDuration').style.display = 'none';
                this.videoDuration = parseInt(e.target.value);
            }
            this.updateTotalTime();
        });
        document.getElementById('customDuration').addEventListener('input', (e) => {
            this.videoDuration = parseInt(e.target.value) || 30;
            this.updateTotalTime();
        });
        
        // Export settings
        document.getElementById('exportQuality').addEventListener('change', (e) => {
            this.exportSettings.quality = e.target.value;
            this.updateFileSizeEstimate();
        });
        document.getElementById('exportFps').addEventListener('change', (e) => {
            this.exportSettings.fps = parseInt(e.target.value);
            this.updateFileSizeEstimate();
        });
        document.getElementById('exportFormat').addEventListener('change', (e) => {
            this.exportSettings.format = e.target.value;
            this.updateFileSizeEstimate();
        });
        
        // Watermark
        document.getElementById('enableWatermark').addEventListener('change', (e) => {
            this.watermark.enabled = e.target.checked;
        });
        document.getElementById('watermarkText').addEventListener('input', (e) => {
            this.watermark.text = e.target.value;
        });
        document.getElementById('watermarkPosition').addEventListener('change', (e) => {
            this.watermark.position = e.target.value;
        });
        
        // Preview and Export
        document.getElementById('btnPreviewFull').addEventListener('click', () => this.startPreview());
        document.getElementById('btnExportFull').addEventListener('click', () => this.exportVideoReal());
        
        // Undo/Redo Buttons
        document.getElementById('btnUndo').addEventListener('click', () => this.undo());
        document.getElementById('btnRedo').addEventListener('click', () => this.redo());
        
        // Undo/Redo keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                e.preventDefault();
                if (e.shiftKey) {
                    this.redo();
                } else {
                    this.undo();
                }
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
                e.preventDefault();
                this.redo();
            }
        });
        
        // Text Animation
        document.getElementById('textAnimation').addEventListener('change', (e) => {
            this.setTextAnimation(e.target.value);
        });
        
        // Photo Editor Buttons
        document.getElementById('btnRotateLeft').addEventListener('click', () => this.rotatePhoto(-90));
        document.getElementById('btnRotateRight').addEventListener('click', () => this.rotatePhoto(90));
        document.getElementById('btnFlipH').addEventListener('click', () => this.flipPhoto(true));
        document.getElementById('btnFlipV').addEventListener('click', () => this.flipPhoto(false));
        
        // Speed Control
        document.getElementById('btnApplySpeed').addEventListener('click', () => {
            const speed = parseFloat(document.getElementById('speedSelect').value);
            this.setSlideSpeed(this.currentSlideIndex, speed);
            this.showToast(`Speed: ${speed}x applied to slide ${this.currentSlideIndex + 1}`, 'success');
        });
        document.getElementById('btnApplySpeedAll').addEventListener('click', () => {
            const speed = parseFloat(document.getElementById('speedSelect').value);
            this.setAllSlidesSpeed(speed);
            this.showToast(`Speed: ${speed}x applied to all slides`, 'success');
        });
        document.getElementById('btnAddSlide').addEventListener('click', () => this.addSlide());
        
        // Timeline scrubber
        document.getElementById('timelineScrubber').addEventListener('input', (e) => {
            this.seekTo(e.target.value);
        });
        
        // Play/Pause
        document.getElementById('btnPlayPause').addEventListener('click', () => this.togglePlayPause());
        
        // Close modal
        window.closeExportModal = () => {
            document.getElementById('exportModal').classList.remove('active');
        };
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Delete' && this.selectedTextIndex >= 0) {
                this.deleteSelectedText();
            }
            if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                e.preventDefault();
                this.togglePlayPause();
            }
        });
    }
    
    initCanvas() {
        this.canvas = document.getElementById('previewCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.clearCanvas();
    }
    
    updateCanvasSize() {
        const ratios = {
            '9:16': { width: 720, height: 1280 },
            '16:9': { width: 1280, height: 720 },
            '1:1': { width: 1080, height: 1080 },
            '4:3': { width: 1024, height: 768 },
            '4:5': { width: 864, height: 1080 }
        };
        
        const size = ratios[this.aspectRatio] || ratios['16:9'];
        this.canvas.width = size.width;
        this.canvas.height = size.height;
        this.render();
    }
    
    switchTab(e) {
        const tabName = e.currentTarget.dataset.tab;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.currentTarget.classList.add('active');
        
        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }
    
    handleImageUpload(e) {
        this.handleFiles(e.target.files);
        e.target.value = '';
    }
    
    handleFiles(files) {
        const maxFiles = 50;
        const filesToProcess = Array.from(files).slice(0, maxFiles - this.slides.length);
        
        filesToProcess.forEach(file => {
            if (!file.type.startsWith('image/')) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                this.addSlide(e.target.result);
            };
            reader.readAsDataURL(file);
        });
    }
    
    addSlide(imageSrc) {
        const slide = {
            id: Date.now() + Math.random(),
            image: imageSrc,
            duration: this.videoDuration / Math.max(1, this.slides.length + 1),
            filter: this.selectedFilter,
            textOverlays: [],
            stickers: []
        };
        
        this.slides.push(slide);
        this.renderTimeline();
        this.currentSlideIndex = this.slides.length - 1;
        this.render();
    }
    
    renderTimeline() {
        const container = document.getElementById('timelineTracks');
        container.innerHTML = '';
        
        this.slides.forEach((slide, index) => {
            const slideEl = document.createElement('div');
            slideEl.className = `timeline-slide${index === this.currentSlideIndex ? ' active' : ''}`;
            slideEl.innerHTML = `
                <img src="${slide.image}" alt="Slide ${index + 1}">
                <span class="slide-duration">${slide.duration.toFixed(1)}s</span>
            `;
            slideEl.addEventListener('click', () => {
                this.currentSlideIndex = index;
                this.renderTimeline();
                this.render();
            });
            container.appendChild(slideEl);
        });
        
        this.updateTotalTime();
    }
    
    updateTotalTime() {
        const totalTime = this.slides.reduce((sum, slide) => sum + slide.duration, 0) || this.videoDuration;
        document.getElementById('totalTime').textContent = this.formatTime(totalTime);
    }
    
    addSlide() {
        if (this.slides.length === 0) {
            this.showToast('Vui lòng upload ảnh trước!', 'warning');
            return;
        }
        
        // Duplicate current slide
        const currentSlide = this.slides[this.currentSlideIndex];
        const newSlide = { ...currentSlide, id: Date.now() + Math.random() };
        this.slides.splice(this.currentSlideIndex + 1, 0, newSlide);
        this.currentSlideIndex++;
        this.renderTimeline();
        this.render();
    }
    
    // Text functions
    addText() {
        const textOverlay = {
            id: Date.now(),
            text: 'Nhập text',
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            font: 'Playfair Display',
            fontSize: 48,
            color: '#ffffff',
            bgColor: '#000000',
            bgOpacity: 0.5,
            align: 'center'
        };
        
        this.textOverlays.push(textOverlay);
        this.selectedTextIndex = this.textOverlays.length - 1;
        this.showTextOptions();
        this.render();
    }
    
    applyTextPreset(preset) {
        const presets = {
            title: { text: 'WEDDING', fontSize: 64, font: 'Playfair Display' },
            names: { text: 'Anh A & Chị B', fontSize: 48, font: 'Dancing Script' },
            date: { text: '15.01.2026', fontSize: 32, font: 'Roboto' },
            quote: { text: '"Hạnh phúc là..."', fontSize: 36, font: 'Great Vibes' }
        };
        
        const p = presets[preset];
        this.addText();
        const text = this.textOverlays[this.textOverlays.length - 1];
        text.text = p.text;
        text.fontSize = p.fontSize;
        text.font = p.font;
        
        this.updateTextOptionsUI();
        this.render();
    }
    
    showTextOptions() {
        document.getElementById('textOptions').style.display = 'block';
        this.updateTextOptionsUI();
    }
    
    updateTextOptionsUI() {
        if (this.selectedTextIndex < 0 || !this.textOverlays[this.selectedTextIndex]) return;
        
        const text = this.textOverlays[this.selectedTextIndex];
        document.getElementById('textContent').value = text.text;
        document.getElementById('textFont').value = text.font;
        document.getElementById('textColor').value = text.color;
        document.getElementById('textBgColor').value = text.bgColor;
        document.getElementById('textBgOpacity').value = text.bgOpacity * 100;
    }
    
    updateSelectedText(value) {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays[this.selectedTextIndex].text = value;
            this.render();
        }
    }
    
    updateTextFont(font) {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays[this.selectedTextIndex].font = font;
            this.render();
        }
    }
    
    updateTextColor(color) {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays[this.selectedTextIndex].color = color;
            this.render();
        }
    }
    
    updateTextBgColor(color) {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays[this.selectedTextIndex].bgColor = color;
            this.render();
        }
    }
    
    updateTextBgOpacity(value) {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays[this.selectedTextIndex].bgOpacity = value / 100;
            this.render();
        }
    }
    
    updateTextAlign(align) {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays[this.selectedTextIndex].align = align;
            document.querySelectorAll('.btn-align').forEach(btn => btn.classList.remove('active'));
            document.querySelector(`[data-align="${align}"]`).classList.add('active');
            this.render();
        }
    }
    
    deleteSelectedText() {
        if (this.selectedTextIndex >= 0) {
            this.textOverlays.splice(this.selectedTextIndex, 1);
            this.selectedTextIndex = -1;
            document.getElementById('textOptions').style.display = 'none';
            this.render();
        }
    }
    
    // Filter functions
    selectFilter(filter) {
        this.selectedFilter = filter;
        
        document.querySelectorAll('.filter-item').forEach(item => {
            item.classList.toggle('active', item.dataset.filter === filter);
        });
        
        // Update sliders to 0 when selecting preset
        document.getElementById('brightnessSlider').value = 0;
        document.getElementById('contrastSlider').value = 0;
        document.getElementById('saturationSlider').value = 0;
        document.getElementById('warmthSlider').value = 0;
        
        this.render();
    }
    
    updateFilterValue(type, value) {
        document.getElementById(`${type}Value`).textContent = value;
        this.render();
    }
    
    resetFilters() {
        this.selectedFilter = 'none';
        document.querySelectorAll('.filter-item').forEach(item => {
            item.classList.toggle('active', item.dataset.filter === 'none');
        });
        
        document.getElementById('brightnessSlider').value = 0;
        document.getElementById('contrastSlider').value = 0;
        document.getElementById('saturationSlider').value = 0;
        document.getElementById('warmthSlider').value = 0;
        
        document.getElementById('brightnessValue').textContent = '0';
        document.getElementById('contrastValue').textContent = '0';
        document.getElementById('saturationValue').textContent = '0';
        document.getElementById('warmthValue').textContent = '0';
        
        this.render();
    }
    
    getFilterString() {
        let filter = this.filters[this.selectedFilter] || 'none';
        
        const brightness = parseInt(document.getElementById('brightnessSlider').value);
        const contrast = parseInt(document.getElementById('contrastSlider').value);
        const saturation = parseInt(document.getElementById('saturationSlider').value);
        const warmth = parseInt(document.getElementById('warmthSlider').value);
        
        if (brightness !== 0) {
            filter += ` brightness(${1 + brightness / 100})`;
        }
        if (contrast !== 0) {
            filter += ` contrast(${1 + contrast / 100})`;
        }
        if (saturation !== 0) {
            filter += ` saturate(${1 + saturation / 100})`;
        }
        
        return filter;
    }
    
    // Music functions
    selectMusic(musicId, musicName) {
        this.selectedMusic = musicId;
        document.getElementById('currentMusicName').textContent = musicName;
        document.getElementById('musicEditor').style.display = 'block';
        
        document.querySelectorAll('.music-item').forEach(item => {
            item.style.background = item.dataset.music === musicId ? 'rgba(139, 21, 56, 0.3)' : '';
        });
    }
    
    toggleMusicPlay(btn) {
        const isPlaying = btn.classList.contains('playing');
        
        document.querySelectorAll('.btn-play-music').forEach(b => {
            b.innerHTML = '<i class="fas fa-play"></i>';
            b.classList.remove('playing');
        });
        
        if (!isPlaying) {
            btn.innerHTML = '<i class="fas fa-pause"></i>';
            btn.classList.add('playing');
            // In real implementation, play audio here
        }
    }
    
    handleMusicUpload(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('audio/')) {
            const url = URL.createObjectURL(file);
            this.selectMusic('uploaded', file.name);
            // In real implementation, load and play the audio
        }
        e.target.value = '';
    }
    
    // Sticker functions
    loadStickers(category) {
        const container = document.getElementById('stickerGrid');
        container.innerHTML = '';
        
        const stickers = this.stickersData[category] || [];
        stickers.forEach(sticker => {
            const el = document.createElement('div');
            el.className = 'sticker-item';
            el.textContent = sticker;
            el.addEventListener('click', () => this.addSticker(sticker));
            container.appendChild(el);
        });
    }
    
    addSticker(sticker) {
        this.stickers.push({
            id: Date.now(),
            text: sticker,
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            size: 64,
            rotation: 0
        });
        this.render();
    }
    
    // Template functions
    applyTemplate(templateName) {
        const template = this.templates[templateName];
        if (!template) return;
        
        // Apply filter
        this.selectFilter(template.filter);
        
        // Apply transition
        document.getElementById('transitionSelect').value = template.transition;
        this.selectedTransition = template.transition;
        
        // Update text fonts
        if (template.fonts && this.textOverlays.length > 0) {
            this.textOverlays.forEach((text, i) => {
                text.font = template.fonts[i % template.fonts.length];
            });
            this.render();
        }
        
        this.showToast(`Đã áp dụng template: ${templateName}`, 'success');
    }
    
    // Toast Notification System
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: ${type === 'success' ? '#28A745' : type === 'error' ? '#DC3545' : type === 'warning' ? '#FFC107' : '#17a2b8'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            z-index: 3000;
            font-size: 14px;
            animation: slideInRight 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
        toast.innerHTML = `<i class="fas ${icons[type]}"></i> ${message}`;
        document.body.appendChild(toast);
        
        // Add animation styles
        if (!document.getElementById('toastAnimationStyle')) {
            const style = document.createElement('style');
            style.id = 'toastAnimationStyle';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Project save/load
    saveProject() {
        const project = {
            slides: this.slides,
            textOverlays: this.textOverlays,
            stickers: this.stickers,
            settings: {
                aspectRatio: this.aspectRatio,
                videoDuration: this.videoDuration,
                selectedFilter: this.selectedFilter,
                selectedTransition: this.selectedTransition,
                watermark: this.watermark,
                exportSettings: this.exportSettings,
                musicSettings: this.musicSettings
            }
        };
        
        const blob = new Blob([JSON.stringify(project)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wedding-project-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    loadProject(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const project = JSON.parse(event.target.result);
                this.slides = project.slides || [];
                this.textOverlays = project.textOverlays || [];
                this.stickers = project.stickers || [];
                
                if (project.settings) {
                    this.aspectRatio = project.settings.aspectRatio || '16:9';
                    this.videoDuration = project.settings.videoDuration || 30;
                    this.selectedFilter = project.settings.selectedFilter || 'none';
                    this.selectedTransition = project.settings.selectedTransition || 'fade';
                    this.watermark = project.settings.watermark || this.watermark;
                    this.exportSettings = project.settings.exportSettings || this.exportSettings;
                    this.musicSettings = project.settings.musicSettings || this.musicSettings;
                }
                
                this.updateCanvasSize();
                this.renderTimeline();
                this.render();
                this.showToast('Đã tải project thành công!', 'success');
            } catch (err) {
                this.showToast('Lỗi khi tải project: ' + err.message, 'error');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }
    
    // Render functions
    clearCanvas() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    render() {
        this.clearCanvas();
        
        if (this.slides.length === 0) {
            // Show placeholder
            this.ctx.fillStyle = '#333';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.fillStyle = '#666';
            this.ctx.font = '24px Roboto';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Upload ảnh để bắt đầu', this.canvas.width / 2, this.canvas.height / 2);
            return;
        }
        
        const slide = this.slides[this.currentSlideIndex];
        if (!slide) return;
        
        // Draw image with filter
        const img = new Image();
        img.src = slide.image;
        img.onload = () => {
            this.ctx.save();
            this.ctx.filter = this.getFilterString();
            
            // Draw image fit
            const imgRatio = img.width / img.height;
            const canvasRatio = this.canvas.width / this.canvas.height;
            
            let drawWidth, drawHeight, offsetX, offsetY;
            
            if (imgRatio > canvasRatio) {
                drawHeight = this.canvas.height;
                drawWidth = img.width * (this.canvas.height / img.height);
                offsetX = (this.canvas.width - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = this.canvas.width;
                drawHeight = img.height * (this.canvas.width / img.width);
                offsetX = 0;
                offsetY = (this.canvas.height - drawHeight) / 2;
            }
            
            this.ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            this.ctx.restore();
            
            // Draw text overlays
            this.textOverlays.forEach(text => {
                this.ctx.save();
                this.ctx.font = `${text.fontSize}px ${text.font}`;
                this.ctx.fillStyle = text.color;
                this.ctx.textAlign = text.align;
                
                if (text.bgOpacity > 0) {
                    const metrics = this.ctx.measureText(text.text);
                    const padding = 10;
                    const bgHeight = text.fontSize + padding * 2;
                    const bgWidth = metrics.width + padding * 2;
                    
                    let bgX = text.x;
                    if (text.align === 'center') bgX -= bgWidth / 2;
                    else if (text.align === 'right') bgX -= bgWidth;
                    
                    this.ctx.fillStyle = `rgba(${hexToRgb(text.bgColor)}, ${text.bgOpacity})`;
                    this.ctx.fillRect(bgX, text.y - text.fontSize, bgWidth, bgHeight);
                }
                
                this.ctx.fillText(text.text, text.x, text.y);
                this.ctx.restore();
            });
            
            // Draw stickers
            this.stickers.forEach(sticker => {
                this.ctx.save();
                this.ctx.font = `${sticker.size}px Arial`;
                this.ctx.textAlign = 'center';
                this.ctx.textBaseline = 'middle';
                this.ctx.translate(sticker.x, sticker.y);
                this.ctx.rotate(sticker.rotation * Math.PI / 180);
                this.ctx.fillText(sticker.text, 0, 0);
                this.ctx.restore();
            });
            
            // Draw watermark
            if (this.watermark.enabled) {
                this.ctx.save();
                this.ctx.font = '16px Roboto';
                this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
                this.ctx.textAlign = 'right';
                
                let x, y;
                const padding = 20;
                
                switch (this.watermark.position) {
                    case 'top-left':
                        x = padding;
                        y = padding + 16;
                        this.ctx.textAlign = 'left';
                        break;
                    case 'top-right':
                        x = this.canvas.width - padding;
                        y = padding + 16;
                        break;
                    case 'bottom-left':
                        x = padding;
                        y = this.canvas.height - padding;
                        this.ctx.textAlign = 'left';
                        break;
                    case 'center':
                        x = this.canvas.width / 2;
                        y = this.canvas.height / 2;
                        this.ctx.textAlign = 'center';
                        break;
                    default: // bottom-right
                        x = this.canvas.width - padding;
                        y = this.canvas.height - padding;
                }
                
                this.ctx.fillText(this.watermark.text, x, y);
                this.ctx.restore();
            }
        };
    }
    
    // Preview functions
    startPreview() {
        if (this.slides.length === 0) {
            this.showToast('Vui lòng upload ảnh trước!', 'warning');
            return;
        }
        
        this.isPlaying = true;
        this.previewStartTime = Date.now();
        this.currentSlideIndex = 0;
        document.getElementById('btnPlayPause').innerHTML = '<i class="fas fa-pause"></i>';
        this.animatePreview();
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.isPlaying = false;
            document.getElementById('btnPlayPause').innerHTML = '<i class="fas fa-play"></i>';
        } else {
            this.startPreview();
        }
    }
    
    seekTo(percent) {
        const totalTime = this.slides.reduce((sum, slide) => sum + slide.duration, 0);
        const targetTime = (percent / 100) * totalTime;
        
        let accumulatedTime = 0;
        for (let i = 0; i < this.slides.length; i++) {
            if (accumulatedTime + this.slides[i].duration >= targetTime) {
                this.currentSlideIndex = i;
                this.renderTimeline();
                this.render();
                break;
            }
            accumulatedTime += this.slides[i].duration;
        }
        
        document.getElementById('currentTime').textContent = this.formatTime(targetTime);
    }
    
    animatePreview() {
        if (!this.isPlaying) return;
        
        const elapsed = (Date.now() - this.previewStartTime) / 1000;
        const totalTime = this.slides.reduce((sum, slide) => sum + slide.duration, 0);
        
        if (elapsed >= totalTime) {
            this.isPlaying = false;
            document.getElementById('btnPlayPause').innerHTML = '<i class="fas fa-play"></i>';
            this.currentSlideIndex = 0;
            this.renderTimeline();
            this.render();
            return;
        }
        
        // Calculate current slide
        let accumulatedTime = 0;
        for (let i = 0; i < this.slides.length; i++) {
            if (accumulatedTime + this.slides[i].duration > elapsed) {
                if (this.currentSlideIndex !== i) {
                    this.currentSlideIndex = i;
                    this.renderTimeline();
                }
                break;
            }
            accumulatedTime += this.slides[i].duration;
        }
        
        this.render();
        document.getElementById('currentTime').textContent = this.formatTime(elapsed);
        document.getElementById('timelineScrubber').value = (elapsed / totalTime) * 100;
        
        requestAnimationFrame(() => this.animatePreview());
    }
    
    // Export functions
    updateFileSizeEstimate() {
        const quality = this.exportSettings.quality;
        const fps = this.exportSettings.fps;
        const duration = this.slides.reduce((sum, slide) => sum + slide.duration, 0) || this.videoDuration;
        
        // Rough estimate
        const bitrates = { '480': 1, '720': 3, '1080': 6, '4k': 20 };
        const bitrate = bitrates[quality] || 3;
        const sizeMB = (bitrate * duration) / 8;
        
        document.getElementById('fileSizeEstimate').textContent = `~${sizeMB.toFixed(1)} MB`;
    }
    
    // Utility functions
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    // ==================== UNDO/REDO FUNCTIONS ====================
    saveToHistory(action) {
        const state = {
            slides: JSON.parse(JSON.stringify(this.slides)),
            textOverlays: JSON.parse(JSON.stringify(this.textOverlays)),
            stickers: JSON.parse(JSON.stringify(this.stickers)),
            action: action,
            timestamp: Date.now()
        };
        
        // Remove any future history if we're not at the end
        this.history = this.history.slice(0, this.historyIndex + 1);
        
        // Add new state
        this.history.push(state);
        this.historyIndex++;
        
        // Limit history size
        if (this.history.length > this.maxHistory) {
            this.history.shift();
            this.historyIndex--;
        }
        
        this.updateUndoRedoButtons();
    }
    
    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            const state = this.history[this.historyIndex];
            this.slides = JSON.parse(JSON.stringify(state.slides));
            this.textOverlays = JSON.parse(JSON.stringify(state.textOverlays));
            this.stickers = JSON.parse(JSON.stringify(state.stickers));
            this.renderTimeline();
            this.render();
            this.updateUndoRedoButtons();
            console.log('Undo:', state.action);
        }
    }
    
    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            const state = this.history[this.historyIndex];
            this.slides = JSON.parse(JSON.stringify(state.slides));
            this.textOverlays = JSON.parse(JSON.stringify(state.textOverlays));
            this.stickers = JSON.parse(JSON.stringify(state.stickers));
            this.renderTimeline();
            this.render();
            this.updateUndoRedoButtons();
            console.log('Redo:', state.action);
        }
    }
    
    updateUndoRedoButtons() {
        const countEl = document.getElementById('historyCount');
        if (countEl) {
            countEl.textContent = `${this.historyIndex + 1}/${this.history.length}`;
        }
        console.log(`History: ${this.historyIndex + 1}/${this.history.length}`);
    }
    
    // ==================== REAL VIDEO EXPORT WITH MEDIARECORDER ====================
    async exportVideoReal() {
        if (this.slides.length === 0) {
            this.showToast('Vui lòng upload ảnh trước!', 'warning');
            return;
        }
        
        const modal = document.getElementById('exportModal');
        const progressFill = document.getElementById('exportProgressFill');
        const progressText = document.getElementById('exportProgressText');
        
        modal.classList.add('active');
        
        try {
            const quality = this.exportSettings.quality;
            const fps = this.exportSettings.fps;
            const duration = this.slides.reduce((sum, slide) => sum + slide.duration, 0);
            
            // Setup canvas for recording
            const recordCanvas = document.getElementById('recordCanvas');
            const ratios = {
                '480': { width: 854, height: 480 },
                '720': { width: 1280, height: 720 },
                '1080': { width: 1920, height: 1080 },
                '4k': { width: 3840, height: 2160 }
            };
            const size = ratios[quality] || ratios['720'];
            recordCanvas.width = size.width;
            recordCanvas.height = size.height;
            const recordCtx = recordCanvas.getContext('2d');
            
            // Capture stream
            const stream = recordCanvas.captureStream(fps);
            
            // Add audio if music is selected
            if (this.selectedMusic) {
                const audioEl = document.getElementById('audioPreview');
                if (audioEl.src) {
                    const audioStream = audioEl.captureStream();
                    const audioTrack = audioStream.getAudioTracks()[0];
                    if (audioTrack) {
                        stream.addTrack(audioTrack);
                    }
                }
            }
            
            // Setup MediaRecorder
            const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') 
                ? 'video/webm;codecs=vp9' 
                : 'video/webm';
            
            const recorder = new MediaRecorder(stream, {
                mimeType: mimeType,
                videoBitsPerSecond: quality === '4k' ? 50000000 : quality === '1080' ? 20000000 : quality === '720' ? 8000000 : 3000000
            });
            
            const chunks = [];
            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunks.push(e.data);
                }
            };
            
            recorder.onstop = () => {
                const blob = new Blob(chunks, { type: mimeType });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `wedding-slideshow-${Date.now()}.webm`;
                a.click();
                URL.revokeObjectURL(url);
                
                progressText.textContent = 'Hoàn thành! Video đã được tải về.';
                setTimeout(() => {
                    modal.classList.remove('active');
                }, 2000);
            };
            
            recorder.start(1000); // Collect data every second
            
            // Render frames
            const totalFrames = duration * fps;
            let currentFrame = 0;
            const timePerFrame = 1000 / fps;
            
            const renderFrame = () => {
                if (currentFrame >= totalFrames) {
                    recorder.stop();
                    return;
                }
                
                const elapsed = currentFrame / fps;
                const progress = (currentFrame / totalFrames) * 100;
                
                progressFill.style.width = `${progress}%`;
                progressText.textContent = `Đang xuất video... ${Math.round(progress)}% (${this.formatTime(elapsed)}/${this.formatTime(duration)})`;
                
                // Find current slide
                let accumulatedTime = 0;
                for (let i = 0; i < this.slides.length; i++) {
                    if (accumulatedTime + this.slides[i].duration > elapsed) {
                        // Draw this slide
                        const slide = this.slides[i];
                        const img = new Image();
                        img.src = slide.image;
                        
                        if (img.complete) {
                            recordCtx.fillStyle = '#000';
                            recordCtx.fillRect(0, 0, recordCanvas.width, recordCanvas.height);
                            
                            recordCtx.save();
                            recordCtx.filter = this.getFilterString();
                            
                            // Draw image fit
                            const imgRatio = img.width / img.height;
                            const canvasRatio = recordCanvas.width / recordCanvas.height;
                            
                            let drawWidth, drawHeight, offsetX, offsetY;
                            
                            if (imgRatio > canvasRatio) {
                                drawHeight = recordCanvas.height;
                                drawWidth = img.width * (recordCanvas.height / img.height);
                                offsetX = (recordCanvas.width - drawWidth) / 2;
                                offsetY = 0;
                            } else {
                                drawWidth = recordCanvas.width;
                                drawHeight = img.height * (recordCanvas.width / img.width);
                                offsetX = 0;
                                offsetY = (recordCanvas.height - drawHeight) / 2;
                            }
                            
                            recordCtx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                            recordCtx.restore();
                        }
                        break;
                    }
                    accumulatedTime += this.slides[i].duration;
                }
                
                currentFrame++;
                setTimeout(renderFrame, timePerFrame);
            };
            
            renderFrame();
            
        } catch (err) {
            console.error('Export error:', err);
            progressText.textContent = 'Lỗi: ' + err.message;
            setTimeout(() => modal.classList.remove('active'), 3000);
        }
    }
    
    // ==================== PHOTO EDITOR FUNCTIONS ====================
    openPhotoEditor(slideIndex) {
        this.selectedSlideForEdit = slideIndex;
        this.showToast(`Đã chọn slide ${slideIndex + 1} để chỉnh sửa`, 'info');
        // Photo editor UI would open here in full implementation
    }
    
    rotatePhoto(degrees) {
        if (this.selectedSlideForEdit !== null && this.slides[this.selectedSlideForEdit]) {
            // Create a canvas to rotate the image
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            img.src = this.slides[this.selectedSlideForEdit].image;
            
            img.onload = () => {
                canvas.width = img.height;
                canvas.height = img.width;
                
                ctx.translate(canvas.width / 2, canvas.height / 2);
                ctx.rotate(degrees * Math.PI / 180);
                ctx.drawImage(img, -img.width / 2, -img.height / 2);
                
                this.slides[this.selectedSlideForEdit].image = canvas.toDataURL();
                this.saveToHistory('rotate_photo');
                this.render();
            };
        }
    }
    
    flipPhoto(horizontal) {
        if (this.selectedSlideForEdit !== null && this.slides[this.selectedSlideForEdit]) {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            img.src = this.slides[this.selectedSlideForEdit].image;
            
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                
                if (horizontal) {
                    ctx.translate(canvas.width, 0);
                    ctx.scale(-1, 1);
                } else {
                    ctx.translate(0, canvas.height);
                    ctx.scale(1, -1);
                }
                
                ctx.drawImage(img, 0, 0);
                
                this.slides[this.selectedSlideForEdit].image = canvas.toDataURL();
                this.saveToHistory('flip_photo');
                this.render();
            };
        }
    }
    
    // ==================== SPEED CONTROL ====================
    setSlideSpeed(slideIndex, speed) {
        if (this.slides[slideIndex]) {
            const originalDuration = this.slides[slideIndex].duration;
            this.slides[slideIndex].duration = originalDuration / speed;
            this.saveToHistory(`set_speed_${speed}x`);
            this.renderTimeline();
        }
    }
    
    setAllSlidesSpeed(speed) {
        this.slides.forEach((slide, index) => {
            this.setSlideSpeed(index, speed);
        });
    }
    
    // ==================== TEXT ANIMATIONS ====================
    setTextAnimation(animationName) {
        if (this.selectedTextIndex >= 0 && this.textOverlays[this.selectedTextIndex]) {
            this.textOverlays[this.selectedTextIndex].animation = animationName;
            this.saveToHistory('set_text_animation');
            this.render();
        }
    }
}

// Helper function
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
        `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
        '0, 0, 0';
}

// Initialize
let slideshowPro;
document.addEventListener('DOMContentLoaded', () => {
    slideshowPro = new VideoSlideshowPro();
});
