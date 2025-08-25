// Data
const topics = [
    {
        id: 'gaming',
        title: 'Gaming',
        icon: 'fas fa-gamepad',
        description: 'Dive into the latest games, reviews, and gaming culture',
        image: 'assets/lspHQneijHMf.webp',
        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
        posts: 1247
    },
    {
        id: 'travel',
        title: 'Travel',
        icon: 'fas fa-plane',
        description: 'Explore destinations, travel tips, and adventure stories',
        image: 'assets/vz0Qvjo0taud.jpg',
        gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
        posts: 892
    },
    {
        id: 'food',
        title: 'Food',
        icon: 'fas fa-utensils',
        description: 'Discover recipes, restaurant reviews, and culinary adventures',
        image: 'assets/aGVJxF7IEXrB.jpg',
        gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
        posts: 1156
    },
    {
        id: 'technology',
        title: 'Technology',
        icon: 'fas fa-microchip',
        description: 'Stay updated with tech trends, gadgets, and innovations',
        image: 'assets/qMsR0sdXr5xB.png',
        gradient: 'linear-gradient(135deg, #10b981, #3b82f6)',
        posts: 2034
    },
    {
        id: 'personal-development',
        title: 'Personal Development',
        icon: 'fas fa-chart-line',
        description: 'Grow yourself with tips, strategies, and motivational content',
        image: 'assets/tVYkjgNjXee2.jpg',
        gradient: 'linear-gradient(135deg, #eab308, #f97316)',
        posts: 743
    },
    {
        id: 'creative-expression',
        title: 'Creative Expression',
        icon: 'fas fa-palette',
        description: 'Showcase art, creativity, and artistic inspiration',
        image: 'assets/OLzg2udN7EOF.jpg',
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        posts: 567
    },
    {
        id: 'education',
        title: 'Education',
        icon: 'fas fa-graduation-cap',
        description: 'Learn new skills, educational resources, and knowledge sharing',
        image: 'assets/xGxdUyi9hb8V.jpg',
        gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        posts: 1389
    },
    {
        id: 'entertainment',
        title: 'Entertainment',
        icon: 'fas fa-film',
        description: 'Movies, music, shows, and all things entertainment',
        image: 'assets/r2Ucvj5F92kz.jpeg',
        gradient: 'linear-gradient(135deg, #ef4444, #ec4899)',
        posts: 1678
    }
];

const featuredPosts = [
    {
        id: 1,
        title: "The Future of Gaming: VR and Beyond",
        excerpt: "Exploring how virtual reality is reshaping the gaming landscape and what's coming next...",
        author: "Alex Chen",
        category: "Gaming",
        image: "assets/7ZTfsG3HZFfp.jpg",
        likes: 234,
        comments: 45,
        views: 1200,
        readTime: "5 min read"
    },
    {
        id: 2,
        title: "Hidden Gems: 10 Underrated Travel Destinations",
        excerpt: "Discover breathtaking places that haven't been overrun by tourists yet...",
        author: "Sarah Johnson",
        category: "Travel",
        image: "assets/ZRckIC2lNEfL.jpeg",
        likes: 189,
        comments: 32,
        views: 890,
        readTime: "8 min read"
    },
    {
        id: 3,
        title: "Healthy Eating Made Simple: 5 Easy Recipes",
        excerpt: "Transform your diet with these delicious and nutritious meal ideas...",
        author: "Mike Rodriguez",
        category: "Food",
        image: "assets/tTY66h4kFA9D.jpg",
        likes: 156,
        comments: 28,
        views: 756,
        readTime: "6 min read"
    },
    {
        id: 4,
        title: "AI Revolution: How Machine Learning is Changing Everything",
        excerpt: "From healthcare to entertainment, AI is transforming industries at an unprecedented pace...",
        author: "Dr. Emily Watson",
        category: "Technology",
        image: "assets/ptdx3eR8rDdq.jpg",
        likes: 312,
        comments: 67,
        views: 1543,
        readTime: "7 min read"
    },
    {
        id: 5,
        title: "Building Confidence: A Personal Journey",
        excerpt: "My experience overcoming self-doubt and building unshakeable confidence...",
        author: "Marcus Thompson",
        category: "Personal Development",
        image: "assets/DX8p8mxxnc5r.webp",
        likes: 198,
        comments: 41,
        views: 923,
        readTime: "4 min read"
    },
    {
        id: 6,
        title: "Digital Art Techniques for Beginners",
        excerpt: "Essential tips and tools to start your digital art journey today...",
        author: "Luna Martinez",
        category: "Creative Expression",
        image: "assets/RwB6MG8oZPh7.jpeg",
        likes: 145,
        comments: 23,
        views: 678,
        readTime: "6 min read"
    }
];

