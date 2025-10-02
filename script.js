    // تفعيل أزرار السلايدر
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    
    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -320, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 320, behavior: 'smooth' });
    });
    
    // ظهور العناصر عند التمرير
    const featureCards = document.querySelectorAll('.feature-card');
    
    const animateOnScroll = () => {
        // Animate feature cards
        featureCards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (cardPosition < screenPosition) {
                const delay = card.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    card.classList.add('animated');
                }, delay * 1000);
            }
        });
    };
    
    // تفعيل قائمة الترجمة
    document.querySelector('.lang-btn').addEventListener('click', () => {
        document.querySelector('.language-selector').classList.toggle('active');
    });
    
    // تغيير لون الهيدر عند التمرير
    window.addEventListener('scroll', function() {
        const header = document.getElementById('mainHeader');
        const registerButtons = document.querySelector('.register-buttons');
        
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            registerButtons.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
            registerButtons.classList.remove('scrolled');
        }
    });

    
    
    // Run animations on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    document.addEventListener("DOMContentLoaded", function () {
        const track = document.querySelector('.carousel-track');
        const cards = document.querySelectorAll('.carousel-track .card');
        let currentIndex = cards.length - 1;  // نبدأ من آخر كارت

        function moveCarousel() {
            if (!track || cards.length === 0) return;

            const cardWidth = cards[0].offsetWidth + 32; // 32px = gap (2rem)

            if (currentIndex < 0) {
                // نرجع لآخر كارت
                track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
                currentIndex = cards.length - 1;
            } else {
                // نحرك لليمين (يعني نشوف الكارت اللي قبله)
                track.scrollBy({ left: -cardWidth, behavior: 'smooth' });
            }

            currentIndex--;
        }

        // التعديل هنا لتغيير الفترة إلى ثانية واحدة (1000 ملي ثانية)
        setInterval(moveCarousel, 1000);
    });
     
    
// Header and register buttons scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('mainHeader');
    const registerButtons = document.querySelector('.register-buttons');
    
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
        registerButtons.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
        registerButtons.classList.remove('scrolled');
    }
});

// Automatic carousel movement
document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector('.carousel-track');
    const cards = document.querySelectorAll('.carousel-track .card');
    let currentIndex = cards.length - 1;

    function moveCarousel() {
        if (!track || cards.length === 0) return;
        const cardWidth = cards[0].offsetWidth + 32;
        if (currentIndex < 0) {
            track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
            currentIndex = cards.length - 1;
        } else {
            track.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        }
        currentIndex--;
    }
    setInterval(moveCarousel, 1000);
});

// Specialties animation on scroll
const specialtyyCards = document.querySelectorAll('.specialty-card');

function checkScroll() {
    specialtyCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
        }
    });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// Login and Registration Functionality
const doctorBtn = document.getElementById('doctorRegisterBtn');
const patientBtn = document.getElementById('patientRegisterBtn');
const governorates = [
    "Cairo", "Giza", "Alexandria", "Dakahlia", "Red Sea", 
    "Beheira", "Fayoum", "Gharbia", "Ismailia", "Menofia", 
    "Minya", "Qalyubia", "New Valley", "Suez", "Aswan", 
    "Assiut", "Beni Suef", "Port Said", "Damietta", "Sohag", 
    "North Sinai", "South Sinai", "Kafr El Sheikh", "Matrouh", "Qena", "Luxor"
];

// Populate governorate dropdowns
document.addEventListener('DOMContentLoaded', () => {
    const doctorGovSelect = document.getElementById('doctorGovernorate');
    const patientGovSelect = document.getElementById('patientGovernorate');
    
    governorates.forEach(gov => {
        const option1 = document.createElement('option');
        option1.value = gov;
        option1.textContent = gov;
        doctorGovSelect.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = gov;
        option2.textContent = gov;
        patientGovSelect.appendChild(option2);
    });
});

