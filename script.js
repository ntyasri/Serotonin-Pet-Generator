// Serotonin Pet Generator - Main JavaScript
class SerotoninPetGenerator {
    constructor() {
        this.petCount = 0;
        this.serotoninGenerated = 0;
        this.isLoading = false;
        
        // Pet names arrays
        this.dogNames = [
            'Mochi', 'Bubbles', 'Pudding', 'Cinnamon', 'Honey', 'Biscuit',
            'Marshmallow', 'Peanut', 'Cookie', 'Waffle', 'Pancake', 'Maple',
            'Ginger', 'Pepper', 'Sage', 'Rosie', 'Daisy', 'Luna', 'Stella',
            'Charlie', 'Max', 'Buddy', 'Cooper', 'Tucker', 'Bear', 'Zeus',
            'Oliver', 'Leo', 'Milo', 'Duke', 'Jack', 'Rocky', 'Toby'
        ];
        
        this.catNames = [
            'Whiskers', 'Mittens', 'Shadow', 'Tiger', 'Smokey', 'Felix',
            'Garfield', 'Simba', 'Oscar', 'Charlie', 'Max', 'Jack', 'Jasper',
            'Oliver', 'Leo', 'Milo', 'Loki', 'Ziggy', 'Oreo', 'Patches',
            'Princess', 'Luna', 'Bella', 'Lucy', 'Lily', 'Chloe', 'Sophie',
            'Nala', 'Coco', 'Zoe', 'Angel', 'Ginger', 'Callie'
        ];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadStats();
    }
    