const galleryImages = [
    { title: 'Gaming', image: 'assets/lspHQneijHMf.webp', count: '1247 images' },
    { title: 'Travel', image: 'assets/vz0Qvjo0taud.jpg', count: '892 images' },
    { title: 'Food', image: 'assets/aGVJxF7IEXrB.jpg', count: '1156 images' },
    { title: 'Technology', image: 'assets/qMsR0sdXr5xB.png', count: '2034 images' },
    { title: 'Personal Development', image: 'assets/tVYkjgNjXee2.jpg', count: '743 images' },
    { title: 'Creative Expression', image: 'assets/OLzg2udN7EOF.jpg', count: '567 images' },
    { title: 'Education', image: 'assets/xGxdUyi9hb8V.jpg', count: '1389 images' },
    { title: 'Entertainment', image: 'assets/r2Ucvj5F92kz.jpeg', count: '1678 images' }
];

const forumDiscussions = [
    {
        id: 1,
        title: "The Future of Gaming: VR and Beyond",
        excerpt: "Exploring how virtual reality is reshaping the gaming landscape and what's coming next...",
        author: "Alex Chen",
        category: "Gaming",
        comments: 45,
        views: 1200,
        avatar: "A"
    },
    {
        id: 2,
        title: "Hidden Gems: 10 Underrated Travel Destinations",
        excerpt: "Discover breathtaking places that haven't been overrun by tourists yet...",
        author: "Sarah Johnson",
        category: "Travel",
        comments: 32,
        views: 890,
        avatar: "S"
    },
    {
        id: 3,
        title: "Healthy Eating Made Simple: 5 Easy Recipes",
        excerpt: "Transform your diet with these delicious and nutritious meal ideas...",
        author: "Mike Rodriguez",
        category: "Food",
        comments: 28,
        views: 756,
        avatar: "M"
    }
];

const activeMembers = [
    { name: "Alex Chen", role: "Gaming enthusiast", avatar: "A" },
    { name: "Sarah Johnson", role: "Travel enthusiast", avatar: "S" },
    { name: "Mike Rodriguez", role: "Food enthusiast", avatar: "M" }
];

// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    loadTopics();
    loadFeaturedPosts();
    loadGallery();
    loadForumContent();
    initializeBlogTabs();
    
    // Add smooth scrolling and fade-in animations
    addScrollAnimations();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            if (sectionId) {
                showSection(sectionId);
                updateActiveNavLink(this);
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.classList.add('fade-in');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            targetSection.classList.remove('fade-in');
        }, 600);
    }
}

