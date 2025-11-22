// Bloom & Bark Interactive Quiz and Site Functionality

// Quiz data and logic
const quizData = {
    questions: [
        {
            question: "What type of pet do you have?",
            options: [
                { text: "Dog", value: "dog" },
                { text: "Cat", value: "cat" },
                { text: "Both", value: "both" },
                { text: "Other", value: "other" }
            ]
        },
        {
            question: "What's your pet's size?",
            options: [
                { text: "Small (under 25 lbs)", value: "small" },
                { text: "Medium (25-60 lbs)", value: "medium" },
                { text: "Large (60-100 lbs)", value: "large" },
                { text: "Extra Large (over 100 lbs)", value: "xlarge" }
            ]
        },
        {
            question: "What are your main goals for your pet?",
            options: [
                { text: "Reduce anxiety and stress", value: "anxiety" },
                { text: "Support joint health and mobility", value: "joints" },
                { text: "Improve overall wellness", value: "wellness" },
                { text: "Help with sleep and relaxation", value: "sleep" }
            ]
        },
        {
            question: "How does your pet typically respond to new supplements?",
            options: [
                { text: "Easily accepts new things", value: "easy" },
                { text: "Needs some coaxing", value: "moderate" },
                { text: "Very picky eater", value: "picky" },
                { text: "Prefers treats over oils", value: "treats" }
            ]
        },
        {
            question: "What's your pet's age range?",
            options: [
                { text: "Puppy/Kitten (under 1 year)", value: "young" },
                { text: "Adult (1-7 years)", value: "adult" },
                { text: "Senior (7+ years)", value: "senior" },
                { text: "Not sure", value: "unknown" }
            ]
        }
    ],
    results: {
        "dog_small_anxiety_easy_adult": {
            product: "CBD Oil for Small Dogs - Calming Formula",
            description: "Perfect for small dogs who need anxiety relief. Easy to administer with our precise dropper.",
            price: "$39.99",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        "dog_medium_joints_moderate_senior": {
            product: "CBD Oil for Medium Dogs - Joint Support",
            description: "Specially formulated for medium-sized senior dogs with joint concerns. Includes turmeric for extra support.",
            price: "$49.99",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        "dog_large_wellness_easy_adult": {
            product: "CBD Oil for Large Dogs - Wellness Formula",
            description: "Full-spectrum CBD oil for large dogs to support overall health and vitality.",
            price: "$59.99",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        "cat_anxiety_treats_adult": {
            product: "Calming CBD Treats for Cats",
            description: "Delicious salmon-flavored treats infused with CBD to help anxious cats feel more relaxed.",
            price: "$24.99",
            image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        "both_wellness_easy_adult": {
            product: "Universal CBD Oil - Multi-Pet Formula",
            description: "A versatile CBD oil suitable for both dogs and cats. Easy to adjust dosage for different sizes.",
            price: "$54.99",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        "default": {
            product: "CBD Oil - General Wellness",
            description: "Our premium full-spectrum CBD oil for overall pet wellness and health support.",
            price: "$49.99",
            image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    }
};

let currentStep = 0;
let answers = {};

// Initialize the site
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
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

    // Add fade-in animation to elements as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Initialize quiz if quiz section exists
    if (document.getElementById('quiz-content')) {
        initializeQuiz();
    }
});

// Quiz functionality
function initializeQuiz() {
    const quizContent = document.getElementById('quiz-content');
    quizContent.innerHTML = generateQuizHTML();
    
    // Add event listeners
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', selectOption);
    });
    
    document.getElementById('next-btn')?.addEventListener('click', nextStep);
    document.getElementById('prev-btn')?.addEventListener('click', prevStep);
    document.getElementById('restart-btn')?.addEventListener('click', restartQuiz);
}

function generateQuizHTML() {
    if (currentStep >= quizData.questions.length) {
        return generateResultsHTML();
    }

    const question = quizData.questions[currentStep];
    const progress = ((currentStep + 1) / quizData.questions.length) * 100;

    return `
        <div class="quiz-step active">
            <div class="quiz-progress">
                <div class="quiz-progress-bar" style="width: ${progress}%"></div>
            </div>
            <h3 class="quiz-question">${question.question}</h3>
            <div class="quiz-options">
                ${question.options.map(option => `
                    <div class="quiz-option" data-value="${option.value}">
                        ${option.text}
                    </div>
                `).join('')}
            </div>
            <div class="quiz-navigation">
                <button id="prev-btn" class="btn btn-outline-secondary" ${currentStep === 0 ? 'disabled' : ''}>
                    <i class="fas fa-arrow-left"></i> Previous
                </button>
                <span class="quiz-step-counter">${currentStep + 1} of ${quizData.questions.length}</span>
                <button id="next-btn" class="btn btn-primary" disabled>
                    Next <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `;
}

function selectOption(event) {
    const option = event.currentTarget;
    const value = option.dataset.value;
    
    // Remove previous selection
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    
    // Select current option
    option.classList.add('selected');
    
    // Store answer
    answers[`question_${currentStep}`] = value;
    
    // Enable next button
    document.getElementById('next-btn').disabled = false;
}

function nextStep() {
    if (currentStep < quizData.questions.length - 1) {
        currentStep++;
        document.getElementById('quiz-content').innerHTML = generateQuizHTML();
        
        // Re-add event listeners
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', selectOption);
        });
        
        document.getElementById('next-btn')?.addEventListener('click', nextStep);
        document.getElementById('prev-btn')?.addEventListener('click', prevStep);
    } else {
        // Show results
        currentStep++;
        document.getElementById('quiz-content').innerHTML = generateResultsHTML();
        document.getElementById('restart-btn')?.addEventListener('click', restartQuiz);
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        document.getElementById('quiz-content').innerHTML = generateQuizHTML();
        
        // Re-add event listeners
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', selectOption);
        });
        
        document.getElementById('next-btn')?.addEventListener('click', nextStep);
        document.getElementById('prev-btn')?.addEventListener('click', prevStep);
        
        // Restore previous selection if exists
        const previousAnswer = answers[`question_${currentStep}`];
        if (previousAnswer) {
            const selectedOption = document.querySelector(`[data-value="${previousAnswer}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
                document.getElementById('next-btn').disabled = false;
            }
        }
    }
}

function generateResultsHTML() {
    const recommendation = getRecommendation();
    
    return `
        <div class="quiz-step active">
            <div class="text-center mb-4">
                <i class="fas fa-check-circle text-success" style="font-size: 4rem;"></i>
                <h3 class="mt-3">Perfect Match Found!</h3>
            </div>
            
            <div class="recommendation-card">
                <div class="row align-items-center">
                    <div class="col-md-4">
                        <img src="${recommendation.image}" alt="${recommendation.product}" class="img-fluid rounded">
                    </div>
                    <div class="col-md-8">
                        <h4 class="text-primary">${recommendation.product}</h4>
                        <p class="lead">${recommendation.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <div class="price-tag">
                                <span class="h3 text-success">${recommendation.price}</span>
                            </div>
                            <button class="btn btn-primary btn-lg">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="text-center mt-4">
                <button id="restart-btn" class="btn btn-outline-primary">
                    <i class="fas fa-redo"></i> Take Quiz Again
                </button>
            </div>
        </div>
    `;
}

function getRecommendation() {
    // Create a key based on answers
    const petType = answers.question_0 || 'dog';
    const size = answers.question_1 || 'medium';
    const goal = answers.question_2 || 'wellness';
    const response = answers.question_3 || 'easy';
    const age = answers.question_4 || 'adult';
    
    // Try to find specific match
    const key = `${petType}_${size}_${goal}_${response}_${age}`;
    
    if (quizData.results[key]) {
        return quizData.results[key];
    }
    
    // Try partial matches
    const partialKeys = [
        `${petType}_${size}_${goal}`,
        `${petType}_${goal}`,
        `${petType}`
    ];
    
    for (const partialKey of partialKeys) {
        if (quizData.results[partialKey]) {
            return quizData.results[partialKey];
        }
    }
    
    // Return default
    return quizData.results.default;
}

function restartQuiz() {
    currentStep = 0;
    answers = {};
    document.getElementById('quiz-content').innerHTML = generateQuizHTML();
    
    // Re-add event listeners
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', selectOption);
    });
    
    document.getElementById('next-btn')?.addEventListener('click', nextStep);
    document.getElementById('prev-btn')?.addEventListener('click', prevStep);
}

// Start quiz function (called from hero CTA)
function startQuiz() {
    const quizSection = document.getElementById('quiz');
    if (quizSection) {
        quizSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Newsletter subscription
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('button');
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        subscribeBtn.addEventListener('click', function() {
            const email = emailInput.value.trim();
            if (email && isValidEmail(email)) {
                // Simulate subscription
                subscribeBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                subscribeBtn.classList.remove('btn-primary');
                subscribeBtn.classList.add('btn-success');
                emailInput.value = '';
                
                setTimeout(() => {
                    subscribeBtn.innerHTML = 'Subscribe';
                    subscribeBtn.classList.remove('btn-success');
                    subscribeBtn.classList.add('btn-primary');
                }, 3000);
            } else {
                // Show error
                emailInput.classList.add('is-invalid');
                setTimeout(() => {
                    emailInput.classList.remove('is-invalid');
                }, 3000);
            }
        });
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add to cart functionality
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn[data-action="add-to-cart"]') || 
        (e.target.closest('.btn') && e.target.closest('.btn').textContent.includes('Add to Cart'))) {
        
        const button = e.target.closest('.btn');
        const originalText = button.innerHTML;
        
        // Show loading state
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
        button.disabled = true;
        
        // Simulate adding to cart
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> Added!';
            button.classList.remove('btn-primary');
            button.classList.add('btn-success');
            
            // Reset after 2 seconds
            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('btn-success');
                button.classList.add('btn-primary');
                button.disabled = false;
            }, 2000);
        }, 1000);
    }
});

// Mobile menu enhancement
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });
    }
});
