/* ==================================================================
   ЛОГІКА ДЛЯ ГАЛЕРЕЇ (ЛАЙТБОКС) НА СТОРІНЦІ "ПРО НАС"
   ================================================================== */

// Чекаємо, поки сторінка завантажиться
document.addEventListener('DOMContentLoaded', () => {

    // Знаходимо сітку галереї
    const galleryGrid = document.querySelector('.space-grid');
    
    // Виконуємо код, тільки якщо ми на сторінці з галереєю
    if (galleryGrid) {
        
        // Знаходимо всі елементи лайтбоксу
        const lightboxOverlay = document.getElementById('lightbox-overlay');
        const lightboxImage = document.getElementById('lightbox-image');
        const closeButton = document.querySelector('.lightbox-close');
        const prevButton = document.querySelector('.lightbox-prev');
        const nextButton = document.querySelector('.lightbox-next');

        // Збираємо всі зображення з галереї в один масив (список)
        const galleryImages = document.querySelectorAll('.gallery-image');
        
        // Створюємо масив тільки з посиланнями (src) на картинки
        const imageUrls = [];
        galleryImages.forEach(img => {
            imageUrls.push(img.src);
        });

        // Змінна, яка буде пам'ятати, яке фото зараз активне
        let currentIndex = 0;

        // --- Функція: Відкрити лайтбокс ---
        function openLightbox(index) {
            currentIndex = index; // Запам'ятовуємо індекс
            // Встановлюємо потрібне фото у великий <img>
            lightboxImage.src = imageUrls[currentIndex]; 
            // Показуємо лайтбокс, додаючи клас
            lightboxOverlay.classList.add('active'); 
        }

        // --- Функція: Закрити лайтбокс ---
        function closeLightbox() {
            lightboxOverlay.classList.remove('active');
        }

        // --- Функція: Показати наступне фото ---
        function showNextImage() {
            currentIndex++; // Переходимо до наступного індексу
            // Якщо дійшли до кінця, повертаємось на початок
            if (currentIndex >= imageUrls.length) {
                currentIndex = 0;
            }
            lightboxImage.src = imageUrls[currentIndex]; // Оновлюємо фото
        }

        // --- Функція: Показати попереднє фото ---
        function showPrevImage() {
            currentIndex--; // Переходимо до попереднього індексу
            // Якщо ми на початку, переходимо в кінець
            if (currentIndex < 0) {
                currentIndex = imageUrls.length - 1;
            }
            lightboxImage.src = imageUrls[currentIndex]; // Оновлюємо фото
        }

        // --- Додаємо обробники подій (Завдання 6) ---

        // 1. Клік на будь-яке фото в галереї
        galleryImages.forEach((img, index) => {
            img.addEventListener('click', () => {
                openLightbox(index); // Відкриваємо лайтбокс з цим фото
            });
        });

        // 2. Клік на кнопку "Закрити" (хрестик)
        closeButton.addEventListener('click', closeLightbox);

        // 3. Клік на темний фон (оверлей)
        lightboxOverlay.addEventListener('click', (e) => {
            // Закриваємо, тільки якщо клік був на сам фон,
            // а не на кнопки чи картинку
            if (e.target === lightboxOverlay) {
                closeLightbox();
            }
        });

        // 4. Клік на стрілку "Вперед"
        nextButton.addEventListener('click', showNextImage);

        // 5. Клік на стрілку "Назад"
        prevButton.addEventListener('click', showPrevImage);
    }
});
/* ==================================================================
   ЛОГІКА ДЛЯ "ЛИПКОГО" ХЕДЕРА (STICKY HEADER)
   ================================================================== */

// Чекаємо, поки сторінка завантажиться
document.addEventListener('DOMContentLoaded', () => {

    // 1. Знаходимо наш хедер
    const header = document.querySelector('.header');

    // 2. Виконуємо код, тільки якщо хедер існує
    if (header) {
        
        // 3. Запам'ятовуємо, на якій висоті хедер "відстає" від верху
        //    (Якщо він з самого верху, це 0, але раптом ви додасте банер)
        const stickyPoint = header.offsetTop;

        // --- Функція, яка буде перевіряти прокрутку ---
        function checkSticky() {
            // 4. Перевіряємо поточну прокрутку вікна
            if (window.scrollY > stickyPoint) {
                // Якщо прокрутили нижче, ніж був хедер
                header.classList.add('sticky'); // Додаємо клас
            } else {
                // Якщо повернулися на самий верх
                header.classList.remove('sticky'); // Прибираємо клас
            }
        }

        // 5. Призначаємо "слухача події" на прокрутку (scroll)
        //    (Пункт 6 вашого завдання)
        window.addEventListener('scroll', checkSticky);
    }
});
/* ==================================================================
   ЛОГІКА ДЛЯ МОДАЛЬНОГО ВІКНА ЦІНИ (PRICING.HTML)
   ================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Знаходимо всі елементи для модального вікна ціни
    const priceButtons = document.querySelectorAll('.open-price-modal');
    const priceModalOverlay = document.getElementById('price-modal-overlay');
    
    // Перевіряємо, чи ми на сторінці, де є ці елементи
    if (priceButtons.length > 0 && priceModalOverlay) {
        
        // Знаходимо елементи всередині модального вікна
        const closeButton = priceModalOverlay.querySelector('.modal-close');
        const planNameElement = priceModalOverlay.querySelector('#modal-plan-name');
        const planPriceElement = priceModalOverlay.querySelector('#modal-plan-price');
        const purchaseForm = priceModalOverlay.querySelector('#purchase-form');

        // --- Функція: Відкрити модальне вікно ---
        function openPriceModal(name, price) {
            planNameElement.textContent = name;   // Вставляємо назву
            planPriceElement.textContent = price; // Вставляємо ціну
            priceModalOverlay.classList.add('active'); // Показуємо вікно
        }

        // --- Функція: Закрити модальне вікно ---
        function closePriceModal() {
            priceModalOverlay.classList.remove('active');
        }

        // 2. Додаємо "слухача" до КОЖНОЇ кнопки "Купити абонемент"
        priceButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                event.preventDefault(); // Зупиняємо перехід за посиланням
                
                // 3. Беремо дані прямо з data-атрибутів кнопки
                const planName = button.dataset.planName;
                const planPrice = button.dataset.planPrice;
                
                // 4. Викликаємо функцію і передаємо їй дані
                openPriceModal(planName, planPrice);
            });
        });

        // 5. Обробники закриття
        closeButton.addEventListener('click', closePriceModal);
        priceModalOverlay.addEventListener('click', (e) => {
            if (e.target === priceModalOverlay) {
                closePriceModal();
            }
        });

        // 6. Обробка відправки форми
        purchaseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const clientName = priceModalOverlay.querySelector('#purchase-name').value;
            alert(`Дякуємо, ${clientName}! Ваше замовлення прийнято. Очікуйте на дзвінок.`);
            closePriceModal();
            purchaseForm.reset();
        });
    }
});