function updateActiveNavLink(activeLink) {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Load topics grid
function loadTopics() {
    const topicsGrid = document.getElementById('topics-grid');
    if (!topicsGrid) return;
    
    topicsGrid.innerHTML = topics.map(topic => `
        <div class="topic-card" onclick="showSection('blog')">
            <div class="topic-image">
                <img src="${topic.image}" alt="${topic.title}" loading="lazy">
                <div class="topic-overlay" style="background: ${topic.gradient}">
                    <div class="topic-icon">
                        <i class="${topic.icon}"></i>
                    </div>
                    <div class="topic-info">
                        <h3>${topic.title}</h3>
                        <span class="topic-badge">${topic.posts} posts</span>
                    </div>
                </div>
            </div>
            <div class="topic-content">
                <p>${topic.description}</p>
            </div>
        </div>
    `).join('');
}

// Load featured posts
function loadFeaturedPosts() {
    const featuredGrid = document.getElementById('featured-grid');
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = featuredPosts.slice(0, 3).map(post => `
        <div class="featured-card">
            <div class="featured-image">
                <img src="${post.image}" alt="${post.title}" loading="lazy">
                <span class="featured-badge">${post.category}</span>
            </div>
            <div class="featured-content">
                <h3>${post.title}</h3>
                <p class="featured-excerpt">${post.excerpt}</p>
                <div class="featured-meta">
                    <span>by ${post.author}</span>
                    <span>${post.readTime}</span>
                </div>
                <div class="featured-stats">
                    <div class="featured-interactions">
                        <span><i class="fas fa-heart"></i> ${post.likes}</span>
                        <span><i class="fas fa-comment"></i> ${post.comments}</span>
                        <span><i class="fas fa-eye"></i> ${post.views}</span>
                    </div>
                    <button class="btn" style="background: none; padding: 0.25rem;">
                        <i class="fas fa-share"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load gallery
function loadGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = galleryImages.map((item, index) => `
        <div class="gallery-item ${index % 3 === 0 ? 'large' : ''}">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <div class="gallery-info">
                    <h3>${item.title}</h3>
                    <p>${item.count}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Load forum content
function loadForumContent() {
    loadForumDiscussions();
    loadPopularTopics();
    loadActiveMembers();
}

function loadForumDiscussions() {
    const forumDiscussions = document.getElementById('forum-discussions');
    if (!forumDiscussions) return;
    
    forumDiscussions.innerHTML = featuredPosts.slice(0, 3).map(post => `
        <div class="forum-discussion">
            <div class="discussion-header">
                <div class="discussion-avatar">${post.author.charAt(0)}</div>
                <div class="discussion-content">
                    <h3 class="discussion-title">${post.title}</h3>
                    <p class="discussion-excerpt">${post.excerpt}</p>
                    <div class="discussion-meta">
                        <div class="discussion-author">
                            <span>by ${post.author}</span>
                            <span class="discussion-badge">${post.category}</span>
                        </div>
                        <div class="discussion-stats">
                            <span><i class="fas fa-comment"></i> ${post.comments}</span>
                            <span><i class="fas fa-eye"></i> ${post.views}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function loadPopularTopics() {
    const popularTopics = document.getElementById('popular-topics');
    if (!popularTopics) return;
    
    popularTopics.innerHTML = topics.slice(0, 5).map(topic => `
        <div class="popular-topic">
            <div class="topic-info-sidebar">
                <i class="${topic.icon} topic-icon-sidebar"></i>
                <span class="topic-name">${topic.title}</span>
            </div>
            <span class="topic-count">${topic.posts}</span>
        </div>
    `).join('');
}

function loadActiveMembers() {
    const activeMembersEl = document.getElementById('active-members');
    if (!activeMembersEl) return;
    
    activeMembersEl.innerHTML = activeMembers.map(member => `
        <div class="active-member">
            <div class="member-avatar">${member.avatar}</div>
            <div class="member-info">
                <div class="member-name">${member.name}</div>
                <div class="member-role">${member.role}</div>
            </div>
        </div>
    `).join('');
}

// Blog functionality
function initializeBlogTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active tab
            tabBtns.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');
            
            // Filter and load blog posts
            const category = this.getAttribute('data-category');
            loadBlogPosts(category);
        });
    });
    
    // Load initial blog posts
    loadBlogPosts('all');
}

function loadBlogPosts(category = 'all') {
    const blogContent = document.getElementById('blog-content');
    if (!blogContent) return;
    
    let filteredPosts = featuredPosts;
    
    if (category !== 'all') {
        filteredPosts = featuredPosts.filter(post => 
            post.category.toLowerCase().includes(category) ||
            (category === 'tech' && post.category.toLowerCase().includes('technology')) ||
            (category === 'personal' && post.category.toLowerCase().includes('personal')) ||
            (category === 'creative' && post.category.toLowerCase().includes('creative'))
        );
    }
    
    blogContent.innerHTML = filteredPosts.map(post => `
        <article class="blog-post">
            <div class="blog-post-layout">
                <div class="blog-post-image">
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                </div>
                <div class="blog-post-content">
                    <span class="blog-post-badge">${post.category}</span>
                    <h3>${post.title}</h3>
                    <p class="blog-post-excerpt">${post.excerpt}</p>
                    <div class="blog-post-meta">
                        <div>
                            <span>by ${post.author}</span>
                            <span>${post.readTime}</span>
                        </div>
                        <div class="blog-post-interactions">
                            <span><i class="fas fa-heart"></i> ${post.likes}</span>
                            <span><i class="fas fa-comment"></i> ${post.comments}</span>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    `).join('');
}

// Scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.topic-card, .featured-card, .gallery-item, .forum-discussion');
    animateElements.forEach(el => observer.observe(el));
}

// Utility functions
function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states
function showLoading(element) {
    element.classList.add('loading');
}

function hideLoading(element) {
    element.classList.remove('loading');
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});

// Make functions globally available
window.showSection = showSection;
window.loadBlogPosts = loadBlogPosts;