// Check if user is already logged in
window.addEventListener('load', () => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (loggedInUser) {
        updateButtonText(loggedInUser);
    }
});

// Toggle between Register and Login forms
function toggleForm(modalId, formType) {
    const modal = document.getElementById(modalId);
    const registerForm = modal.querySelector('.register-form');
    const loginForm = modal.querySelector('.login-form');
    const modalTitle = modal.querySelector('.modal-title');
    const loginLink = modal.querySelector('a[onclick*="login"]');
    const registerLink = modal.querySelector('.register-link');
    
    if (formType === 'login') {
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
        modalTitle.textContent = modalId === 'doctorModal' ? 'Doctor Login' : 'Patient Login';
        loginLink.style.display = 'none';
        registerLink.style.display = 'block';
    } else {
        registerForm.style.display = 'block';
        loginForm.style.display = 'none';
        modalTitle.textContent = modalId === 'doctorModal' ? 'Register as a Doctor' : 'Register as a Patient';
        loginLink.style.display = 'block';
        registerLink.style.display = 'none';
    }
}
function updateButtonText(user) {
    const loggedInContainer = document.getElementById('loggedInContainer');
    const loggedInText = document.getElementById('loggedInText');
    const doctorBtn = document.getElementById('doctorRegisterBtn');
    const patientBtn = document.getElementById('patientRegisterBtn');

    // إظهار حاوية الـ Logged In وإخفاء أزرار التسجيل
    loggedInContainer.style.display = 'flex';
    doctorBtn.style.display = 'none';
    patientBtn.style.display = 'none';

    // تحديث نص الترحيب
    loggedInText.textContent = `Hello, ${user.name}`;
}

document.getElementById('doctorRegisterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('doctorName').value;
    const email = document.getElementById('doctorEmail').value;
    const password = document.getElementById('doctorPassword').value;
    const phone = document.getElementById('doctorPhone').value;
    const specialty = document.getElementById('doctorSpecialty').value;
    const governorate = document.getElementById('doctorGovernorate').value;
    const license = document.getElementById('doctorLicense').value;
    
    // Basic validation
    if (!name || !email || !password || !phone || !specialty || !governorate || !license) {
        alert('Please fill in all fields.');
        return;
    }
    
    // Check if email already exists
    const doctors = JSON.parse(localStorage.getItem('doctors')) || [];
    if (doctors.some(doctor => doctor.email === email)) {
        alert('This email is already registered.');
        return;
    }
    
    // Save doctor data
    const doctorData = {
        name,
        email,
        password,
        phone,
        specialty,
        governorate,
        license,
        type: 'doctor'
    };
    
    doctors.push(doctorData);
    localStorage.setItem('doctors', JSON.stringify(doctors));
    localStorage.setItem('loggedInUser', JSON.stringify(doctorData));
    
    // Update UI
    updateButtonText(doctorData);
    alert('Doctor registered successfully!');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('doctorModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('doctorRegisterForm').reset();
});

// Handle Patient Registration
document.getElementById('patientRegisterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('patientName').value;
    const email = document.getElementById('patientEmail').value;
    const password = document.getElementById('patientPassword').value;
    const phone = document.getElementById('patientPhone').value;
    const governorate = document.getElementById('patientGovernorate').value;
    
    // Basic validation
    if (!name || !email || !password || !phone || !governorate) {
        alert('Please fill in all fields.');
        return;
    }
    
    // Check if email already exists
    const patients = JSON.parse(localStorage.getItem('patients')) || [];
    if (patients.some(patient => patient.email === email)) {
        alert('This email is already registered.');
        return;
    }
    
    // Save patient data
    const patientData = {
        name,
        email,
        password,
        phone,
        governorate,
        type: 'patient'
    };
    
    patients.push(patientData);
    localStorage.setItem('patients', JSON.stringify(patients));
    localStorage.setItem('loggedInUser', JSON.stringify(patientData));
    
    // Update UI
    updateButtonText(patientData);
    alert('Patient registered successfully!');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('patientModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('patientRegisterForm').reset();
});