    bindEvents() {
        const serotoninButton = document.getElementById('serotoninButton');
        serotoninButton.addEventListener('click', () => this.generatePet());
        
        // Add keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.code === 'Enter') {
                e.preventDefault();
                if (!this.isLoading) {
                    this.generatePet();
                }
            }
        });
    }
    
    async generatePet() {
        if (this.isLoading) return;
        
        this.isLoading = true;
        this.showLoading();
        
        try {
            // Randomly choose between dog and cat
            const petType = Math.random() > 0.5 ? 'dog' : 'cat';
            const petData = await this.fetchPet(petType);
            
            if (petData) {
                await this.displayPet(petData, petType);
                this.updateStats();
                this.createFloatingHearts();
                this.saveStats();
            }
        } catch (error) {
            console.error('Error generating pet:', error);
            this.showError();
        } finally {
            this.isLoading = false;
            this.hideLoading();
        }
    }
    
    async fetchPet(type) {
        let url, processResponse;
        
        if (type === 'dog') {
            url = 'https://dog.ceo/api/breeds/image/random';
            processResponse = (data) => ({ imageUrl: data.message });
        } else {
            url = 'https://api.thecatapi.com/v1/images/search';
            processResponse = (data) => ({ imageUrl: data[0].url });
        }
        
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return processResponse(data);
        } catch (error) {
            console.error(`Error fetching ${type}:`, error);
            throw error;
        }
    }
    
    async displayPet(petData, type) {
        const welcomeMessage = document.getElementById('welcomeMessage');
        const petCard = document.getElementById('petCard');
        const petImage = document.getElementById('petImage');
        const petName = document.getElementById('petName');
        const petTypeElement = document.getElementById('petType');
        const serotoninFill = document.getElementById('serotoninFill');
        
        // Hide welcome message and show pet card
        welcomeMessage.style.display = 'none';
        petCard.style.display = 'block';
        
        // Generate random name
        const names = type === 'dog' ? this.dogNames : this.catNames;
        const randomName = names[Math.floor(Math.random() * names.length)];
        
        // Set pet info
        petName.textContent = randomName;
        petTypeElement.textContent = type === 'dog' ? '🐶 Doggo' : '🐱 Kitty';
        
        // Reset serotonin meter
        serotoninFill.style.width = '0%';
        
        // Load image with fade effect
        return new Promise((resolve) => {
            petImage.onload = () => {
                petImage.classList.add('loaded');
                // Animate serotonin meter
                setTimeout(() => {
                    serotoninFill.style.width = '100%';
                }, 500);
                resolve();
            };
            
            petImage.onerror = () => {
                console.error('Failed to load pet image');
                resolve();
            };
            
            petImage.src = petData.imageUrl;
        });
    }
    
    showLoading() {
        const loadingSpinner = document.getElementById('loadingSpinner');
        const serotoninButton = document.getElementById('serotoninButton');
        
        loadingSpinner.style.display = 'block';
        serotoninButton.style.opacity = '0.7';
        serotoninButton.style.cursor = 'not-allowed';
        
        // Update button text
        const buttonText = serotoninButton.querySelector('.button-text');
        buttonText.textContent = 'Finding your friend...';
    }
    
    hideLoading() {
        const loadingSpinner = document.getElementById('loadingSpinner');
        const serotoninButton = document.getElementById('serotoninButton');
        const buttonText = serotoninButton.querySelector('.button-text');
        
        loadingSpinner.style.display = 'none';
        serotoninButton.style.opacity = '1';
        serotoninButton.style.cursor = 'pointer';
        buttonText.textContent = 'Give me serotonin';
    }
    
    showError() {
        const petCard = document.getElementById('petCard');
        const welcomeMessage = document.getElementById('welcomeMessage');
        
        // Show error in welcome message
        welcomeMessage.innerHTML = `
            <div class="welcome-icon">😿</div>
            <h2>Oops! Something went wrong</h2>
            <p>Couldn't fetch your furry friend. Please try again!</p>
        `;
        welcomeMessage.style.display = 'block';
        petCard.style.display = 'none';
    }
    
    updateStats() {
        this.petCount++;
        this.serotoninGenerated += Math.floor(Math.random() * 50) + 50; // 50-100 serotonin per pet
        
        const petCountElement = document.getElementById('petCount');
        const serotoninGeneratedElement = document.getElementById('serotoninGenerated');
        const statsElement = document.getElementById('stats');
        
        // Animate numbers
        this.animateNumber(petCountElement, this.petCount);
        this.animateNumber(serotoninGeneratedElement, this.serotoninGenerated);
        
        // Show stats if hidden
        if (statsElement.style.display === 'none') {
            statsElement.style.display = 'flex';
            statsElement.style.animation = 'fadeInUp 0.5s ease-out';
        }
    }
    
    animateNumber(element, targetValue) {
        const startValue = parseInt(element.textContent) || 0;
        const increment = Math.ceil((targetValue - startValue) / 20);
        let currentValue = startValue;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(timer);
            }
            element.textContent = currentValue;
        }, 50);
    }
    
    createFloatingHearts() {
        const floatingHearts = document.getElementById('floatingHearts');
        const heartEmojis = ['💖', '💕', '💗', '💝', '🥰', '😍', '🤗'];
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                
                // Random position
                heart.style.left = Math.random() * window.innerWidth + 'px';
                heart.style.top = window.innerHeight + 'px';
                
                floatingHearts.appendChild(heart);
                
                // Remove after animation
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 3000);
            }, i * 100);
        }
    }
    
    saveStats() {
        try {
            localStorage.setItem('petCount', this.petCount.toString());
            localStorage.setItem('serotoninGenerated', this.serotoninGenerated.toString());
        } catch (error) {
            console.warn('Could not save stats to localStorage:', error);
        }
    }
    
    loadStats() {
        try {
            const savedPetCount = localStorage.getItem('petCount');
            const savedSerotoninGenerated = localStorage.getItem('serotoninGenerated');
            
            if (savedPetCount) {
                this.petCount = parseInt(savedPetCount);
                document.getElementById('petCount').textContent = this.petCount;
            }
            
            if (savedSerotoninGenerated) {
                this.serotoninGenerated = parseInt(savedSerotoninGenerated);
                document.getElementById('serotoninGenerated').textContent = this.serotoninGenerated;
            }
            
            // Show stats if there are any
            if (this.petCount > 0 || this.serotoninGenerated > 0) {
                document.getElementById('stats').style.display = 'flex';
            }
        } catch (error) {
            console.warn('Could not load stats from localStorage:', error);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SerotoninPetGenerator();
});

// Add some fun console messages
console.log('🐶🐱 Welcome to the Serotonin Pet Generator!');
console.log('💖 Spreading joy one pet at a time...');
console.log('✨ Made with love for instant happiness');

// Add service worker for better performance (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed, but that's okay
        });
    });
}