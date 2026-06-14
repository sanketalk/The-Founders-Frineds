/* ==========================================================================
   FOUNDERS PLUG - INTERACTIVE APP ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize Toast Notification system
    window.showToast = function(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Remove toast after 3.5 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3500);
    };

    /* --------------------------------------------------------------------------
       1. STICKY HEADER & SCROLL PROGRESS BAR
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const scrollBar = document.getElementById('scroll-progress-bar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update progress bar width
        if (scrollBar) {
            scrollBar.style.width = `${scrollPercent}%`;
        }
        
        // Header scroll styles
        if (header) {
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    /* --------------------------------------------------------------------------
       2. MOBILE MENU NAVIGATION
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
        
        // Close menu when links are clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    /* --------------------------------------------------------------------------
       3. DARK / LIGHT THEME TOGGLER
       -------------------------------------------------------------------------- */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    
    // Load stored theme or default to dark
    const currentTheme = localStorage.getItem('theme') || 'dark';
    htmlEl.setAttribute('data-theme', currentTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            
            showToast(`Theme switched to ${nextTheme} mode.`);
        });
    }

    /* --------------------------------------------------------------------------
       5. ANIMATED COUNTERS (FOUNDER SECTION)
       -------------------------------------------------------------------------- */
    const counters = document.querySelectorAll('.counter-num');
    
    const runCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            
            // Calculate increment based on target size
            const increment = target / 50;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(runCounters, 30);
            } else {
                counter.innerText = target;
            }
        });
    };
    
    // Trigger counters only when they enter view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.founder-stats-grid');
    if (statsSection) {
        countObserver.observe(statsSection);
    }

    /* --------------------------------------------------------------------------
       6. WHY WORK WITH ME (PROCESS TIMELINE)
       -------------------------------------------------------------------------- */
    const timelineFill = document.getElementById('timeline-fill');
    const timelineSteps = document.querySelectorAll('.timeline-step-item');
    
    window.addEventListener('scroll', () => {
        const timelineWrapper = document.querySelector('.process-timeline-wrapper');
        if (!timelineWrapper || !timelineFill) return;
        
        const rect = timelineWrapper.getBoundingClientRect();
        const winHeight = window.innerHeight;
        
        // Calculate scroll entry percent of the timeline
        let progressPercent = 0;
        const entryPoint = winHeight * 0.75;
        const exitPoint = winHeight * 0.25;
        
        if (rect.top < entryPoint) {
            const totalDistance = rect.height;
            const scrolledDistance = entryPoint - rect.top;
            progressPercent = Math.min(Math.max((scrolledDistance / totalDistance) * 100, 0), 100);
        }
        
        timelineFill.style.height = `${progressPercent}%`;
        
        // Highlight active markers along the timeline progress
        timelineSteps.forEach((step, idx) => {
            const stepRect = step.getBoundingClientRect();
            if (stepRect.top < winHeight * 0.6) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    });

    /* --------------------------------------------------------------------------
       7. CASE STUDY PORTFOLIO FILTERING
       -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'flex';
                    // Smooth visual pop
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    // Delay actual hide to allow fade out animation
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    /* --------------------------------------------------------------------------
       8. EXPERTISE ANIMATED SKILL BARS
       -------------------------------------------------------------------------- */
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = progress;
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const skillsSection = document.getElementById('skills-section');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    /* --------------------------------------------------------------------------
       9. LUXURY TESTIMONIAL CAROUSEL SLIDER
       -------------------------------------------------------------------------- */
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const indicatorContainer = document.getElementById('carousel-indicators');
    
    let currentSlide = 0;
    let autoSlideInterval;
    
    if (slides.length > 0) {
        // Generate dot indicators dynamically
        slides.forEach((_, idx) => {
            const indicator = document.createElement('button');
            indicator.className = `indicator ${idx === 0 ? 'active' : ''}`;
            indicator.setAttribute('aria-label', `Go to slide ${idx + 1}`);
            indicator.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoSlide();
            });
            if (indicatorContainer) {
                indicatorContainer.appendChild(indicator);
            }
        });
        
        const indicators = document.querySelectorAll('.indicator');
        
        const goToSlide = (n) => {
            slides[currentSlide].classList.remove('active');
            indicators[currentSlide].classList.remove('active');
            
            currentSlide = (n + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
        };
        
        const nextSlide = () => goToSlide(currentSlide + 1);
        const prevSlide = () => goToSlide(currentSlide - 1);
        
        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
        
        // Auto rotate every 6 seconds
        const startAutoSlide = () => {
            autoSlideInterval = setInterval(nextSlide, 6000);
        };
        
        const resetAutoSlide = () => {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        };
        
        startAutoSlide();
    }

    /* --------------------------------------------------------------------------
       10. MULTI-STEP CALENDAR BOOKING SYSTEM
       -------------------------------------------------------------------------- */
    // DOM Element handles
    const bookingProgressIndicators = document.querySelectorAll('[data-step-indicator]');
    const nextStepBtns = document.querySelectorAll('.next-step-btn');
    const prevStepBtns = document.querySelectorAll('.prev-step-btn');
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const calendarDatesGrid = document.getElementById('calendar-dates');
    const calPrevMonthBtn = document.getElementById('cal-prev-month');
    const calNextMonthBtn = document.getElementById('cal-next-month');
    const timeSlotsGrid = document.getElementById('time-slots');
    const confirmDatetimeBtn = document.getElementById('confirm-datetime-btn');
    const appointmentForm = document.getElementById('appointment-form');
    
    // Booking State Variables
    let selectedService = "Business Growth Audit";
    let selectedDate = null;
    let selectedTimeSlot = null;
    
    // Calendar Config
    let currentDateObj = new Date(); // Represents user's local timezone (Jun 2026 for simulation)
    
    // Adjust mock start time if current system clock is ahead
    // Let's keep calendar working dynamically around the actual current date!
    let calendarYear = currentDateObj.getFullYear();
    let calendarMonth = currentDateObj.getMonth();

    // 10.1 Steps navigation
    nextStepBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const nextStep = btn.getAttribute('data-next');
            
            // Gather selection values when transitioning
            if (nextStep === "2") {
                const serviceInput = document.querySelector('input[name="booking-service"]:checked');
                if (serviceInput) {
                    selectedService = serviceInput.value;
                    document.getElementById('summary-service-text').textContent = `Service: ${selectedService}`;
                }
            } else if (nextStep === "3") {
                if (!selectedDate || !selectedTimeSlot) return; // Prevent forward unless selected
                
                const formattedDateStr = selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });
                document.getElementById('summary-datetime-text').textContent = `Time: ${formattedDateStr} @ ${selectedTimeSlot}`;
            }
            
            showBookingStepPane(nextStep);
        });
    });

    prevStepBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const prevStep = btn.getAttribute('data-prev');
            showBookingStepPane(prevStep);
        });
    });

    function showBookingStepPane(stepNum) {
        // Toggle step panes
        const panes = document.querySelectorAll('.booking-step-pane');
        panes.forEach(pane => {
            pane.classList.remove('active');
            if (pane.id === `booking-pane-${stepNum}` || (stepNum === "success" && pane.id === "booking-pane-success")) {
                pane.classList.add('active');
            }
        });
        
        // Update progress indicators (steps 1, 2, 3)
        bookingProgressIndicators.forEach(indicator => {
            const indStep = indicator.getAttribute('data-step-indicator');
            indicator.classList.remove('active');
            if (parseInt(indStep) <= parseInt(stepNum)) {
                indicator.classList.add('active');
            }
        });
    }

    // Monitor Radio button changes in Step 1 to highlight selected service
    const serviceRadioItems = document.querySelectorAll('.service-select-item');
    serviceRadioItems.forEach(item => {
        const input = item.querySelector('input[type="radio"]');
        if (input) {
            input.addEventListener('change', () => {
                serviceRadioItems.forEach(el => el.classList.remove('active'));
                if (input.checked) {
                    item.classList.add('active');
                }
            });
        }
    });

    // 10.2 Calendar grid generation
    function generateCalendar(month, year) {
        if (!calendarDatesGrid || !calendarMonthYear) return;
        
        calendarDatesGrid.innerHTML = '';
        
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        calendarMonthYear.textContent = `${monthNames[month]} ${year}`;
        
        // First day of the month index (0 = Sunday, 1 = Monday, etc.)
        const firstDayIndex = new Date(year, month, 1).getDay();
        // Total days in the month
        const totalDays = new Date(year, month + 1, 0).getDate();
        
        // Get today's values to block past bookings
        const today = new Date();
        today.setHours(0,0,0,0);
        
        // Empty cells for alignment before the first of the month
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyCell = document.createElement('span');
            calendarDatesGrid.appendChild(emptyCell);
        }
        
        // Render days
        for (let day = 1; day <= totalDays; day++) {
            const dateCell = document.createElement('span');
            dateCell.className = 'cal-date';
            dateCell.textContent = day;
            
            const cellDateObj = new Date(year, month, day);
            cellDateObj.setHours(0,0,0,0);
            
            // Check if cell is in the past
            if (cellDateObj < today) {
                dateCell.classList.add('disabled');
            } else {
                // Today's highlight
                if (cellDateObj.getTime() === today.getTime()) {
                    dateCell.classList.add('today');
                }
                
                // Keep selected highlight visible during redrawing
                if (selectedDate && cellDateObj.getTime() === selectedDate.getTime()) {
                    dateCell.classList.add('active');
                }
                
                // Add click listener
                dateCell.addEventListener('click', () => {
                    document.querySelectorAll('.cal-date').forEach(c => c.classList.remove('active'));
                    dateCell.classList.add('active');
                    selectedDate = cellDateObj;
                    
                    // Generate new time slots for the chosen day
                    generateTimeSlots(selectedDate);
                });
            }
            
            calendarDatesGrid.appendChild(dateCell);
        }
    }

    if (calPrevMonthBtn && calNextMonthBtn) {
        calPrevMonthBtn.addEventListener('click', () => {
            calendarMonth--;
            if (calendarMonth < 0) {
                calendarMonth = 11;
                calendarYear--;
            }
            generateCalendar(calendarMonth, calendarYear);
        });
        
        calNextMonthBtn.addEventListener('click', () => {
            calendarMonth++;
            if (calendarMonth > 11) {
                calendarMonth = 0;
                calendarYear++;
            }
            generateCalendar(calendarMonth, calendarYear);
        });
    }

    // Initial calendar generation
    generateCalendar(calendarMonth, calendarYear);

    // 10.3 Dynamic Time slots generation
    function generateTimeSlots(date) {
        if (!timeSlotsGrid) return;
        
        timeSlotsGrid.innerHTML = '';
        selectedTimeSlot = null;
        if (confirmDatetimeBtn) confirmDatetimeBtn.disabled = true;
        
        const standardSlots = [
            "10:00 AM", "11:30 AM", "1:00 PM", 
            "2:30 PM", "4:00 PM", "5:30 PM"
        ];
        
        // Randomize slots availability based on date hash to make it look active
        const daySeed = date.getDate() + date.getMonth() * 31;
        
        standardSlots.forEach((slot, index) => {
            // Simple pseudo-random formula
            const isAvailable = ((daySeed + index * 7) % 3) !== 0; 
            
            if (isAvailable) {
                const slotBtn = document.createElement('div');
                slotBtn.className = 'time-slot';
                slotBtn.textContent = slot;
                
                slotBtn.addEventListener('click', () => {
                    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
                    slotBtn.classList.add('active');
                    selectedTimeSlot = slot;
                    
                    // Allow navigation to Step 3
                    if (confirmDatetimeBtn) confirmDatetimeBtn.disabled = false;
                });
                
                timeSlotsGrid.appendChild(slotBtn);
            }
        });
        
        if (timeSlotsGrid.children.length === 0) {
            const notice = document.createElement('p');
            notice.style.fontSize = '0.8rem';
            notice.style.color = 'var(--text-muted)';
            notice.textContent = "Fully booked. Please select another date.";
            timeSlotsGrid.appendChild(notice);
        }
    }

    // 10.4 Form Submission & Booking confirmation
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            const isLocalFile = window.location.protocol === 'file:';
            
            const clientName = document.getElementById('b-name').value;
            const clientEmail = document.getElementById('b-email').value;
            const clientPhone = document.getElementById('b-phone').value;
            const clientCompany = document.getElementById('b-company').value;
            const clientNotes = document.getElementById('b-notes').value;
            
            // Receipt update
            document.getElementById('receipt-service').textContent = selectedService;
            
            const formattedDateStr = selectedDate ? selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric'
            }) : 'No Date';
            document.getElementById('receipt-time').textContent = `${formattedDateStr} @ ${selectedTimeSlot}`;
            
            // Populate hidden inputs for standard form submission
            document.getElementById('form-service-val').value = selectedService;
            document.getElementById('form-date-val').value = formattedDateStr;
            document.getElementById('form-time-val').value = selectedTimeSlot;
            document.getElementById('form-subject-val').value = `New Consulting Booking: ${clientName} (${selectedService})`;

            if (isLocalFile) {
                // Let browser handle natural form submission (bypasses CORS restrictions)
                showToast("Redirecting to email dispatcher...");
                return; // Exits handler, allowing default form POST
            }
            
            // Use AJAX for hosted environments
            e.preventDefault();
            
            // Show success pane and alert
            showBookingStepPane("success");
            showToast("Scheduling meeting...");

            // Send actual email notification via FormSubmit AJAX API
            fetch("https://formsubmit.co/ajax/founder.sanket@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    "Client Name": clientName,
                    "Client Email": clientEmail,
                    "Client Phone": clientPhone,
                    "Company / Website": clientCompany,
                    "Service Requested": selectedService,
                    "Meeting Date": formattedDateStr,
                    "Meeting Time": selectedTimeSlot,
                    "Requested Changes": clientNotes,
                    "_subject": `New Consulting Booking: ${clientName} (${selectedService})`
                })
            })
            .then(res => res.json())
            .then(data => {
                showToast("Booking details sent to Sanket!");
                console.log("[FormSubmit API Success]", data);
            })
            .catch(err => {
                console.error("[FormSubmit API Error]", err);
                showToast("Scheduled successfully.");
            });
        });
    }

    // Reset booking layout
    const resetBookingBtn = document.getElementById('reset-booking-btn');
    if (resetBookingBtn) {
        resetBookingBtn.addEventListener('click', () => {
            appointmentForm.reset();
            selectedDate = null;
            selectedTimeSlot = null;
            
            // Redraw calendar and clear slots
            generateCalendar(calendarMonth, calendarYear);
            if (timeSlotsGrid) timeSlotsGrid.innerHTML = '';
            if (confirmDatetimeBtn) confirmDatetimeBtn.disabled = true;
            
            showBookingStepPane("1");
        });
    }

    /* --------------------------------------------------------------------------
       11. PRE-PROGRAMMED AI CHATBOT SYSTEM
       -------------------------------------------------------------------------- */
    const aiChatWidget = document.getElementById('ai-chat-widget');
    const aiChatTrigger = document.getElementById('ai-chat-trigger');
    const aiChatPanel = document.getElementById('ai-chat-panel');
    const aiChatBody = document.getElementById('ai-chat-body');
    const aiChatForm = document.getElementById('ai-chat-form');
    const aiChatInput = document.getElementById('ai-chat-input');
    const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');
    
    if (aiChatTrigger && aiChatPanel) {
        // Toggle panel display
        aiChatTrigger.addEventListener('click', () => {
            const isOpen = aiChatPanel.classList.toggle('open');
            
            const openIcon = aiChatTrigger.querySelector('.chat-open-icon');
            const closeIcon = aiChatTrigger.querySelector('.chat-close-icon');
            const dot = aiChatTrigger.querySelector('.ai-dot-indicator');
            
            if (isOpen) {
                openIcon.style.display = 'none';
                closeIcon.style.display = 'block';
                if (dot) dot.style.display = 'none'; // Clear notification dot
            } else {
                openIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            }
        });
    }

    // 11.1 Message bubble appending helper
    function appendChatMessage(text, sender) {
        if (!aiChatBody) return;
        
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
        bubble.textContent = text;
        
        aiChatBody.appendChild(bubble);
        
        // Auto-scroll chat log to bottom
        aiChatBody.scrollTop = aiChatBody.scrollHeight;
    }

    // 11.2 Simulated bot response with custom typing delay
    function botSimulateReply(text) {
        if (!aiChatBody) return;
        
        // Append typing indicator bubble
        const typingBubble = document.createElement('div');
        typingBubble.className = 'typing-bubble';
        typingBubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        
        aiChatBody.appendChild(typingBubble);
        aiChatBody.scrollTop = aiChatBody.scrollHeight;
        
        // Typing delay simulation
        setTimeout(() => {
            typingBubble.remove();
            appendChatMessage(text, 'bot');
        }, 1200 + Math.random() * 800);
    }

    // 11.3 Quick reply chip clicks
    quickReplyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const queryType = btn.getAttribute('data-reply');
            const queryText = btn.textContent;
            
            // Render user bubble
            appendChatMessage(queryText, 'user');
            
            // Match custom reply responses
            let botResponseText = "";
            if (queryType === "services") {
                botResponseText = "We specialize in Business Consulting, Custom High-Speed Websites (Apple/Stripe inspired UI), AI Automation Workflows, Systems Operations, and Startup MVP building.";
            } else if (queryType === "pricing") {
                botResponseText = "Consulting packages start at ₹3000/mo. Custom high-ticket website development projects typically range from ₹30k to ₹2L depending on integrations. AI system builds are quoted per automation scope.";
            } else if (queryType === "booking") {
                botResponseText = "You can schedule a Discovery Strategic Call directly inside the 'Bookings' section of this page. It takes less than 2 minutes!";
            } else if (queryType === "founder") {
                botResponseText = "Our founder, Sanket Ghosh, is a serial entrepreneur who has successfully scaled and exited multiple platforms. He built Founders Plug to bring real execution-focused engineering and marketing strategies to business owners.";
            }
            
            botSimulateReply(botResponseText);
        });
    });

    // 11.4 Manual keyboard chat messages
    if (aiChatForm && aiChatInput) {
        aiChatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = aiChatInput.value.trim();
            if (!text) return;
            
            appendChatMessage(text, 'user');
            aiChatInput.value = '';
            
            // Standard bot keyword analyzer
            const lowerText = text.toLowerCase();
            let response = "I'm not sure I understand that query. You can ask about our services, pricing, booking steps, or write to our support desk.";
            
            if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hey')) {
                response = "Hello! How can I assist you with scaling your business systems today?";
            } else if (lowerText.includes('pricing') || lowerText.includes('cost') || lowerText.includes('price') || lowerText.includes('fee')) {
                response = "Our advisory starts at ₹3000/mo, and custom React/Vite development projects range from ₹30k+. AI automation audits are structured around specific scope. Let's schedule a call to discuss details.";
            } else if (lowerText.includes('service') || lowerText.includes('what you do') || lowerText.includes('services')) {
                response = "We build custom premium websites, code AI data workflows (LLM classifiers/auto-schedulers), optimize SaaS metrics, and engineer cold acquisition systems.";
            } else if (lowerText.includes('book') || lowerText.includes('call') || lowerText.includes('schedule') || lowerText.includes('meeting')) {
                response = "You can book directly by scrolling down to the calendar on this page, or click 'Book a Call' in the header. We have spots open this week!";
            } else if (lowerText.includes('founder') || lowerText.includes('who are you')) {
                response = "Founders Plug was launched by Sanket Ghosh, a serial entrepreneur. He consults directly with mid-market businesses to scale, automate, and build products.";
            }
            
            botSimulateReply(response);
        });
    }

    /* --------------------------------------------------------------------------
       12. EXIT INTENT LEAD CAPTURE & NEWSLETTER POPUPS
       -------------------------------------------------------------------------- */
    const leadModal = document.getElementById('lead-modal');
    const leadClose = document.getElementById('lead-close');
    const leadCaptureForm = document.getElementById('lead-capture-form');
    
    let leadTriggered = sessionStorage.getItem('lead_triggered') === 'true';
    
    // Exit intent trigger: cursor moves above page header window limits
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 20 && !leadTriggered && leadModal) {
            leadModal.classList.add('open');
            leadTriggered = true;
            sessionStorage.setItem('lead_triggered', 'true');
        }
    });

    // Alternatively trigger after 30 seconds
    setTimeout(() => {
        if (!leadTriggered && leadModal) {
            leadModal.classList.add('open');
            leadTriggered = true;
            sessionStorage.setItem('lead_triggered', 'true');
        }
    }, 30000);

    if (leadClose && leadModal) {
        leadClose.addEventListener('click', () => {
            leadModal.classList.remove('open');
        });
        
        // Close on backdrop click
        leadModal.addEventListener('click', (e) => {
            if (e.target === leadModal) {
                leadModal.classList.remove('open');
            }
        });
    }

    if (leadCaptureForm) {
        leadCaptureForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('lead-email').value;
            console.log(`[SIMULATION] Playbook dispatching requested to: ${email}`);
            
            if (leadModal) leadModal.classList.remove('open');
            showToast("Success! The AI Playbook is on its way to your inbox.");
        });
    }

    // Newsletter submit handlers
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('nl-email').value;
            console.log(`[SIMULATION] Newsletter subscribed: ${email}`);
            newsletterForm.reset();
            showToast("Thank you! You've successfully subscribed to our monthly growth reports.");
        });
    }

    /* --------------------------------------------------------------------------
       13. LEGAL POLICY MODALS
       -------------------------------------------------------------------------- */
    const legalModal = document.getElementById('legal-modal');
    const legalTitle = document.getElementById('legal-modal-title');
    const legalBody = document.getElementById('legal-modal-body');
    const legalCloseBtn = document.getElementById('legal-close-btn');
    
    const privacyLink = document.getElementById('privacy-policy-link');
    const termsLink = document.getElementById('terms-link');
    
    const legalDocs = {
        privacy: `
            <h4>1. Information We Collect</h4>
            <p>We collect information you provide directly to us when filling out scheduling audits, subscribing to newsletters, or using our chat assistant. This includes your name, email, company URL, and business metric details.</p>
            <h4>2. How We Use Information</h4>
            <p>We use the details to coordinate advisory calls, configure strategy audits, dispatch newsletters, and verify security protocols. We will never sell your contact details to third-party brokers.</p>
            <h4>3. Client Data Confidentiality</h4>
            <p>All business revenue metrics, operations processes, and growth bottlenecks shared during scheduling remain strictly confidential under NDA equivalents by default.</p>
        `,
        terms: `
            <h4>1. Consulting & Advisory Framework</h4>
            <p>Consulting projects, custom web design integrations, and AI workflow deployments are subject to formal statement of work contracts signed independently of this landing page.</p>
            <h4>2. Appointment Bookings</h4>
            <p>Discovery strategic audits booked through this portal are free. However, we reserve the right to cancel or reschedule appointments which do not meet scaling viability checks (e.g. invalid domain names or spam forms).</p>
            <h4>3. Intellectual Property</h4>
            <p>All design properties, animations, and source code illustrations on this website are protected under copyrights of Founders Plug. Custom development files built for clients are governed by individual contracts.</p>
        `
    };

    function openLegalModal(type) {
        if (!legalModal || !legalTitle || !legalBody) return;
        
        if (type === 'privacy') {
            legalTitle.textContent = "Privacy Policy";
            legalBody.innerHTML = legalDocs.privacy;
        } else {
            legalTitle.textContent = "Terms & Conditions";
            legalBody.innerHTML = legalDocs.terms;
        }
        
        legalModal.classList.add('open');
    }

    if (privacyLink) privacyLink.addEventListener('click', (e) => { e.preventDefault(); openLegalModal('privacy'); });
    if (termsLink) termsLink.addEventListener('click', (e) => { e.preventDefault(); openLegalModal('terms'); });
    
    if (legalCloseBtn && legalModal) {
        legalCloseBtn.addEventListener('click', () => {
            legalModal.classList.remove('open');
        });
        
        legalModal.addEventListener('click', (e) => {
            if (e.target === legalModal) {
                legalModal.classList.remove('open');
            }
        });
    }
});
