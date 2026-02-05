// Mastery Slide Creator - JavaScript

class SlideDeck {
    constructor() {
        this.slides = [
            {
                id: 0,
                title: "Welcome to Mastery Session",
                content: "Click to edit this text. Share insights, ask questions, transform lives.",
                type: "title"
            }
        ];
        this.currentSlideIndex = 0;
        this.presentationMode = false;
        
        this.initializeElements();
        this.bindEvents();
        this.loadFromStorage();
        this.renderSlidesList();
        this.showSlide(0);
    }
    
    initializeElements() {
        // Main elements
        this.slidePrompt = document.getElementById('slidePrompt');
        this.generateBtn = document.getElementById('generateBtn');
        this.slidesList = document.getElementById('slidesList');
        this.currentSlide = document.getElementById('currentSlide');
        this.addSlideBtn = document.getElementById('addSlideBtn');
        
        // Header buttons
        this.previewBtn = document.getElementById('previewBtn');
        this.presentBtn = document.getElementById('presentBtn');
        
        // Editor controls
        this.addTextBtn = document.getElementById('addTextBtn');
        this.addImageBtn = document.getElementById('addImageBtn');
        this.styleBtn = document.getElementById('styleBtn');
        this.layoutBtn = document.getElementById('layoutBtn');
        
        // Presentation modal
        this.presentationModal = document.getElementById('presentationModal');
        this.presentationSlide = document.getElementById('presentationSlide');
        this.prevSlideBtn = document.getElementById('prevSlide');
        this.nextSlideBtn = document.getElementById('nextSlide');
        this.exitPresentationBtn = document.getElementById('exitPresentation');
        this.slideCounter = document.getElementById('slideCounter');
        
        // Loading overlay
        this.loadingOverlay = document.getElementById('loadingOverlay');
    }
    
    bindEvents() {
        // Generate slides
        this.generateBtn.addEventListener('click', () => this.generateSlides());
        
        // Slide navigation
        this.addSlideBtn.addEventListener('click', () => this.addSlide());
        
        // Header actions
        this.previewBtn.addEventListener('click', () => this.previewDeck());
        this.presentBtn.addEventListener('click', () => this.startPresentation());
        
        // Editor controls
        this.addTextBtn.addEventListener('click', () => this.addTextElement());
        this.addImageBtn.addEventListener('click', () => this.addImageElement());
        this.styleBtn.addEventListener('click', () => this.openStylePanel());
        this.layoutBtn.addEventListener('click', () => this.changeLayout());
        
        // Presentation controls
        this.prevSlideBtn.addEventListener('click', () => this.previousSlide());
        this.nextSlideBtn.addEventListener('click', () => this.nextSlide());
        this.exitPresentationBtn.addEventListener('click', () => this.exitPresentation());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Content editing
        this.currentSlide.addEventListener('input', () => this.saveCurrentSlide());
        
        // Auto-save every 30 seconds
        setInterval(() => this.saveToStorage(), 30000);
    }
    
    async generateSlides() {
        const prompt = this.slidePrompt.value.trim();
        if (!prompt) {
            alert('Please describe what you want to create slides about!');
            return;
        }
        
        this.showLoading();
        
        try {
            // Create slides based on the prompt
            const generatedSlides = await this.createSlidesFromPrompt(prompt);
            this.slides = generatedSlides;
            this.currentSlideIndex = 0;
            this.renderSlidesList();
            this.showSlide(0);
            this.slidePrompt.value = '';
        } catch (error) {
            console.error('Error generating slides:', error);
            alert('Sorry, there was an error generating your slides. Please try again!');
        } finally {
            this.hideLoading();
        }
    }
    
    async createSlidesFromPrompt(prompt) {
        // This would integrate with Eliza's AI capabilities
        // For now, creating a structured slide deck based on common patterns
        
        const slides = [];
        
        // Title slide
        slides.push({
            id: Date.now(),
            title: this.extractMainTopic(prompt),
            content: "Mastery Session",
            type: "title"
        });
        
        // Introduction
        slides.push({
            id: Date.now() + 1,
            title: "What We'll Explore Today",
            content: this.generateIntroContent(prompt),
            type: "content"
        });
        
        // Main points (3-5 slides)
        const mainPoints = this.generateMainPoints(prompt);
        mainPoints.forEach((point, index) => {
            slides.push({
                id: Date.now() + 2 + index,
                title: point.title,
                content: point.content,
                type: "content"
            });
        });
        
        // Action/Reflection slide
        slides.push({
            id: Date.now() + 10,
            title: "Your Next Step",
            content: "What's one insight you'll apply this week?",
            type: "action"
        });
        
        return slides;
    }
    
