// Animated Starfield Background
class StarfieldBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.stars = [];
        this.shootingStars = [];
        this.init();
    }

    init() {
        // Create canvas
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'starfield';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.pointerEvents = 'none';
        document.body.insertBefore(this.canvas, document.body.firstChild);

        this.ctx = this.canvas.getContext('2d');
        this.resize();

        // Create stars
        this.createStars();

        // Start animation
        this.animate();

        // Handle resize
        window.addEventListener('resize', () => this.resize());

        // Occasionally create shooting stars
        setInterval(() => this.createShootingStar(), 3000);
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createStars() {
        const starCount = Math.floor((this.canvas.width * this.canvas.height) / 3000);

        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 1.5,
                opacity: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.01,
                parallax: Math.random() * 0.5 + 0.5
            });
        }
    }

    createShootingStar() {
        if (Math.random() > 0.5) {
            this.shootingStars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height / 2,
                length: Math.random() * 80 + 40,
                speed: Math.random() * 10 + 5,
                opacity: 1,
                angle: Math.PI / 4
            });
        }
    }

    animate() {
        // Clear canvas with gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#0a0a0f');
        gradient.addColorStop(0.5, '#0f1729');
        gradient.addColorStop(1, '#1a1f3a');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw and update stars
        this.stars.forEach(star => {
            // Twinkle effect
            star.opacity += star.twinkleSpeed;
            if (star.opacity > 1 || star.opacity < 0.3) {
                star.twinkleSpeed = -star.twinkleSpeed;
            }

            // Draw star
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            this.ctx.fill();

            // Add glow for larger stars
            if (star.radius > 1) {
                const glowGradient = this.ctx.createRadialGradient(
                    star.x, star.y, 0,
                    star.x, star.y, star.radius * 3
                );
                glowGradient.addColorStop(0, `rgba(147, 197, 253, ${star.opacity * 0.3})`);
                glowGradient.addColorStop(1, 'rgba(147, 197, 253, 0)');
                this.ctx.fillStyle = glowGradient;
                this.ctx.fillRect(
                    star.x - star.radius * 3,
                    star.y - star.radius * 3,
                    star.radius * 6,
                    star.radius * 6
                );
            }
        });

        // Draw and update shooting stars
        this.shootingStars = this.shootingStars.filter(star => {
            star.x += Math.cos(star.angle) * star.speed;
            star.y += Math.sin(star.angle) * star.speed;
            star.opacity -= 0.01;

            if (star.opacity > 0) {
                // Draw shooting star trail
                const gradient = this.ctx.createLinearGradient(
                    star.x, star.y,
                    star.x - Math.cos(star.angle) * star.length,
                    star.y - Math.sin(star.angle) * star.length
                );
                gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
                gradient.addColorStop(0.5, `rgba(147, 197, 253, ${star.opacity * 0.5})`);
                gradient.addColorStop(1, 'rgba(147, 197, 253, 0)');

                this.ctx.strokeStyle = gradient;
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.moveTo(star.x, star.y);
                this.ctx.lineTo(
                    star.x - Math.cos(star.angle) * star.length,
                    star.y - Math.sin(star.angle) * star.length
                );
                this.ctx.stroke();

                return true;
            }
            return false;
        });

        requestAnimationFrame(() => this.animate());
    }

    updateParallax(scrollY) {
        // Update star positions based on scroll for parallax effect
        this.stars.forEach(star => {
            const originalY = star.y - (scrollY * star.parallax * 0.5);
            if (originalY < 0) {
                star.y = this.canvas.height;
            }
        });
    }
}

// Initialize starfield when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const starfield = new StarfieldBackground();

        // Add parallax effect on scroll
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            if (Math.abs(currentScrollY - lastScrollY) > 10) {
                starfield.updateParallax(currentScrollY);
                lastScrollY = currentScrollY;
            }
        });
    });
} else {
    const starfield = new StarfieldBackground();

    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        if (Math.abs(currentScrollY - lastScrollY) > 10) {
            starfield.updateParallax(currentScrollY);
            lastScrollY = currentScrollY;
        }
    });
}