// Handle Doctor Login
document.getElementById('doctorLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('doctorLoginEmail').value;
    const password = document.getElementById('doctorLoginPassword').value;
    
    // Check credentials
    const doctors = JSON.parse(localStorage.getItem('doctors')) || [];
    const doctor = doctors.find(doc => doc.email === email && doc.password === password);
    
    if (doctor) {
        localStorage.setItem('loggedInUser', JSON.stringify(doctor));
        updateButtonText(doctor);
        alert('Doctor logged in successfully!');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('doctorModal'));
        modal.hide();
        
        // Reset form
        document.getElementById('doctorLoginForm').reset();
    } else {
        alert('Invalid email or password.');
    }
});

// Handle Patient Login
document.getElementById('patientLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('patientLoginEmail').value;
    const password = document.getElementById('patientLoginPassword').value;
    
    // Check credentials
    const patients = JSON.parse(localStorage.getItem('patients')) || [];
    const patient = patients.find(pat => pat.email === email && pat.password === password);
    
    if (patient) {
        localStorage.setItem('loggedInUser', JSON.stringify(patient));
        updateButtonText(patient);
        alert('Patient logged in successfully!');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('patientModal'));
        modal.hide();
        
        // Reset form
        document.getElementById('patientLoginForm').reset();
    } else {
        alert('Invalid email or password.');
    }
});

// Handle Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    // مسح بيانات المستخدم من localStorage
    localStorage.removeItem('loggedInUser');
    
    // إخفاء حاوية الـ Logged In
    const loggedInContainer = document.getElementById('loggedInContainer');
    loggedInContainer.style.display = 'none';
    
    // إظهار أزرار الـ Register
    const doctorBtn = document.getElementById('doctorRegisterBtn');
    const patientBtn = document.getElementById('patientRegisterBtn');
    doctorBtn.style.display = 'inline-block';
    patientBtn.style.display = 'inline-block';
    
    // اختياري: إظهار رسالة تأكيد
    alert('You have been successfully logged out!');
    window.location.reload();
});


//     // Chat functionality
//     const chatIcon = document.getElementById('chatIcon');
//     const chatBox = document.getElementById('chatBox');
//     const closeChat = document.getElementById('closeChat');
//     const chatMessages = document.getElementById('chatMessages');
//     const userInput = document.getElementById('userInput');
//     const sendButton = document.getElementById('sendButton');

//     // مراحل المحادثة
//     let chatStage = 0;
//     let userName = '';
//     let userAge = '';
//     let userCondition = '';
//     let userChoice = '';
//     let userGovernorate = '';

//     // قوائم الاختيارات
//     const conditions = [
//         "الصداع النصفي", "آلام الظهر", "آلام البطن", "الحمى", 
//         "السعال", "ضيق التنفس", "آلام المفاصل", "الغثيان", 
//         "الدوخة", "التعب العام", "آلام الصدر", "آلام الأسنان"
//     ];

//     const governoratess = [
//         "القاهرة", "الجيزة", "الإسكندرية", "الدقهلية", "البحر الأحمر", 
//         "البحيرة", "الفيوم", "الغربية", "الإسماعيلية", "المنوفية", 
//         "المنيا", "القليوبية", "الوادي الجديد", "السويس", "أسوان", 
//         "أسيوط", "بني سويف", "بورسعيد", "دمياط", "سوهاج", 
//         "شمال سيناء", "جنوب سيناء", "كفر الشيخ", "مطروح", "قنا", "الأقصر"
//     ];

//     // فتح وإغلاق الدردشة
//     chatIcon.addEventListener('click', () => {
//         chatBox.style.display = chatBox.style.display === 'block' ? 'none' : 'block';
//         if (chatBox.style.display === 'block' && chatStage === 0) {
//             startChat();
//         }
//     });