    extractMainTopic(prompt) {
        // Simple extraction - in real version this would be more sophisticated
        const words = prompt.toLowerCase().split(' ');
        const keyWords = words.filter(word => 
            !['about', 'on', 'the', 'and', 'or', 'but', 'create', 'slides', 'session'].includes(word)
        );
        
        return keyWords.slice(0, 3).map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }
    
    generateIntroContent(prompt) {
        const topics = {
            'limiting beliefs': 'Discover what holds you back and how to break free',
            'relationships': 'Build deeper connections and healthier boundaries',
            'confidence': 'Unlock your inner strength and authentic self-expression',
            'goals': 'Turn your vision into actionable, achievable reality',
            'mindset': 'Rewire your thinking patterns for success and fulfillment',
            'leadership': 'Inspire others while leading with authenticity and vision'
        };
        
        const lowerPrompt = prompt.toLowerCase();
        for (const [key, value] of Object.entries(topics)) {
            if (lowerPrompt.includes(key)) {
                return value;
            }
        }
        
        return 'A journey of growth, insight, and transformation';
    }
    
    generateMainPoints(prompt) {
        // This would be more sophisticated in the real version
        const commonPatterns = {
            'limiting beliefs': [
                { title: 'Identifying Your Patterns', content: 'The hidden beliefs that shape your reality' },
                { title: 'The Origin Story', content: 'Where these beliefs came from and why they served you once' },
                { title: 'Rewriting Your Script', content: 'Tools for creating empowering new beliefs' }
            ],
            'relationships': [
                { title: 'Connection vs Attachment', content: 'Understanding healthy relationship dynamics' },
                { title: 'Setting Boundaries', content: 'Protecting your energy while staying open' },
                { title: 'Authentic Communication', content: 'Speaking your truth with love and clarity' }
            ],
            'confidence': [
                { title: 'Inner vs Outer Confidence', content: 'Building unshakeable self-worth from within' },
                { title: 'Embracing Imperfection', content: 'Why vulnerability is your greatest strength' },
                { title: 'Taking Aligned Action', content: 'Moving forward even when fear is present' }
            ]
        };
        
        const lowerPrompt = prompt.toLowerCase();
        for (const [key, points] of Object.entries(commonPatterns)) {
            if (lowerPrompt.includes(key)) {
                return points;
            }
        }
        
        // Default structure
        return [
            { title: 'Understanding the Challenge', content: 'What stands in your way?' },
            { title: 'Shifting Your Perspective', content: 'A new way to see the situation' },
            { title: 'Practical Tools', content: 'Techniques you can use right now' }
        ];
    }
    
    addSlide() {
        const newSlide = {
            id: Date.now(),
            title: "New Slide",
            content: "Click to edit this content",
            type: "content"
        };
        
        this.slides.push(newSlide);
        this.renderSlidesList();
        this.showSlide(this.slides.length - 1);
        this.saveToStorage();
    }
    
