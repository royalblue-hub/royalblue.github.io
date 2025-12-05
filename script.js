// Brittany Chiang 스타일 포트폴리오 사이트 JavaScript

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 타이핑 애니메이션 초기화
    initTypingEffect();

    // 스크롤 이벤트 리스너 설정
    initScrollEffects();

    // 네비게이션 링크 클릭 이벤트 설정
    initNavigation();

    // 스크롤 애니메이션 초기화
    initScrollAnimations();
});

// 타이핑 효과 구현
function initTypingEffect() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;

    const text = typingElement.textContent;
    typingElement.textContent = '';

    let charIndex = 0;
    const typingSpeed = 100;

    function typeWriter() {
        if (charIndex < text.length) {
            typingElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            // 타이핑 완료 후 커서 깜빡임 유지
            setTimeout(() => {
                const cursor = document.createElement('span');
                cursor.className = 'cursor';
                cursor.textContent = '|';
                typingElement.appendChild(cursor);
                animateCursor(cursor);
            }, 500);
        }
    }

    // 초기 지연 후 타이핑 시작
    setTimeout(typeWriter, 1000);
}

// 커서 애니메이션
function animateCursor(cursor) {
    setInterval(() => {
        cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
    }, 530);
}

// 스크롤 효과 초기화
function initScrollEffects() {
    let ticking = false;

    function updateScrollEffects() {
        updateNavigationHighlight();
        animateOnScroll();

        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });

    // 초기 로드 시 실행
    updateScrollEffects();
}

// 네비게이션 하이라이트 업데이트
function updateNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
}

// 네비게이션 초기화
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 스크롤 애니메이션 초기화
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // 애니메이션할 요소들 선택
    const animateElements = document.querySelectorAll('.section, .project-card, .personality-card, .timeline-item');

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 스크롤 시 요소 나타나는 애니메이션
function animateOnScroll() {
    const elements = document.querySelectorAll('.section, .project-card, .personality-card, .timeline-item');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight * 0.8) {
            element.classList.add('animate-in');
        }
    });
}

// CSS 클래스 추가를 위한 스타일
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .cursor {
        animation: blink 1s infinite;
        color: #64ffda;
    }

    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// 모바일 메뉴 토글 (반응형용)
function toggleMobileMenu() {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('mobile-menu-open');
}

// 윈도우 리사이즈 시 애니메이션 재계산
window.addEventListener('resize', function() {
    setTimeout(() => {
        animateOnScroll();
    }, 100);
});

// 페이지 로드 시 히어로 섹션으로 스크롤 (필요시)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 키보드 네비게이션 지원
document.addEventListener('keydown', function(e) {
    // Home 키로 맨 위로
    if (e.key === 'Home') {
        e.preventDefault();
        scrollToTop();
    }

    // End 키로 맨 아래로
    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// 터치 디바이스 지원
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchStartY - touchEndY;

    // 아래로 스와이프 시 다음 섹션으로
    if (swipeDistance > swipeThreshold) {
        scrollToNextSection();
    }
    // 위로 스와이프 시 이전 섹션으로
    else if (swipeDistance < -swipeThreshold) {
        scrollToPreviousSection();
    }
}

function scrollToNextSection() {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const currentScroll = window.pageYOffset;
    const currentSection = sections.find(section =>
        section.offsetTop <= currentScroll + 100 &&
        section.offsetTop + section.clientHeight > currentScroll + 100
    );

    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex < sections.length - 1) {
        const nextSection = sections[currentIndex + 1];
        nextSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToPreviousSection() {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const currentScroll = window.pageYOffset;
    const currentSection = sections.find(section =>
        section.offsetTop <= currentScroll + 100 &&
        section.offsetTop + section.clientHeight > currentScroll + 100
    );

    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex > 0) {
        const prevSection = sections[currentIndex - 1];
        prevSection.scrollIntoView({ behavior: 'smooth' });
    }
}