//     closeChat.addEventListener('click', () => {
//         chatBox.style.display = 'none';
//     });

//     // إرسال الرسالة عند الضغط على Enter
//     userInput.addEventListener('keypress', (e) => {
//         if (e.key === 'Enter') {
//             sendMessage();
//         }
//     });

//     sendButton.addEventListener('click', sendMessage);

//     function startChat() {
//         addBotMessage('مرحباً بك في CLiniCO! كيف يمكنني مساعدتك اليوم؟');
//         setTimeout(() => {
//             addBotMessage('ما هو اسمك؟');
//             chatStage = 1;
//         }, 1000);
//     }

//     function sendMessage() {
//         const message = userInput.value.trim();
//         if (message === '') return;

//         addUserMessage(message);
//         userInput.value = '';

//         // معالجة الردود بناءً على مرحلة المحادثة
//         switch(chatStage) {
//             case 1: // اسم المستخدم
//                 userName = message;
//                 addBotMessage(`أهلاً ${userName}! كم عمرك؟`);
//                 chatStage = 2;
//                 break;
//             case 2: // عمر المستخدم
//                 userAge = message;
//                 if (isNaN(userAge) || userAge < 1 || userAge > 120) {
//                     addBotMessage('الرجاء إدخال عمر صحيح بين 1 و 120');
//                     return;
//                 }
//                 askAboutCondition();
//                 break;
//             case 3: // الحالة الصحية
//                 userCondition = message;
//                 askAboutPreference();
//                 break;
//             case 4: // تفضيل المستخدم
//                 userChoice = message;
//                 askAboutGovernorate();
//                 break;
//             case 5: // المحافظة
//                 userGovernorate = message;
//                 provideRecommendation();
//                 break;
//             case 6: // نهاية المحادثة
//                 if (message.toLowerCase() === 'نهاية' || message.toLowerCase() === 'انهاء') {
//                     endChat();
//                 }
//                 break;
//             default:
//                 addBotMessage('كيف يمكنني مساعدتك؟');
//         }
//     }

//     function askAboutCondition() {
//         addBotMessage('ما هي المشكلة الصحية التي تعاني منها؟');
        
//         let optionsHTML = '<div class="options-container">';
//         conditions.forEach(condition => {
//             optionsHTML += `<button class="option-button" onclick="selectCondition('${condition}')">${condition}</button>`;
//         });
//         optionsHTML += '</div>';
        
//         const messageDiv = document.createElement('div');
//         messageDiv.className = 'message bot-message';
//         messageDiv.innerHTML = `
//             <div class="message-content">يمكنك الاختيار من القائمة التالية:</div>
//             ${optionsHTML}
//         `;
        
//         chatMessages.appendChild(messageDiv);
//         chatMessages.scrollTop = chatMessages.scrollHeight;
//         chatStage = 3;
//     }

//     function selectCondition(condition) {
//         userCondition = condition;
//         addUserMessage(condition);
//         askAboutPreference();
//     }

//     function askAboutPreference() {
//         addBotMessage('هل تفضل أن أرشح لك:');
        
//         let optionsHTML = `
//             <div class="options-container">
//                 <button class="option-button" onclick="selectPreference('مستشفى')">مستشفى</button>
//                 <button class="option-button" onclick="selectPreference('دكتور')">دكتور وعيادته</button>
//                 <button class="option-button" onclick="selectPreference('صيدلية')">صيدلية</button>
//             </div>
//         `;
        
//         const messageDiv = document.createElement('div');
//         messageDiv.className = 'message bot-message';
//         messageDiv.innerHTML = `
//             <div class="message-content">ما الذي تفضله؟</div>
//             ${optionsHTML}
//         `;
        
//         chatMessages.appendChild(messageDiv);
//         chatMessages.scrollTop = chatMessages.scrollHeight;
//         chatStage = 4;
//     }