    showSlide(index) {
        if (index < 0 || index >= this.slides.length) return;
        
        this.currentSlideIndex = index;
        const slide = this.slides[index];
        
        // Update slide content
        const slideContent = this.currentSlide.querySelector('.slide-content');
        const title = slideContent.querySelector('.slide-title');
        const text = slideContent.querySelector('.slide-text');
        
        title.textContent = slide.title;
        text.textContent = slide.content;
        
        // Update active slide in list
        document.querySelectorAll('.slide-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
        
        // Apply slide-specific styling
        this.applySlideStyle(slide.type);
    }
    
    applySlideStyle(type) {
        const slideCanvas = this.currentSlide;
        const slideContent = slideCanvas.querySelector('.slide-content');
        
        // Reset classes
        slideCanvas.className = 'slide-canvas';
        slideContent.className = 'slide-content';
        
        // Apply type-specific styles
        switch(type) {
            case 'title':
                slideCanvas.classList.add('slide-title-type');
                slideContent.style.background = 'linear-gradient(135deg, #7a12d4, #9333ea)';
                slideContent.style.color = 'white';
                break;
            case 'action':
                slideCanvas.classList.add('slide-action-type');
                slideContent.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                slideContent.style.color = 'white';
                break;
            default:
                slideContent.style.background = 'white';
                slideContent.style.color = '#0f131a';
        }
    }
    
    renderSlidesList() {
        this.slidesList.innerHTML = '';
        
        this.slides.forEach((slide, index) => {
            const slideItem = document.createElement('div');
            slideItem.className = 'slide-item';
            slideItem.dataset.slide = index;
            
            slideItem.innerHTML = `
                <div class="slide-preview">
                    <h4>${slide.title}</h4>
                    <p>${slide.content.substring(0, 50)}${slide.content.length > 50 ? '...' : ''}</p>
                </div>
            `;
            
            slideItem.addEventListener('click', () => this.showSlide(index));
            this.slidesList.appendChild(slideItem);
        });
    }
    
    saveCurrentSlide() {
        if (this.currentSlideIndex < 0 || this.currentSlideIndex >= this.slides.length) return;
        
        const slideContent = this.currentSlide.querySelector('.slide-content');
        const title = slideContent.querySelector('.slide-title');
        const text = slideContent.querySelector('.slide-text');
        
        this.slides[this.currentSlideIndex].title = title.textContent;
        this.slides[this.currentSlideIndex].content = text.textContent;
        
        this.renderSlidesList();
        this.saveToStorage();
    }
    
    startPresentation() {
        this.presentationMode = true;
        this.presentationModal.classList.add('active');
        this.showPresentationSlide(this.currentSlideIndex);
        document.body.style.overflow = 'hidden';
    }
    
    showPresentationSlide(index) {
        if (index < 0 || index >= this.slides.length) return;
        
        this.currentSlideIndex = index;
        const slide = this.slides[index];
        
        const slideContent = this.presentationSlide.querySelector('.slide-content');
        slideContent.innerHTML = `
            <h1>${slide.title}</h1>
            <p>${slide.content}</p>
        `;
        
        // Apply styling
        this.applyPresentationStyle(slide.type, slideContent);
        
        // Update counter
        this.slideCounter.textContent = `${index + 1} / ${this.slides.length}`;
        
        // Update button states
        this.prevSlideBtn.disabled = index === 0;
        this.nextSlideBtn.disabled = index === this.slides.length - 1;
    }
    
    applyPresentationStyle(type, slideContent) {
        switch(type) {
            case 'title':
                slideContent.style.background = 'linear-gradient(135deg, #7a12d4, #9333ea)';
                slideContent.style.color = 'white';
                break;
            case 'action':
                slideContent.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                slideContent.style.color = 'white';
                break;
            default:
                slideContent.style.background = 'white';
                slideContent.style.color = '#0f131a';
        }
    }
    
    nextSlide() {
        if (this.currentSlideIndex < this.slides.length - 1) {
            this.showPresentationSlide(this.currentSlideIndex + 1);
        }
    }
    
    previousSlide() {
        if (this.currentSlideIndex > 0) {
            this.showPresentationSlide(this.currentSlideIndex - 1);
        }
    }
    
    exitPresentation() {
        this.presentationMode = false;
        this.presentationModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    handleKeyboard(e) {
        if (this.presentationMode) {
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'Escape':
                    this.exitPresentation();
                    break;
            }
        }
    }
    
    previewDeck() {
        // For now, just start presentation from beginning
        this.currentSlideIndex = 0;
        this.startPresentation();
    }
    
    addTextElement() {
        // Simple implementation - in full version this would be more sophisticated
        const slideContent = this.currentSlide.querySelector('.slide-content');
        const newText = document.createElement('p');
        newText.contentEditable = true;
        newText.className = 'slide-text';
        newText.textContent = 'New text element';
        slideContent.appendChild(newText);
    }
    
    addImageElement() {
        alert('Image uploads coming soon! For now, you can edit text content.');
    }
    
    openStylePanel() {
        alert('Advanced styling coming soon! The current slide uses Mindvalley brand colors.');
    }
    
    changeLayout() {
        const slide = this.slides[this.currentSlideIndex];
        const layouts = ['title', 'content', 'action'];
        const currentIndex = layouts.indexOf(slide.type);
        const nextIndex = (currentIndex + 1) % layouts.length;
        
        slide.type = layouts[nextIndex];
        this.applySlideStyle(slide.type);
        this.saveToStorage();
    }
    
    showLoading() {
        this.loadingOverlay.classList.remove('hidden');
    }
    
    hideLoading() {
        this.loadingOverlay.classList.add('hidden');
    }
    
    saveToStorage() {
        try {
            localStorage.setItem('mastery-slides', JSON.stringify({
                slides: this.slides,
                currentSlideIndex: this.currentSlideIndex
            }));
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }
    }
    
    loadFromStorage() {
        try {
            const saved = localStorage.getItem('mastery-slides');
            if (saved) {
                const data = JSON.parse(saved);
                if (data.slides && Array.isArray(data.slides)) {
                    this.slides = data.slides;
                    this.currentSlideIndex = data.currentSlideIndex || 0;
                }
            }
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SlideDeck();
});

// Add some CSS for the additional slide types
const additionalStyles = `
    .slide-title-type .slide-content {
        background: linear-gradient(135deg, #7a12d4, #9333ea) !important;
        color: white !important;
    }
    
    .slide-action-type .slide-content {
        background: linear-gradient(135deg, #10b981, #059669) !important;
        color: white !important;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);