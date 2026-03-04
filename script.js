document.addEventListener('DOMContentLoaded', () => {

    // Request Notification Permission
    if ("Notification" in window && Notification.permission !== "granted") {
        Notification.requestPermission();
    }

    // --- 1. Ripple Effect Logic for Buttons ---
    const rippleButtons = document.querySelectorAll('.ripple-btn');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;

            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple-element');
            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // --- 2. Theme Toggle Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');

    function updateChartTheme() {
        if (window.weeklyChartInstance && window.subjectChartInstance) {
            Chart.defaults.color = htmlElement.getAttribute('data-theme') === 'dark' ? '#94a3b8' : '#64748b';
            window.weeklyChartInstance.update();
            window.subjectChartInstance.update();
        }
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'light');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
        updateChartTheme();
    });

    // --- 3. Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // --- 3.5 Localization (i18n) Logic ---
    const translations = {
        en: {
            nav_home: "Home",
            nav_dashboard: "Dashboard",
            nav_planner: "Study Planner",
            nav_analytics: "Analytics",
            nav_timer: "Timer",
            nav_login: "Login / Signup",
            hero_badge: "Premium Productivity System",
            hero_title: "Smartize Your Study — Save Time, Learn Better",
            hero_subtitle: "Experience the next generation 2026 study system designed to maximize your focus, track your progress, and optimize your learning habits.",
            hero_btn_start: "Get Started",
            hero_btn_explore: "Explore Features",
            planner_title: "Study Goal Manager",
            planner_subject: "Subject",
            subj_math: "Mathematics",
            subj_science: "Science (Physics/Chem/Bio)",
            subj_computer: "Computer Science",
            subj_literature: "Literature / Languages",
            subj_other: "Other",
            planner_subject_ph: "Enter new subject name...",
            planner_book: "Book / Topic Name",
            planner_book_ph: "e.g. Algebra Chapter 2",
            planner_time: "Deadline / Time",
            planner_desc: "Description",
            planner_desc_ph: "e.g. Complete summary"
        },
        ur: {
            nav_home: "ہوم",
            nav_dashboard: "ڈیش بورڈ",
            nav_planner: "اسٹڈی پلانر",
            nav_analytics: "تجزیات",
            nav_timer: "ٹائمر",
            nav_login: "لاگ ان / سائن اپ",
            hero_badge: "پریمیم پروڈکٹیویٹی سسٹم",
            hero_title: "اپنی پڑھائی کو سمارٹ بنائیں — وقت بچائیں، بہتر سیکھیں",
            hero_subtitle: "اپنی توجہ مرکوز کرنے، ترقی کو ٹریک کرنے اور سیکھنے کی عادات کو بہتر بنانے کے لیے اگلی نسل کا 2026 اسٹڈی سسٹم آزمائیں۔",
            hero_btn_start: "شروع کریں",
            hero_btn_explore: "مزید جانیے",
            planner_title: "اسٹڈی گول مینیجر",
            planner_subject: "مضمون",
            subj_math: "ریاضی (Mathematics)",
            subj_science: "سائنس (Science)",
            subj_computer: "کمپیوٹر سائنس",
            subj_literature: "ادب / زبانیں",
            subj_other: "دیگر",
            planner_subject_ph: "نئے مضمون کا نام لکھیں...",
            planner_book: "کتاب / ٹاپک کا نام",
            planner_book_ph: "مثلاً الجبرا باب نمبر 2",
            planner_time: "آخری وقت / ٹائم",
            planner_desc: "تفصیل",
            planner_desc_ph: "مثلاً خلاصہ مکمل کریں"
        }
    };

    let currentLang = localStorage.getItem('smartStudyLang') || 'ur';
    const langToggleBtn = document.getElementById('lang-toggle');

    function applyTranslations(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });
        // Apply styling directions
        if (lang === 'ur') {
            document.documentElement.lang = 'ur';
            document.body.classList.add('urdu-active'); // Add a class for global CSS RTL adjustments if needed
            document.documentElement.style.direction = 'rtl';
            if (langToggleBtn) langToggleBtn.innerText = 'English';
        } else {
            document.documentElement.lang = 'en';
            document.body.classList.remove('urdu-active');
            document.documentElement.style.direction = 'ltr';
            if (langToggleBtn) langToggleBtn.innerText = 'اردو';
        }
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ur' ? 'en' : 'ur';
            localStorage.setItem('smartStudyLang', currentLang);
            applyTranslations(currentLang);
        });
    }

    // Apply on load
    applyTranslations(currentLang);

    // --- 4. Study Goal Manager ---
    const goalForm = document.getElementById('goal-form');
    const goalList = document.getElementById('goal-list');
    const aiGenerateBtn = document.getElementById('ai-generate-goal');
    const goalDescInput = document.getElementById('goal-desc');

    // Custom Subject Logic
    const goalSubjectSelect = document.getElementById('goal-subject');
    const btnAddCustomSubj = document.getElementById('btn-add-custom-subject');
    const btnDeleteCustomSubj = document.getElementById('btn-delete-custom-subject');
    const customSubjBox = document.getElementById('custom-subject-box');
    const customSubjInput = document.getElementById('custom-subject-input');
    const btnSaveCustomSubj = document.getElementById('btn-save-custom-subject');
    const btnCancelCustomSubj = document.getElementById('btn-cancel-custom-subject');

    let customSubjects = JSON.parse(localStorage.getItem('smartStudySubjects')) || [];

    function populateCustomSubjects() {
        // Remove existing custom options before re-adding
        Array.from(goalSubjectSelect.options).forEach(opt => {
            if (opt.classList.contains('custom-option')) opt.remove();
        });

        customSubjects.forEach(subj => {
            const option = document.createElement('option');
            option.value = subj;
            option.text = subj;
            option.className = 'custom-option';
            goalSubjectSelect.appendChild(option);
        });
        handleCustomSubjectSelection();
    }

    function handleCustomSubjectSelection() {
        if (!btnDeleteCustomSubj) return;
        const selectedOption = goalSubjectSelect.options[goalSubjectSelect.selectedIndex];
        if (selectedOption && selectedOption.classList.contains('custom-option')) {
            btnDeleteCustomSubj.classList.remove('hide');
        } else {
            btnDeleteCustomSubj.classList.add('hide');
        }
    }

    goalSubjectSelect.addEventListener('change', handleCustomSubjectSelection);

    populateCustomSubjects(); // Initial load

    if (btnDeleteCustomSubj) {
        btnDeleteCustomSubj.addEventListener('click', () => {
            const subjToDelete = goalSubjectSelect.value;
            if (confirm(currentLang === 'ur' ? `کیا آپ واقعی '${subjToDelete}' کو حذف کرنا چاہتے ہیں؟` : `Are you sure you want to delete '${subjToDelete}'?`)) {
                customSubjects = customSubjects.filter(s => s !== subjToDelete);
                localStorage.setItem('smartStudySubjects', JSON.stringify(customSubjects));
                goalSubjectSelect.selectedIndex = 0; // reset to first default option
                populateCustomSubjects();
            }
        });
    }

    if (btnAddCustomSubj) {
        btnAddCustomSubj.addEventListener('click', () => {
            customSubjBox.classList.remove('hide');
            customSubjInput.focus();
        });
    }

    if (btnCancelCustomSubj) {
        btnCancelCustomSubj.addEventListener('click', () => {
            customSubjBox.classList.add('hide');
            customSubjInput.value = '';
        });
    }

    if (btnSaveCustomSubj) {
        btnSaveCustomSubj.addEventListener('click', () => {
            const newSubj = customSubjInput.value.trim();
            // Validation: Prevent empty or very short gibberish
            if (newSubj.length < 2) {
                alert(currentLang === 'ur' ? "مضمون کا نام کم از کم 2 حروف پر مشتمل ہونا چاہیے۔" : "Subject name must be at least 2 characters.");
                return;
            }
            if (!customSubjects.includes(newSubj)) {
                customSubjects.push(newSubj);
                localStorage.setItem('smartStudySubjects', JSON.stringify(customSubjects));
                populateCustomSubjects();
            }
            goalSubjectSelect.value = newSubj;
            customSubjBox.classList.add('hide');
            customSubjInput.value = '';
        });
    }

    if (aiGenerateBtn) {
        aiGenerateBtn.addEventListener('click', () => {
            const subject = document.getElementById('goal-subject').value;
            // Simulate AI generation process
            aiGenerateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
            setTimeout(() => {
                const suggestions = {
                    'Math': 'Complete 10 advanced algebraic equations',
                    'Science': 'Review quantum physics principles chapter 2',
                    'Computer': 'Build a responsive component using CSS Grid',
                    'Literature': 'Read and analyze 3 poems of modern literature',
                    'Other': 'Organize study notes and prepare schedule'
                };
                goalDescInput.value = suggestions[subject] || 'Revise key concepts thoroughly';
                aiGenerateBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles text-purple"></i>';
                goalDescInput.focus();
            }, 800);
        });
    }

    // Load goals from local storage or use defaults
    let myGoals = JSON.parse(localStorage.getItem('smartStudyGoals')) || [
        { id: 1, subject: 'Science', topic: 'Physics Ch 5', desc: 'Read Chapter', time: '14:00', done: false },
        { id: 2, subject: 'Math', topic: 'Calculus', desc: 'Solve Exercises', time: '16:00', done: false }
    ];

    function saveGoals() {
        localStorage.setItem('smartStudyGoals', JSON.stringify(myGoals));
    }

    function renderAllGoals() {
        goalList.innerHTML = '';
        if (myGoals.length === 0) {
            const li = document.createElement('li');
            li.style.textAlign = 'center';
            li.style.color = 'var(--text-muted)';
            li.style.padding = '1.5rem 1rem';
            li.style.background = 'transparent';
            li.style.border = '1px dashed var(--border-color)';
            li.style.borderRadius = '12px';
            li.innerHTML = currentLang === 'ur' ? 'آج کے لیے کوئی ہدف نہیں ہے! خالي جگہ کو پُر کرنے کے لیے اوپر دیے گئے فارم سے نیا ہدف شامل کریں۔' : 'No goals for today! Add a new goal from the form above to start your productivity journey.';
            goalList.appendChild(li);
        } else {
            myGoals.forEach(renderGoal);
        }
    }

    function renderGoal(goal) {
        const li = document.createElement('li');
        li.className = 'goal-item';
        if (goal.done) li.classList.add('done');

        li.innerHTML = `
            <div class="goal-info">
                <div style="display: flex; gap: 0.5rem; align-items: baseline;">
                    <span class="goal-subject">${goal.subject}</span>
                    <span style="font-size: 0.8rem; background: rgba(128,128,128,0.2); padding: 2px 6px; border-radius: 4px;">${goal.topic || 'N/A'}</span>
                </div>
                <span class="goal-desc">${goal.desc}</span>
            </div>
            <div class="d-flex-col" style="align-items: flex-end; gap: 0.3rem;">
                <span class="goal-time-badge"><i class="fa-regular fa-clock"></i> ${goal.time}</span>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="icon-btn text-danger btn-delete mt-1" style="font-size: 1rem;" aria-label="Delete Goal">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                    <button class="icon-btn text-green btn-complete mt-1" style="font-size: 1.2rem;" aria-label="Mark done">
                        <i class="fa-${goal.done ? 'solid' : 'regular'} fa-circle-check"></i>
                    </button>
                </div>
            </div>
        `;

        // Mark as complete logic
        const completeBtn = li.querySelector('.btn-complete');
        completeBtn.addEventListener('click', function () {
            goal.done = !goal.done;
            saveGoals();
            renderAllGoals(); // Re-render to update UI

            if (goal.done) {
                // Hide suggestion if they completed a task!
                if (document.getElementById('smart-suggestion')) {
                    document.getElementById('smart-suggestion').classList.add('hide');
                }
                if (window.addXP) window.addXP(50); // Add 50 XP
            }
        });

        // Delete logic
        const deleteBtn = li.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', function () {
            if (confirm(currentLang === 'ur' ? "کیا آپ واقعی اسے حذف کرنا چاہتے ہیں؟" : "Are you sure you want to delete this goal?")) {
                myGoals = myGoals.filter(g => g.id !== goal.id);
                saveGoals();
                renderAllGoals();
            }
        });

        goalList.appendChild(li);
    }

    renderAllGoals();

    goalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const subject = document.getElementById('goal-subject').value;
        const topic = document.getElementById('goal-topic').value;
        const time = document.getElementById('goal-time').value;
        const desc = document.getElementById('goal-desc').value;

        const newGoal = {
            id: Date.now(),
            subject,
            topic,
            time,
            desc,
            done: false
        };

        myGoals.push(newGoal);
        saveGoals();
        renderAllGoals();

        goalForm.reset();
        // Keep subject selected if it was custom
        goalSubjectSelect.value = subject;
    });

    // --- 5. Pomodoro Timer Logic ---
    let timerInterval;
    let timeLeft = 25 * 60; // 25 mins in seconds
    let totalTime = 25 * 60;
    let isRunning = false;
    let currentMode = 'pomodoro'; // or 'break' or 'custom'

    const timeDisplay = document.getElementById('time-display');
    const progressCircle = document.getElementById('timer-progress');
    const circleCircumference = 615; // 2 * pi * 98

    const startBtn = document.getElementById('timer-start');
    const pauseBtn = document.getElementById('timer-pause');
    const resetBtn = document.getElementById('timer-reset');

    const customInputsWrapper = document.getElementById('custom-time-inputs');
    const customMinsInput = document.getElementById('custom-minutes');
    const applyCustomBtn = document.getElementById('apply-custom-time');
    const autoRestCheckbox = document.getElementById('auto-rest-checkbox');

    document.getElementById('mode-pomodoro').addEventListener('click', (e) => {
        if (customInputsWrapper) customInputsWrapper.classList.add('hide');
        setTimerMode('pomodoro', 25, e.target);
    });
    document.getElementById('mode-break').addEventListener('click', (e) => {
        if (customInputsWrapper) customInputsWrapper.classList.add('hide');
        setTimerMode('break', 5, e.target);
    });
    if (document.getElementById('mode-custom')) {
        document.getElementById('mode-custom').addEventListener('click', (e) => {
            if (customInputsWrapper) customInputsWrapper.classList.remove('hide');
            document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentMode = 'custom';
        });
    }

    if (applyCustomBtn) {
        applyCustomBtn.addEventListener('click', () => {
            let mins = parseInt(customMinsInput.value);
            if (isNaN(mins) || mins < 1) mins = 1;
            setTimerMode('custom', mins, document.getElementById('mode-custom'));
        });
    }

    function setTimerMode(mode, mins, targetBtn) {
        if (mode !== 'custom') {
            document.querySelectorAll('.timer-mode-toggle .mode-btn').forEach(btn => btn.classList.remove('active'));
            targetBtn.classList.add('active');
        }
        currentMode = mode;
        timeLeft = mins * 60;
        totalTime = mins * 60;
        updateTimerDisplay();
        resetTimer();
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        const offset = circleCircumference - (timeLeft / totalTime) * circleCircumference;
        progressCircle.style.strokeDashoffset = offset;
    }

    function notifyUser(title, body) {
        if ("Notification" in window && Notification.permission === "granted") {
            new Notification(title, { body, icon: "https://cdn-icons-png.flaticon.com/512/3281/3281142.png" });
        } else {
            alert(`${title} - ${body}`);
        }
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        document.querySelector('.timer-circle').classList.add('pulse-subtle');

        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                isRunning = false;
                document.querySelector('.timer-circle').classList.remove('pulse-subtle');

                // Add XP for completing a session
                if (currentMode === 'pomodoro' || currentMode === 'custom') {
                    if (window.addXP) window.addXP(Math.round(totalTime / 60) * 10); // 10 XP per minute studied
                }

                if (currentMode === 'pomodoro' || currentMode === 'custom') {
                    notifyUser("Study Session Complete!", "Time to take a short break.");
                    if (autoRestCheckbox && autoRestCheckbox.checked) {
                        setTimerMode('break', 5, document.getElementById('mode-break'));
                        startTimer();
                    }
                } else {
                    notifyUser("Break Over!", "Back to work.");
                    if (autoRestCheckbox && autoRestCheckbox.checked) {
                        setTimerMode('pomodoro', 25, document.getElementById('mode-pomodoro'));
                        startTimer();
                    }
                }
            }
        }, 1000);
    }

    function pauseTimer() {
        isRunning = false;
        clearInterval(timerInterval);
        document.querySelector('.timer-circle').classList.remove('pulse-subtle');
    }

    function resetTimer() {
        pauseTimer();
        timeLeft = totalTime;
        updateTimerDisplay();
    }

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Focus Mode toggling
    const focusModeBtn = document.getElementById('focus-mode-btn');
    const timerSection = document.getElementById('timer-section');
    if (focusModeBtn) {
        focusModeBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                timerSection.requestFullscreen().catch(err => {
                    console.error(`Error attempting to enable full-screen: ${err.message}`);
                });
            } else {
                document.exitFullscreen();
            }
        });
    }

    // Initial Display update
    updateTimerDisplay();


    // --- 6. Analytics Charts (Chart.js) ---
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Outfit', sans-serif";

    const ctxWeekly = document.getElementById('weeklyChart').getContext('2d');
    const gradientWeekly = ctxWeekly.createLinearGradient(0, 0, 0, 400);
    gradientWeekly.addColorStop(0, 'rgba(99, 102, 241, 0.5)');
    gradientWeekly.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

    window.weeklyChartInstance = new Chart(ctxWeekly, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Study Hours',
                data: [3.5, 4.2, 3.8, 5.5, 4.0, 6.2, 2.5],
                borderColor: '#6366f1',
                backgroundColor: gradientWeekly,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#8b5cf6',
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: { size: 14 },
                    bodyFont: { size: 13 }
                }
            },
            scales: {
                x: { grid: { display: false, drawBorder: false } },
                y: { grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false }, beginAtZero: true }
            }
        }
    });

    const ctxSubject = document.getElementById('subjectChart').getContext('2d');
    window.subjectChartInstance = new Chart(ctxSubject, {
        type: 'doughnut',
        data: {
            labels: ['Math', 'Science', 'Computer', 'Literature'],
            datasets: [{
                data: [35, 25, 25, 15],
                backgroundColor: [
                    '#6366f1', // Indigo
                    '#ec4899', // Pink
                    '#8b5cf6', // Purple
                    '#10b981'  // Emerald
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, padding: 15 } }
            }
        }
    });

    // --- 7. Smart AI Suggestion Trigger Logic ---
    // Simulate suggestion appearing after 3 seconds for demonstration
    setTimeout(() => {
        const suggestionBox = document.getElementById('smart-suggestion');
        if (suggestionBox) {
            suggestionBox.classList.remove('hide');
        }
    }, 3000);

    const acceptSuggestionBtn = document.getElementById('accept-suggestion');
    if (acceptSuggestionBtn) {
        acceptSuggestionBtn.addEventListener('click', () => {
            // Scroll to timer and set to 20 mins
            document.getElementById('timer-section').scrollIntoView({ behavior: 'smooth' });
            timeLeft = 20 * 60;
            totalTime = 20 * 60;
            updateTimerDisplay();
            startTimer();
            document.getElementById('smart-suggestion').classList.add('hide');
        });
    }

    // --- 8. Subscription, Pricing, and Locking Logic ---
    // Check localStorage for subscription state
    let isSubscribed = localStorage.getItem('smartStudySubscribed') === 'true';

    // UI Elements
    const loginBtn = document.getElementById('login-btn');
    const heroGetStarted = document.getElementById('hero-get-started');
    const heroExplore = document.getElementById('hero-explore');
    const dashboardSection = document.getElementById('dashboard');

    if (isSubscribed) {
        dashboardSection.classList.remove('locked', 'hide');
    }

    // Modals
    const pricingModal = document.getElementById('pricing-modal');
    const closePricingBtn = document.getElementById('close-modal');
    const paymentModal = document.getElementById('payment-modal');
    const closePaymentBtn = document.getElementById('close-payment-modal');

    // Modal openers
    const showModal = (modalElement) => {
        modalElement.classList.remove('hide');
        setTimeout(() => {
            modalElement.querySelector('.modal-content').classList.add('active');
        }, 50);
    };

    const hideModal = (modalElement) => {
        modalElement.querySelector('.modal-content').classList.remove('active');
        setTimeout(() => {
            modalElement.classList.add('hide');
        }, 300);
    };

    // Global Handlers
    const handleFeatureAccess = (e) => {
        if (!isSubscribed) {
            e.preventDefault();
            showModal(pricingModal);
        } else {
            dashboardSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    if (loginBtn) loginBtn.addEventListener('click', (e) => { e.preventDefault(); showModal(pricingModal); });
    if (heroGetStarted) heroGetStarted.addEventListener('click', handleFeatureAccess);
    if (heroExplore) heroExplore.addEventListener('click', handleFeatureAccess);
    if (closePricingBtn) closePricingBtn.addEventListener('click', () => hideModal(pricingModal));
    if (closePaymentBtn) closePaymentBtn.addEventListener('click', () => hideModal(paymentModal));

    // Close on clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === pricingModal) hideModal(pricingModal);
        if (e.target === paymentModal) hideModal(paymentModal);
    });

    // Plan Selection Logic
    const planBtns = document.querySelectorAll('.plan-btn');
    const paymentAmountDisplay = document.getElementById('payment-amount-display');

    planBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const planType = btn.getAttribute('data-plan');

            if (planType === 'free') {
                // Instantly grant access for free trial
                isSubscribed = true;
                localStorage.setItem('smartStudySubscribed', 'true');
                hideModal(pricingModal);
                dashboardSection.classList.remove('locked', 'hide');
                alert("7-Day Free Trial Activated! Welcome to SmartStudy.");
                setTimeout(() => {
                    dashboardSection.scrollIntoView({ behavior: 'smooth' });
                }, 400);
            } else {
                // It's a paid plan, switch to payment modal
                const amount = btn.getAttribute('data-amount');
                paymentAmountDisplay.textContent = `PKR ${amount}`;
                hideModal(pricingModal);
                setTimeout(() => {
                    showModal(paymentModal);
                }, 350); // slight delay to allow smooth transition between modals
            }
        });
    });

    // Unlock Code Logic for Manual Verification
    const submitUnlockCodeBtn = document.getElementById('submit-unlock-code');
    const unlockCodeInput = document.getElementById('unlock-code-input');
    const unlockError = document.getElementById('unlock-error');

    if (submitUnlockCodeBtn && unlockCodeInput && unlockError) {
        submitUnlockCodeBtn.addEventListener('click', () => {
            const code = unlockCodeInput.value.trim().toUpperCase();
            // Admin defines the secret codes here
            const validCodes = ['ZAHID2026', 'SMARTSTUDYVIP', 'MZ2026'];

            if (validCodes.includes(code)) {
                // Success
                isSubscribed = true;
                localStorage.setItem('smartStudySubscribed', 'true');
                unlockError.classList.add('hide');
                hideModal(paymentModal);
                dashboardSection.classList.remove('locked', 'hide');
                alert("Access Granted! Welcome to Premium SmartStudy.");
                setTimeout(() => {
                    dashboardSection.scrollIntoView({ behavior: 'smooth' });
                }, 400);
            } else {
                // Error
                unlockError.classList.remove('hide');
                unlockCodeInput.value = '';
            }
        });
    }

    // Copy Account Number
    const copyBtn = document.getElementById('copy-number');
    const easypaisaNumber = document.getElementById('easypaisa-number');
    if (copyBtn && easypaisaNumber) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(easypaisaNumber.textContent).then(() => {
                const icon = copyBtn.querySelector('i');
                icon.classList.replace('fa-copy', 'fa-check');
                setTimeout(() => icon.classList.replace('fa-check', 'fa-copy'), 2000);
            });
        });
    }

    // --- 9. Gamification Logic (XP & Levels) ---
    let userXP = parseInt(localStorage.getItem('smartStudyXP')) || 650;
    let userLevel = parseInt(localStorage.getItem('smartStudyLevel')) || 5;

    function updateGamificationUI() {
        const xpRequired = userLevel * 200;

        const currentXPUI = document.getElementById('current-xp');
        const nextLevelUI = document.getElementById('next-level-xp');
        const userLevelUI = document.getElementById('user-level');
        const xpProgressUI = document.getElementById('xp-progress');

        if (currentXPUI) currentXPUI.textContent = userXP;
        if (nextLevelUI) nextLevelUI.textContent = xpRequired;
        if (userLevelUI) userLevelUI.textContent = userLevel;
        if (xpProgressUI) {
            let progressPercent = (userXP / xpRequired) * 100;
            xpProgressUI.style.width = `${progressPercent}%`;
        }
    }

    window.addXP = function (amount) {
        userXP += amount;
        let xpRequired = userLevel * 200;

        if (userXP >= xpRequired) {
            userLevel++;
            userXP = userXP - xpRequired;
            if ("Notification" in window && Notification.permission === "granted") {
                new Notification("Level Up! 🎉", { body: `Congratulations! You are now Level ${userLevel}.` });
            } else {
                alert(`Level Up! 🎉 Congratulations! You are now Level ${userLevel}.`);
            }
        }

        localStorage.setItem('smartStudyXP', userXP.toString());
        localStorage.setItem('smartStudyLevel', userLevel.toString());
        updateGamificationUI();
    };

    updateGamificationUI();

    // --- 10. AI Chat Assistant Logic ---
    const chatToggleBtn = document.getElementById('ai-chat-toggle');
    const chatWidget = document.getElementById('ai-chat-widget');
    const closeChatBtn = document.getElementById('close-chat');
    const sendChatBtn = document.getElementById('send-chat');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (chatToggleBtn && chatWidget) {
        chatToggleBtn.addEventListener('click', () => {
            chatWidget.classList.toggle('hide');
            if (!chatWidget.classList.contains('hide') && chatInput) {
                chatInput.focus();
            }
        });

        closeChatBtn.addEventListener('click', () => {
            chatWidget.classList.add('hide');
        });

        const addChatMessage = (text, isAI) => {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${isAI ? 'ai-message' : 'user-message'}`;
            msgDiv.innerHTML = `<p>${text}</p>`;
            chatMessages.appendChild(msgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const handleChatSend = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            addChatMessage(text, false);
            chatInput.value = '';

            // Mock AI Response
            setTimeout(() => {
                const responses = [
                    "That's a great question! Based on your current focus level, I recommend taking a 5-minute break before diving into that.",
                    "To optimize your learning, try the Feynman Technique: explain this concept simply as if to a child.",
                    "I see you're working hard. Would you like me to generate a quick practice quiz for you?",
                    "Remember to stay hydrated! Breaking tasks into Pomodoro sessions will help maintain your stamina.",
                    "Active recall is 50% more effective than passive reading. Try writing out what you know from memory!",
                    "Your study streak is impressive. Keep up the good work and stay disciplined!"
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addChatMessage(randomResponse, true);
            }, 800);
        };

        sendChatBtn.addEventListener('click', handleChatSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChatSend();
        });
    }

});