//     function selectPreference(preference) {
//         userChoice = preference;
//         addUserMessage(preference);
//         askAboutGovernorate();
//     }

//     function askAboutGovernorate() {
//         addBotMessage('في أي محافظة تقيم؟');
        
//         let optionsHTML = '<div class="options-container">';
//         governorates.forEach(gov => {
//             optionsHTML += `<button class="option-button" onclick="selectGovernorate('${gov}')">${gov}</button>`;
//         });
//         optionsHTML += '</div>';
        
//         const messageDiv = document.createElement('div');
//         messageDiv.className = 'message bot-message';
//         messageDiv.innerHTML = `
//             <div class="message-content">يمكنك الاختيار من القائمة التالية:</div>
//             ${optionsHTML}
//         `;
        
//         chatMessages.appendChild(messageDiv);
//         chatMessages.scrollTop = chatMessages.scrollHeight;
//         chatStage = 5;
//     }

//     function selectGovernorate(governorate) {
//         userGovernorate = governorate;
//         addUserMessage(governorate);
//         provideRecommendation();
//     }

//     function provideRecommendation() {
//         // في الواقع هنا يجب الاتصال بقاعدة بيانات أو خدمة لتقديم توصيات حقيقية
//         // لكن لأغراض العرض، سنقدم توصية وهمية
        
//         let recommendation = '';
//         if (userChoice === 'مستشفى') {
//             recommendation = `مستشفى ${userGovernorate} التخصصي - العنوان: وسط المدينة، ${userGovernorate}`;
//         } else if (userChoice === 'دكتور') {
//             recommendation = `دكتور أحمد محمود - عيادة ${userGovernorate} - العنوان: شارع الجمهورية، ${userGovernorate}`;
//         } else {
//             recommendation = `صيدلية النجاح - العنوان: شارع الحرية، ${userGovernorate}`;
//         }
        
//         addBotMessage(`بناءً على اختيارك، أنصحك بـ: ${recommendation}`);
        
//         // إضافة نصايح تهدئة
//         setTimeout(() => {
//             addBotMessage('إليك بعض النصائح لتهدئتك:');
//             setTimeout(() => {
//                 addBotMessage('1- احصل على قسط كافٍ من الراحة');
//                 setTimeout(() => {
//                     addBotMessage('2- اشرب كميات كافية من الماء');
//                     setTimeout(() => {
//                         addBotMessage('3- تجنب التوتر والقلق');
//                         setTimeout(() => {
//                             addBotMessage('4- إذا ساءت الأعراض، يرجى مراجعة الطبيب فوراً');
//                             setTimeout(() => {
//                                 askForRating();
//                             }, 1000);
//                         }, 1000);
//                     }, 1000);
//                 }, 1000);
//             }, 1000);
//         }, 1500);
//     }

//     function askForRating() {
//         addBotMessage('كيف تقيم تجربتك مع مساعد CLiniCO الذكي؟');
        
//         const ratingDiv = document.createElement('div');
//         ratingDiv.className = 'message bot-message';
//         ratingDiv.innerHTML = `
//             <div class="message-content">اضغط على النجوم للتقييم:</div>
//             <div class="rating-container">
//                 <i class="fas fa-star rating-star" data-rating="1"></i>
//                 <i class="fas fa-star rating-star" data-rating="2"></i>
//                 <i class="fas fa-star rating-star" data-rating="3"></i>
//                 <i class="fas fa-star rating-star" data-rating="4"></i>
//                 <i class="fas fa-star rating-star" data-rating="5"></i>
//             </div>
//             <button class="end-chat-button" onclick="endChat()">إنهاء المحادثة</button>
//         `;
        
//         chatMessages.appendChild(ratingDiv);
//         chatMessages.scrollTop = chatMessages.scrollHeight;
        
