// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = mobileMenuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Handle navigation clicks
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only prevent default for anchor links
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Chat modal functionality
    const chatModal = document.getElementById('chatModal');
    const openChatBtn = document.getElementById('openChatBtn');
    const openChatFromBookingBtn = document.getElementById('openChatFromBookingBtn');
    const closeChatModal = document.getElementById('closeChatModal');
    const chatModalOverlay = document.querySelector('.chat-modal-overlay');
    let chatInitialized = false;

    // Open chat modal
    function openChatModal() {
        chatModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Initialize chat if not already initialized
        if (!chatInitialized) {
            setTimeout(() => {
                initializeN8nChat();
                chatInitialized = true;
            }, 300);
        } else {
            // If already initialized, ensure it's properly sized
            setTimeout(() => {
                const chatContainer = document.getElementById('chatModalContainer');
                if (chatContainer) {
                    const chatElements = chatContainer.querySelectorAll('*');
                    chatElements.forEach(el => {
                        if (el.style && el.offsetHeight < chatContainer.offsetHeight) {
                            el.style.height = '100%';
                            el.style.minHeight = '100%';
                        }
                    });
                }
            }, 100);
        }
    }

    // Close chat modal
    function closeChatModalFunc() {
        chatModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Event listeners for opening chat
    if (openChatBtn) {
        openChatBtn.addEventListener('click', openChatModal);
    }

    if (openChatFromBookingBtn) {
        openChatFromBookingBtn.addEventListener('click', openChatModal);
    }

    // Event listeners for closing chat
    if (closeChatModal) {
        closeChatModal.addEventListener('click', closeChatModalFunc);
    }

    if (chatModalOverlay) {
        chatModalOverlay.addEventListener('click', closeChatModalFunc);
    }

    // Header background change on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'linear-gradient(135deg, #2c5aa0 0%, #1e3a8a 100%)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    const sections = document.querySelectorAll('.about, .services, .contact');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

});

// Function to initialize n8n chat
async function initializeN8nChat() {
    try {
        // Clear any existing chat
        const chatContainer = document.getElementById('chatModalContainer');
        if (chatContainer) {
            chatContainer.innerHTML = '';
            // Ensure container has proper dimensions
            chatContainer.style.width = '100%';
            chatContainer.style.height = '100%';
            chatContainer.style.minHeight = '100%';
        }

        // Dynamically import the n8n chat module
        const { createChat } = await import('https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js');
        
        // Create the chat widget in the modal
        createChat({
            webhookUrl: 'https://haniahmad.app.n8n.cloud/webhook/37519ab1-97a9-4fa2-b5e5-c42b95e8b74e/chat',
            initialMessages: [
                'Hi, I\'m Muhammad! Welcome to Dr. Rebaz Dental Clinic. How can I help you today?'
            ],
            // Optional: Customize the chat appearance
            theme: {
                primaryColor: '#2c5aa0',
                textColor: '#333333',
                backgroundColor: '#ffffff'
            },
            // Position the chat in the modal container
            target: '#chatModalContainer',
            // Force full size
            containerStyle: {
                width: '100%',
                height: '100%',
                minHeight: '100%'
            }
        });
        
        
        console.log('N8n chat initialized successfully');
    } catch (error) {
        console.error('Error initializing n8n chat:', error);
        // Fallback message
        const chatContainer = document.getElementById('chatModalContainer');
        if (chatContainer) {
            chatContainer.innerHTML = '<div style="padding: 2rem; text-align: center; color: #666;">Chat service is temporarily unavailable. Please call us directly or use the online booking form.</div>';
        }
    }
}
