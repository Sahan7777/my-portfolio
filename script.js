// GitHub Username Configuration
const GITHUB_USERNAME = 'Sahan7777';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Initialize the application
async function initializeApp() {
    setupNavigation();
    setupScrollEffects();
    setupProfileParallax();
    setupScrollReveal();
    await fetchGitHubData();
    setCurrentYear();
}

// ===== NAVIGATION =====
function setupNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Smooth scroll and active link highlighting
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== SCROLL EFFECTS =====
function setupScrollEffects() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== GITHUB API INTEGRATION =====
async function fetchGitHubData() {
    try {
        // Fetch user data
        const userResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);

        if (!userResponse.ok) {
            throw new Error('Failed to fetch GitHub user data');
        }

        const userData = await userResponse.json();
        updateUserProfile(userData);

        // Fetch repositories
        const reposResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);

        if (!reposResponse.ok) {
            throw new Error('Failed to fetch repositories');
        }

        const reposData = await reposResponse.json();
        displayProjects(reposData);
        extractLanguages(reposData);

    } catch (error) {
        console.error('Error fetching GitHub data:', error);
        displayErrorState();
    }
}

// Update user profile information
function updateUserProfile(userData) {
    // Update avatar
    const avatarImg = document.getElementById('githubAvatar');
    if (avatarImg && userData.avatar_url) {
        avatarImg.src = userData.avatar_url;
        avatarImg.alt = `${userData.name || GITHUB_USERNAME} - Profile Picture`;
    }

    // Update username
    const usernameElement = document.getElementById('githubUsername');
    if (usernameElement) {
        usernameElement.textContent = `@${userData.login}`;
    }

    // Update bio
    const bioElement = document.getElementById('githubBio');
    if (bioElement && userData.bio) {
        bioElement.textContent = userData.bio;
    }

    // Update stats
    const repoCount = document.getElementById('repoCount');
    const followerCount = document.getElementById('followerCount');
    const followingCount = document.getElementById('followingCount');

    if (repoCount) {
        animateCounter(repoCount, userData.public_repos);
    }
    if (followerCount) {
        animateCounter(followerCount, userData.followers);
    }
    if (followingCount) {
        animateCounter(followingCount, userData.following);
    }

    // Update contact information
    if (userData.email) {
        const emailLink = document.getElementById('emailLink');
        const emailText = document.getElementById('emailText');
        if (emailLink && emailText) {
            emailLink.href = `mailto:${userData.email}`;
            emailText.textContent = userData.email;
        }
    }

    if (userData.location) {
        const locationText = document.getElementById('locationText');
        if (locationText) {
            locationText.textContent = userData.location;
        }
    }
}

// Animate counter from 0 to target number
function animateCounter(element, target) {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, duration / steps);
}

// Display projects from repositories
function displayProjects(repos) {
    const projectsGrid = document.getElementById('projectsGrid');

    if (!projectsGrid) return;

    // Clear loading spinner
    projectsGrid.innerHTML = '';

    if (repos.length === 0) {
        projectsGrid.innerHTML = '<p class="no-projects">No public repositories found.</p>';
        return;
    }

    // Sort by stars and updated date
    const sortedRepos = repos
        .filter(repo => !repo.fork) // Exclude forked repos
        .sort((a, b) => {
            // First prioritize by stars
            if (b.stargazers_count !== a.stargazers_count) {
                return b.stargazers_count - a.stargazers_count;
            }
            // Then by update date
            return new Date(b.updated_at) - new Date(a.updated_at);
        })
        .slice(0, 6); // Show top 6 projects

    sortedRepos.forEach(repo => {
        const projectCard = createProjectCard(repo);
        projectsGrid.appendChild(projectCard);
    });
}