//         // إضافة حدث للنجوم
//         document.querySelectorAll('.rating-star').forEach(star => {
//             star.addEventListener('click', function() {
//                 const rating = parseInt(this.getAttribute('data-rating'));
//                 document.querySelectorAll('.rating-star').forEach(s => {
//                     if (parseInt(s.getAttribute('data-rating')) <= rating) {
//                         s.classList.add('active');
//                     } else {
//                         s.classList.remove('active');
//                     }
//                 });
//                 addUserMessage(`تقييمي: ${rating} نجوم`);
//                 setTimeout(() => {
//                     addBotMessage('شكراً لك على تقييمك! نأمل أن نكون عند حسن ظنك.');
//                 }, 500);
//             });
//         });
        
//         chatStage = 6;
//     }

//     function endChat() {
//         addBotMessage('شكراً لاستخدامك CLiniCO. نتمنى لك الشفاء العاجل!');
//         setTimeout(() => {
//             chatBox.style.display = 'none';
//             // إعادة تعيين المحادثة
//             chatMessages.innerHTML = '';
//             chatStage = 0;
//             userName = '';
//             userAge = '';
//             userCondition = '';
//             userChoice = '';
//             userGovernorate = '';
//         }, 2000);
//     }

//     function addBotMessage(text) {
//         const messageDiv = document.createElement('div');
//         messageDiv.className = 'message bot-message';
//         messageDiv.innerHTML = `
//             <div class="message-content">${text}</div>
//             <div class="message-time">${getCurrentTime()}</div>
//         `;
//         chatMessages.appendChild(messageDiv);
//         chatMessages.scrollTop = chatMessages.scrollHeight;
//     }

//     function addUserMessage(text) {
//         const messageDiv = document.createElement('div');
//         messageDiv.className = 'message user-message';
//         messageDiv.innerHTML = `
//             <div class="message-content">${text}</div>
//             <div class="message-time">${getCurrentTime()}</div>
//         `;
//         chatMessages.appendChild(messageDiv);
//         chatMessages.scrollTop = chatMessages.scrollHeight;
//     }

//     function getCurrentTime() {
//         const now = new Date();
//         return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
//     }

//     // Accordion functionality
//     document.querySelectorAll('.accordion-question').forEach(question => {
//         question.addEventListener('click', () => {
//             const item = question.parentElement;
//             const isActive = item.classList.contains('active');
            
//             // Close all items first
//             document.querySelectorAll('.accordion-item').forEach(otherItem => {
//                 otherItem.classList.remove('active');
//             });
            
//             // Open current item if it was closed
//             if (!isActive) {
//                 item.classList.add('active');
//             }
//         });
//     });

//     // جعل الدوال متاحة عالمياً لاستخدامها في الأزرار
//     window.selectCondition = selectCondition;
//     window.selectPreference = selectPreference;
//     window.selectGovernorate = selectGovernorate;
//     window.endChat = endChat;
//     // Specialties carousel controls
// // Specialties Animation on Scroll
// const specialtyCards = document.querySelectorAll('.specialty-card');

// function checkScroll() {
// specialtyCards.forEach(card => {
//     const cardTop = card.getBoundingClientRect().top;
//     const windowHeight = window.innerHeight;
    
//     if (cardTop < windowHeight - 100) {
//         card.style.opacity = '1';
//     }
// });
// }

// window.addEventListener('scroll', checkScroll);
// window.addEventListener('load', checkScroll);
// Chat functionality
const chatIcon = document.getElementById('chatIcon');
const chatBox = document.getElementById('chatBox');
const closeChat = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

// Conversation stages
let chatStage = 0;
let userName = '';
let userAge = '';
let userCondition = '';
let userChoice = '';
let userGovernorate = '';

// Lists of options
const conditions = [
    "Migraine", "Back Pain", "Abdominal Pain", "Fever", 
    "Cough", "Shortness of Breath", "Joint Pain", "Nausea", 
    "Dizziness", "General Fatigue", "Chest Pain", "Toothache"
];

