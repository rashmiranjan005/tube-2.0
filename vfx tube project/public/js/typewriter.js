// Typewriter effect
const messages = [
    "Welcome to VFX Tube!",
    "New tutorials are uploaded every day!",
    "Subscribe for exclusive VFX content and tips.",
    "Join our community to share your own VFX creations!"
];

class Typewriter {
    constructor(element) {
        this.element = element;
        this.messageIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.typingDelay = 100;
    }

    type() {
        const currentMessage = messages[this.messageIndex];
        
        if (this.isDeleting) {
            // Deleting text
            this.element.textContent = currentMessage.substring(0, this.charIndex - 1);
            this.charIndex--;
            this.typingDelay = 50;
        } else {
            // Typing text
            this.element.textContent = currentMessage.substring(0, this.charIndex + 1);
            this.charIndex++;
            this.typingDelay = 100;
        }
        
        // If word is complete
        if (!this.isDeleting && this.charIndex === currentMessage.length) {
            // Pause at end of typing
            this.isDeleting = true;
            this.typingDelay = 1500;
        } else if (this.isDeleting && this.charIndex === 0) {
            // Move to next message after deleting
            this.isDeleting = false;
            this.messageIndex++;
            // Cycle back to first message when end is reached
            if (this.messageIndex === messages.length) {
                this.messageIndex = 0;
            }
            this.typingDelay = 500;
        }
        
        setTimeout(() => this.type(), this.typingDelay);
    }

    start() {
        setTimeout(() => this.type(), 1000);
    }
}

// Initialize typewriter when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
        const typewriter = new Typewriter(typewriterElement);
        typewriter.start();
    }
}); 