// Create a project card element
function createProjectCard(repo) {
    const card = document.createElement('div');
    card.className = 'project-card';

    const description = repo.description || 'No description provided';
    const language = repo.language || 'Unknown';
    const stars = repo.stargazers_count || 0;

    card.innerHTML = `
        <div class="project-header">
            <h3 class="project-title">${repo.name}</h3>
        </div>
        <p class="project-description">${description}</p>
        <div class="project-tags">
            <span class="project-tag">${language}</span>
            ${repo.topics.slice(0, 3).map(topic => `<span class="project-tag">${topic}</span>`).join('')}
        </div>
        <div class="project-footer">
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link">
                View Project →
            </a>
            <div class="project-stars">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
                <span>${stars}</span>
            </div>
        </div>
    `;

    return card;
}

// Extract and display programming languages from repositories
function extractLanguages(repos) {
    const languageSkills = document.getElementById('languageSkills');

    if (!languageSkills) return;

    // Count language occurrences
    const languageCount = {};
    repos.forEach(repo => {
        if (repo.language) {
            languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
        }
    });

    // Sort by frequency
    const sortedLanguages = Object.keys(languageCount)
        .sort((a, b) => languageCount[b] - languageCount[a])
        .slice(0, 8); // Show top 8 languages

    if (sortedLanguages.length === 0) {
        languageSkills.innerHTML = '<span class="skill-tag">Programming</span>';
        return;
    }

    // Clear existing content
    languageSkills.innerHTML = '';

    // Create skill tags
    sortedLanguages.forEach(language => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.textContent = language;
        languageSkills.appendChild(tag);
    });
}

// Display error state if API fails
function displayErrorState() {
    const projectsGrid = document.getElementById('projectsGrid');
    const avatarImg = document.getElementById('githubAvatar');

    if (projectsGrid) {
        projectsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; color: var(--color-text-secondary);">
                <p>Unable to load projects. Please check the GitHub username or try again later.</p>
                <p style="margin-top: 1rem;">
                    <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" 
                       style="color: var(--color-primary-light); text-decoration: none;">
                        View GitHub Profile →
                    </a>
                </p>
            </div>
        `;
    }

    // Set a default avatar if image fails to load
    if (avatarImg && !avatarImg.src) {
        avatarImg.src = `https://ui-avatars.com/api/?name=${GITHUB_USERNAME}&size=200&background=6366f1&color=fff&bold=true`;
    }
}

// Set current year in footer
function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Handle image loading errors
document.addEventListener('DOMContentLoaded', () => {
    const avatarImg = document.getElementById('githubAvatar');
    if (avatarImg) {
        avatarImg.addEventListener('error', () => {
            avatarImg.src = `https://ui-avatars.com/api/?name=${GITHUB_USERNAME}&size=200&background=6366f1&color=fff&bold=true`;
        });
    }
});

// ===== PROFILE PARALLAX EFFECT =====
function setupProfileParallax() {
    const profileWrapper = document.querySelector('.profile-wrapper');
    const profileAvatar = document.querySelector('.profile-avatar');

    if (!profileWrapper || !profileAvatar) {
        return; // Exit if profile elements don't exist
    }

    // Track mouse movement for parallax effect
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        // Get viewport dimensions
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        // Calculate offset from center
        const deltaX = (mouseX - centerX) / centerX;
        const deltaY = (mouseY - centerY) / centerY;

        // Apply subtle parallax movement (max 10px)
        const moveX = deltaX * 10;
        const moveY = deltaY * 10;

        // Apply subtle 3D tilt effect
        const rotateY = deltaX * 5; // max 5 degrees
        const rotateX = -deltaY * 5; // max 5 degrees (inverted)

        profileHexagon.style.transform = `
            translate(${moveX}px, ${moveY}px)
            perspective(1000px)
            rotateY(${rotateY}deg)
            rotateX(${rotateX}deg)
        `;
    });

    // Reset on mouse leave
    document.addEventListener('mouseleave', () => {
        profileHexagon.style.transform = 'translate(0, 0) perspective(1000px) rotateY(0deg) rotateX(0deg)';
    });
}

// ===== SCROLL REVEAL ANIMATIONS =====
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all cards
    document.querySelectorAll('.project-card, .stat-card, .skill-category, .contact-link').forEach(el => {
        el.classList.add('reveal-element');
        observer.observe(el);
    });
}

// Add CSS for reveal animation dynamically
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    .reveal-element {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .reveal-element.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(revealStyle);