const governoratess = [
    "Cairo", "Giza", "Alexandria", "Dakahlia", "Red Sea", 
    "Beheira", "Fayoum", "Gharbia", "Ismailia", "Monufia", 
    "Minya", "Qalyubia", "New Valley", "Suez", "Aswan", 
    "Assiut", "Beni Suef", "Port Said", "Damietta", "Sohag", 
    "North Sinai", "South Sinai", "Kafr El Sheikh", "Matrouh", "Qena", "Luxor"
];

// Open and close chat
chatIcon.addEventListener('click', () => {
    chatBox.style.display = chatBox.style.display === 'block' ? 'none' : 'block';
    if (chatBox.style.display === 'block' && chatStage === 0) {
        startChat();
    }
});

closeChat.addEventListener('click', () => {
    chatBox.style.display = 'none';
});

// Send message on Enter key press
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

sendButton.addEventListener('click', sendMessage);

function startChat() {
    addBotMessage('Welcome to CLiniCO! How can I assist you today?');
    setTimeout(() => {
        addBotMessage('What is your name?');
        chatStage = 1;
    }, 1000);
}

function sendMessage() {
    const message = userInput.value.trim();
    if (message === '') return;

    addUserMessage(message);
    userInput.value = '';

    // Process responses based on the conversation stage
    switch(chatStage) {
        case 1: // User name
            userName = message;
            addBotMessage(`Hello ${userName}! How old are you?`);
            chatStage = 2;
            break;
        case 2: // User age
            userAge = message;
            if (isNaN(userAge) || userAge < 1 || userAge > 120) {
                addBotMessage('Please enter a valid age between 1 and 120');
                return;
            }
            askAboutCondition();
            break;
        case 3: // Health condition
            userCondition = message;
            askAboutPreference();
            break;
        case 4: // User preference
            userChoice = message;
            askAboutGovernorate();
            break;
        case 5: // Governorate
            userGovernorate = message;
            provideRecommendation();
            break;
        case 6: // End of conversation
            if (message.toLowerCase() === 'end') {
                endChat();
            }
            break;
        default:
            addBotMessage('How can I assist you?');
    }
}

function askAboutCondition() {
    addBotMessage('What health issue are you experiencing?');
    
    let optionsHTML = '<div class="options-container">';
    conditions.forEach(condition => {
        optionsHTML += `<button class="option-button" onclick="selectCondition('${condition}')">${condition}</button>`;
    });
    optionsHTML += '</div>';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = `
        <div class="message-content">You can choose from the following list:</div>
        ${optionsHTML}
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatStage = 3;
}

function selectCondition(condition) {
    userCondition = condition;
    addUserMessage(condition);
    askAboutPreference();
}

function askAboutPreference() {
    addBotMessage('Would you prefer me to recommend:');
    
    let optionsHTML = `
        <div class="options-container">
            <button class="option-button" onclick="selectPreference('Hospital')">Hospital</button>
            <button class="option-button" onclick="selectPreference('Doctor')">Doctor and Clinic</button>
            <button class="option-button" onclick="selectPreference('Pharmacy')">Pharmacy</button>
        </div>
    `;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = `
        <div class="message-content">What do you prefer?</div>
        ${optionsHTML}
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatStage = 4;
}

function selectPreference(preference) {
    userChoice = preference;
    addUserMessage(preference);
    askAboutGovernorate();
}

function askAboutGovernorate() {
    addBotMessage('Which governorate do you live in?');
    
    let optionsHTML = '<div class="options-container">';
    governorates.forEach(gov => {
        optionsHTML += `<button class="option-button" onclick="selectGovernorate('${gov}')">${gov}</button>`;
    });
    optionsHTML += '</div>';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = `
        <div class="message-content">You can choose from the following list:</div>
        ${optionsHTML}
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatStage = 5;
}

function selectGovernorate(governorate) {
    userGovernorate = governorate;
    addUserMessage(governorate);
    provideRecommendation();
}

function provideRecommendation() {
    // In a real scenario, this would connect to a database or service for actual recommendations
    // For demo purposes, we'll provide a dummy recommendation
    
    let recommendation = '';
    if (userChoice === 'Hospital') {
        recommendation = `${userGovernorate} Specialized Hospital - Address: Downtown, ${userGovernorate}`;
    } else if (userChoice === 'Doctor') {
        recommendation = `Dr. Ahmed Mahmoud - ${userGovernorate} Clinic - Address: Republic Street, ${userGovernorate}`;
    } else {
        recommendation = `Al-Najah Pharmacy - Address: Freedom Street, ${userGovernorate}`;
    }
    
    addBotMessage(`Based on your choice, I recommend: ${recommendation}`);
    
    // Add calming tips
    setTimeout(() => {
        addBotMessage('Here are some tips to help you stay calm:');
        setTimeout(() => {
            addBotMessage('1- Get enough rest');
            setTimeout(() => {
                addBotMessage('2- Drink plenty of water');
                setTimeout(() => {
                    addBotMessage('3- Avoid stress and anxiety');
                    setTimeout(() => {
                        addBotMessage('4- If symptoms worsen, please consult a doctor immediately');
                        setTimeout(() => {
                            askForRating();
                        }, 1000);
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1500);
}

function askForRating() {
    addBotMessage('How would you rate your experience with the CLiniCO assistant?');
    
    const ratingDiv = document.createElement('div');
    ratingDiv.className = 'message bot-message';
    ratingDiv.innerHTML = `
        <div class="message-content">Click the stars to rate:</div>
        <div class="rating-container">
            <i class="fas fa-star rating-star" data-rating="1"></i>
            <i class="fas fa-star rating-star" data-rating="2"></i>
            <i class="fas fa-star rating-star" data-rating="3"></i>
            <i class="fas fa-star rating-star" data-rating="4"></i>
            <i class="fas fa-star rating-star" data-rating="5"></i>
        </div>
        <button class="end-chat-button" onclick="endChat()">End Chat</button>
    `;
    
    chatMessages.appendChild(ratingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Add event listeners for stars
    document.querySelectorAll('.rating-star').forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            document.querySelectorAll('.rating-star').forEach(s => {
                if (parseInt(s.getAttribute('data-rating')) <= rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            addUserMessage(`My rating: ${rating} stars`);
            setTimeout(() => {
                addBotMessage('Thank you for your rating! We hope we met your expectations.');
            }, 500);
        });
    });
    
    chatStage = 6;
}

function endChat() {
    addBotMessage('Thank you for using CLiniCO. Wishing you a speedy recovery!');
    setTimeout(() => {
        chatBox.style.display = 'none';
        // Reset the conversation
        chatMessages.innerHTML = '';
        chatStage = 0;
        userName = '';
        userAge = '';
        userCondition = '';
        userChoice = '';
        userGovernorate = '';
    }, 2000);
}

function addBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = `
        <div class="message-content">${text}</div>
        <div class="message-time">${getCurrentTime()}</div>
    `;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-content">${text}</div>
        <div class="message-time">${getCurrentTime()}</div>
    `;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getCurrentTime() {
    const now = new Date();
    return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
}

// Accordion functionality
document.querySelectorAll('.accordion-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all items first
        document.querySelectorAll('.accordion-item').forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // Open current item if it was closed
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Make functions globally available for use in buttons
window.selectCondition = selectCondition;
window.selectPreference = selectPreference;
window.selectGovernorate = selectGovernorate;
window.endChat = endChat;

// Specialties carousel controls
// Specialties Animation on Scroll
const specialtyCards = document.querySelectorAll('.specialty-card');

function checkScroll() {
    specialtyCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
        }
    });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
