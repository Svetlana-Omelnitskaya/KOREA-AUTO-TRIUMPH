document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Burger Menu//
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mainNav.classList.toggle('open');
            burgerBtn.classList.toggle('active');
        });

        mainNav.querySelectorAll('a, .open-modal-btn').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                burgerBtn.classList.remove('active');
            });
        });

        // Закрытие меню при клике в любом месте вне меню и кнопки бургера
        document.addEventListener('click', (e) => {
            if (mainNav.classList.contains('open') &&
                !mainNav.contains(e.target) &&
                !burgerBtn.contains(e.target)) {
                mainNav.classList.remove('open');
                burgerBtn.classList.remove('active');
            }
        });
    }

    // 2. Плавная смена автомобилей в Hero //
    const dots = document.querySelectorAll('.hero__dots .dot');
    const heroCars = document.querySelectorAll('.hero__car');

    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        if (index === currentSlide && heroCars[index]?.classList.contains('active')) return;

        dots.forEach(d => d.classList.remove('active'));
        heroCars.forEach(car => car.classList.remove('prev'));

        if (heroCars[currentSlide]) {
            heroCars[currentSlide].classList.remove('active');
            heroCars[currentSlide].classList.add('prev');
        }

        if (dots[index]) dots[index].classList.add('active');
        if (heroCars[index]) {
            heroCars[index].classList.remove('prev');
            heroCars[index].classList.add('active');
        }

        currentSlide = index;
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % heroCars.length;
        goToSlide(nextIndex);
    }

    function startSlider() {
        if (window.innerWidth <= 800) return;
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlider() {
        clearInterval(slideInterval);
    }

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            goToSlide(idx);
            stopSlider();
            startSlider();
        });
    });

    if (heroCars.length > 0) {
        startSlider();
    }

    // 4. Testimonials Slider//
        const reviews = [
        {
            source: 'instagram',
            score: '5.0',
            author: 'Олег Кузнецов',
            city: 'г. Гомель',
            text: 'Добрый день, хочу поблагодарить за авто. Напомню, брал BMW 320i в M пакете. Честно говоря, переживал из-за оплаты и доставки, но зря, каждый шаг сопровождали отчётами в директ и ТГ. Машина шикарная, приехала за 28 дней без единой царапины.',
            date: '10.11.2026'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Ольга Тихонова',
            city: 'г. Могилёв',
            text: 'Первый раз заказывала автомобиль из-за границы, если честно, было сильно переживательно) Спасибо Алексею за человеческое отношение и готовность спокойно объяснить любой нюанс по телефону. Машина приехала за 27 дней без неприятных сюрпризов. Теперь одной головной болью меньше)',
            date: '01.11.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Андрей Власов',
            city: 'г. Минск',
            text: 'Ребята, здравствуйте. С удовольствием оставляю отзыв, спасибо за мой BMW X3 20i xDrive M Sport. Вчера уже поставил на учёт, можно выдохнуть) Всё прошло отлично! Отдельное спасибо Юрию за видео с осмотра и терпение на каждом этапе, машина просто в состоянии новой.',
            date: '28.10.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Игорь Борисов',
            city: 'г. Могилёв',
            text: 'Привет) Считаю нужным вам написать, спасибо ещё раз за гибридный Nissan X-Trail e-POWER. Расход по городу радует каждый день, едет очень мягко и тихо. Спасибо, что подробно объяснили все нюансы по гибриду ещё до покупки и быстро организовали доставку.',
            date: '20.10.2026'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Павел Зайцев',
            city: 'г. Минск',
            text: 'Спасибо ребятам Korea Auto Triumph. Согласовали бюджет, через несколько дней выкупили Audi A6, а спустя 29 дней я уже ставил её на номера. Удобно, что ребята заботятся и присылают отчёты в мессенджер и не нужно самому ни о чём переживать.',
            date: '12.10.2026'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Алексей Ковалёв',
            city: 'г. Минск',
            text: 'Заказывал Genesis G80. Долго присматривался к разным вариантам и в итоге обратился сюда. Сопровождал сделку Юрий, присылал фото и видео после каждого этапа. Итоговая сумма совпала с договором, а машина пришла за 27 дней в отличном состоянии.',
            date: '03.10.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Кирилл Самойлов',
            city: 'г. Минск',
            text: 'Пишу сказать спасибо за BMW X6 M Sport 40i. Долго сомневался через кого заказать, но по итогу ни разу не пожалел. По бюджету уложились ровно в ту сумму, которую посчитали в первый день, а комплектация оказалась даже богаче, чем я рассчитывал.',
            date: '27.09.2026'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Елена Савицкая',
            city: 'г. Минск',
            text: 'Хотела именно белый Hyundai Tucson 2022 года в хорошей комплектации. Заявку оставила в начале месяца, а через 4 недели уже забирала ключи. Качественная работа у ребят, взяли на себя всю ответственность. Также порадовало, что бюджет зафиксировали на старте и ничего не пришлось доплачивать сверху.',
            date: '16.09.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Марина Орлова',
            city: 'г. Гродно',
            text: 'Добрый день. Забрали вчера свой новый Geely Monjaro с автовоза, эмоции до сих пор переполняют. Спасибо Алексею за заботу, что помог выбрать именно этот цвет салона и постоянно скидывал фото с границы. Будем советовать вашу страницу знакомым.',
            date: '01.09.2026'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Дмитрий Морозов',
            city: 'г. Брест',
            text: 'Пригнали через ребят Korea Auto Triumph Kia Sorento. Перед выкупом специалист на месте снял подробный видеообзор с замером кузова толщиномером и проверкой двигателя. Когда загнал машину на знакомое СТО в Бресте, мастера подтвердили, что состояние полностью соответствует видео.',
            date: '10.08.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Вадим Ткаченко',
            city: 'г. Брест',
            text: 'Приветствую. Откатал первую тысячу километров на Kia Sorento 2024 года, который вы мне пригнали. Специально заезжал к дилеру на диагностику, подтвердили родной пробег и идеальное состояние по технике. Приятно было иметь с вами дело.',
            date: '02.08.2026'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Ангелина Романова',
            city: 'г. Гродно',
            text: 'Покупали сразу два автомобиля, себе и родителям. Всё прошло спокойно и без лишней суеты. Отдельная благодарность Алексею за терпение, дельные советы при сравнении комплектаций и подсказки по документам при постановке на учёт.',
            date: '20.07.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Роман Громов',
            city: 'г. Минск',
            text: 'Заказывал у вас Toyota Camry TRD XV. Машина огонь, внимание на дорогах собирает невероятное. Большое спасибо всей команде за то, что оперативно выкупили вариант до того, как его забрали другие, и аккуратно доставили до Минска.',
            date: '12.07.2026'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Максим Денисов',
            city: 'г. Гомель',
            text: 'Обратился по рекомендации коллеги, который брал здесь машину полгода назад. Понравился спокойный подход: все платежи расписали на первой встрече, ничего не навязывали. Доставка заняла 29 дней.',
            date: '01.07.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Светлана Миронова',
            city: 'г. Витебск',
            text: 'Здравствуйте. Хочу оставить небольшой отзыв про наш Hyundai Palisade 2024 года. Ездили на выходных всей семьёй за город, места вагон, комфорт на высоте. Спасибо Юрию за честный подбор и помощь с оформлением всех документов при получении.',
            date: '28.06.2026'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Ирина Белова',
            city: 'г. Витебск',
            text: 'Искала живой Kia Sportage в свой бюджет. Посмотрели несколько вариантов, от одного с крашеным крылом меня вовремя отговорили после диагностики. В итоге выбрали отличный экземпляр с родным пробегом, езжу третий месяц и очень довольна.',
            date: '04.06.2026'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Сергей Кравцов',
            city: 'г. Минск',
            text: 'Брал BMW 5 серии в кузове G30. Больше всего переживал за логистику, но ребята держали в курсе на каждом отрезке пути, скидывали фото с погрузки и границы. По цене и оснащению вышло заметно интереснее, чем искать на местном рынке.',
            date: '19.04.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Юлия Полякова',
            city: 'г. Минск',
            text: 'Ребята, спасибо огромное за мой Kia Sportage 2023 года. Искала именно с таким небольшим пробегом и в светлом салоне, у нас в продаже таких живых вариантов просто не было. Алексей, вам отдельная благодарность за постоянную связь.',
            date: '29.03.2026'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Артём Жуков',
            city: 'г. Минск',
            text: 'Подбирали Hyundai Palisade для большой семьи. Перебрали больше десятка предложений, пока не нашли ухоженный вариант с пробегом 38 тысяч километров и чистой страховой историей. Таможню и ЭПТС помогли закрыть за пару дней.',
            date: '14.02.2026'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Наталья Климова',
            city: 'г. Барановичи',
            text: 'Полгода смотрела Kia K5 у нас, но попадались либо битые после аукционов, либо со скрученными пробегами. Здесь за три дня нашли достойный вариант с прозрачной историей обслуживания. Машина чистая, ухоженная, в салоне запах нового авто.',
            date: '09.01.2026'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Константин Беляев',
            city: 'г. Минск',
            text: 'Добрый вечер. Забирал у вас недавно Geely Atlas. Всё прошло максимально спокойно и прозрачно, цена в договоре не поменялась ни на рубль. Удачи вашей команде и побольше благодарных клиентов.',
            date: '22.11.2025'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Виктория Соколова',
            city: 'г. Борисов',
            text: 'Заказывала Hyundai Santa Fe. Очень ценю, что расчёт стоимости под ключ оказался точным и не вырос по дороге из-за каких-нибудь скрытых комиссий. Сервис организован грамотно, смело рекомендую знакомым.',
            date: '27.10.2025'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Евгений Мельников',
            city: 'г. Солигорск',
            text: 'Пригоняли Mercedes E-Class. На выездном осмотре специалист заметил мелкую притёртость на заднем бампере, которую не было видно на фото продавца, и за счёт этого удалось сторговать хорошую скидку. Приятно, когда проверяют как для себя.',
            date: '12.09.2025'
        },
        {
            source: 'instagram',
            score: '5.0',
            author: 'Станислав Руденко',
            city: 'г. Минск',
            text: 'Пишу с благодарностью за BMW X5. Выбирали из четырёх машин, на двух при осмотре нашли окрасы и вовремя от них отказались. В итоге взяли идеальный экземпляр, который на СТО в Минске похвалили даже мастера. Рекомендую от души.',
            date: '21.08.2025'
        },
        {
            source: 'yandex',
            score: '5.0',
            author: 'Татьяна Воробьёва',
            city: 'г. Минск',
            text: 'Выбирали компактный кроссовер на каждый день, в итоге остановились на Kia Seltos. Юрий помог быстро сравнить несколько комплектаций и организовал доставку прямо до дома. Машина приехала в идеальном техническом состоянии.',
            date: '29.07.2025'
        },
        {
            source: 'google',
            score: '5.0',
            author: 'Денис Лебедев',
            city: 'г. Лида',
            text: 'Сотрудничеством остался доволен. Помогли уложиться в заданный бюджет и подобрать Volkswagen Tiguan с минимальным пробегом и одним владельцем. Доставка заняла 30 дней, весь пакет документов подготовили без единой ошибки.',
            date: '19.06.2025'
        }

    ];

    const reviewsTrack = document.getElementById('reviewsTrack');
    const starSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="#193263"><path d="M11.12 2.55a1 1 0 0 1 1.76 0l2.46 4.65a1 1 0 0 0 .74.52l5.18.9a1 1 0 0 1 .55 1.69l-3.66 3.77a1 1 0 0 0-.28.86l.75 5.2a1 1 0 0 1-1.44 1.04l-4.72-2.32a1 1 0 0 0-.88 0l-4.72 2.32a1 1 0 0 1-1.44-1.04l.75-5.2a1 1 0 0 0-.28-.86L2.2 10.31a1 1 0 0 1 .55-1.69l5.18-.9a1 1 0 0 0 .74-.52l2.45-4.65z"/></svg>`;
    const fiveStarsHtml = starSvg.repeat(5);

    const sourceMeta = {
        yandex: {
            label: 'Яндекс Карты',
            watermark: 'Я',
            icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="#fc3f1d"><path d="M13.62 21V13.8h-.74L9.28 21H6.5l4.02-7.68C8.32 12.64 7.1 10.94 7.1 8.44 7.1 4.86 9.56 3 13.42 3h2.98v18h-2.78zm0-15.72h-.46c-2.26 0-3.38 1.08-3.38 3.22 0 2.2 1.12 3.16 3.38 3.16h.46V5.28z"/></svg>`
        },
        google: {
            label: 'Google Maps',
            watermark: 'G',
            icon: `<svg width="26" height="26" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`
        },
        instagram: {
            label: 'Instagram',
            watermark: 'IG',
            icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f09433"/><stop offset="25%" stop-color="#e6683c"/><stop offset="50%" stop-color="#dc2743"/><stop offset="75%" stop-color="#cc2366"/><stop offset="100%" stop-color="#bc1888"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="5.5" stroke="url(#igGrad)" stroke-width="2.3"/><circle cx="12" cy="12" r="4.3" stroke="url(#igGrad)" stroke-width="2.3"/><circle cx="17.5" cy="6.5" r="1.4" fill="url(#igGrad)"/></svg>`
        }
    };

    if (reviewsTrack) {
        reviewsTrack.innerHTML = reviews.map(item => {
            const meta = sourceMeta[item.source] || sourceMeta.yandex;
            return `
                <article class="review-card">
                    <span class="review-card__watermark" aria-hidden="true">${meta.watermark}</span>
                    <div class="review-card__source-icon review-card__source-icon--${item.source}" title="${meta.label}">
                        ${meta.icon}
                    </div>
                    <div class="review-card__rating">
                        <span class="review-card__stars" aria-label="Оценка 5 из 5">${fiveStarsHtml}</span>
                        <span class="review-card__score">5</span>
                    </div>
                    <h3 class="review-card__author">${item.author}</h3>
                    <div class="review-card__city">${item.city}</div>
                    <p class="review-card__text">${item.text}</p>
                    <time class="review-card__date">${item.date}</time>
                </article>
            `;
        }).join('');

        const prevBtn = document.getElementById('reviewsPrev');
        const nextBtn = document.getElementById('reviewsNext');

        const updateArrowsState = () => {
            const maxScroll = reviewsTrack.scrollWidth - reviewsTrack.clientWidth;
            if (prevBtn) {
                prevBtn.classList.toggle('is-disabled', reviewsTrack.scrollLeft <= 8);
            }
            if (nextBtn) {
                nextBtn.classList.toggle('is-disabled', reviewsTrack.scrollLeft >= maxScroll - 8);
            }
        };

        const getScrollStep = () => {
            const firstCard = reviewsTrack.querySelector('.review-card');
            return firstCard ? firstCard.offsetWidth + 22 : 320;
        };

        prevBtn?.addEventListener('click', () => {
            reviewsTrack.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });

        nextBtn?.addEventListener('click', () => {
            reviewsTrack.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
        });

        const reviewsDotsContainer = document.getElementById('reviewsDots');
        const reviewCards = reviewsTrack.querySelectorAll('.review-card');

        if (reviewsDotsContainer && reviewCards.length) {
            reviewsDotsContainer.innerHTML = Array.from(reviewCards)
                .map((_, idx) => `<button type="button" class="reviews-dot${idx === 0 ? ' active' : ''}" aria-label="Отзыв ${idx + 1}"></button>`)
                .join('');

            const reviewDots = reviewsDotsContainer.querySelectorAll('.reviews-dot');

            reviewsTrack.addEventListener('scroll', () => {
                updateArrowsState();

                const scrollLeft = reviewsTrack.scrollLeft;
                let closestIdx = 0;
                let minDiff = Infinity;

                reviewCards.forEach((card, idx) => {
                    const diff = Math.abs(card.offsetLeft - reviewsTrack.offsetLeft - scrollLeft);
                    if (diff < minDiff) {
                        minDiff = diff;
                        closestIdx = idx;
                    }
                });

                reviewDots.forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === closestIdx);
                });
            }, { passive: true });

            reviewDots.forEach((dot, idx) => {
                dot.addEventListener('click', () => {
                    const targetCard = reviewCards[idx];
                    if (targetCard) {
                        reviewsTrack.scrollTo({
                            left: targetCard.offsetLeft - reviewsTrack.offsetLeft,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        } else {
            reviewsTrack.addEventListener('scroll', updateArrowsState, { passive: true });
        }

        window.addEventListener('resize', updateArrowsState);
        updateArrowsState();
    }

    const bynSymbolSvg = '<span class="byn-sign" title="Белорусский рубль"><svg viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 2H14.5V4.6H6V8.4H11.2C14.1 8.4 16 10.1 16 13.1C16 16.2 14.1 18 11 18H3V2ZM6 15.4H10.7C12.2 15.4 13.1 14.6 13.1 13.1C13.1 11.7 12.2 10.9 10.7 10.9H6V15.4Z" fill="currentColor"/><rect x="1" y="9.1" width="10.5" height="2" fill="currentColor"/></svg></span>';

    const rates = {
        USD: 2.9943,
        EUR: 3.2913
    };

    // 5. Popular Cars Carousel (Рендер карточек + стрелки на ПК + свайп-слайдер на <= 1024px)//
    const carsGrid = document.getElementById('carsGrid');
    const carsPrevBtn = document.getElementById('carsPrev');
    const carsNextBtn = document.getElementById('carsNext');
    const carsDotsContainer = document.getElementById('carsDots');
    
    const popularCars = [
        {
            title: 'BMW M850i xDrive',
            year: '2025',
            priceUsd: '$87 000',
            origin: 'из Кореи',
            fuel: 'Бензин',
            volume: '4 395 см³',
            mileage: '12 000 км',
            drive: 'Полный',
            power: '530 л.с.',
            badge: 'Доступна к заказу',
            img: 'img/car-bmwM850i.webp',
            images: [
                'img/car-bmwM850i.webp',
                'img/car-1.webp',
                'img/car-2.webp',
                'img/car-3.webp',
                'img/car-4.webp',
                'img/car-5.webp',
                'img/car-6.webp',
                'img/car-7.webp'
            ]
        },
        {
            title: 'Hyundai Palisade',
            year: '2022',
            priceUsd: '$28 950',
            origin: 'из Кореи',
            img: 'img/car-palisade.webp',
            fuel: 'Дизель',
            volume: '2 200 см³',
            mileage: '45 500 км',
            drive: 'Полный',
            power: '202 л.с.'
        },
        {
            title: 'Hyundai Tucson',
            year: '2022',
            priceUsd: '$23 150',
            origin: 'из Кореи',
            img: 'img/car-tucson.webp',
            fuel: 'Гибрид',
            volume: '1 600 см³',
            mileage: '46 200 км',
            drive: 'Передний',
            power: '180 л.с.'
        },
        {
            title: 'BMW 5-series',
            year: '2024',
            priceUsd: '$46 500',
            origin: 'из Кореи',
            img: 'img/car-bmw5.webp',
            fuel: 'Дизель',
            volume: '2 000 см³',
            mileage: '21 340 км',
            drive: 'Задний',
            power: '197 л.с.'
        },
        {
            title: 'BMW 3-series',
            year: '2022',
            priceUsd: '$31 500',
            origin: 'из Кореи',
            img: 'img/car-bmw3.webp',
            fuel: 'Бензин',
            volume: '2 000 см³',
            mileage: '37 560 км',
            drive: 'Задний',
            power: '184 л.с.'
        },
        {
            title: 'Hyundai Santa Fe',
            year: '2023',
            priceUsd: '$27 950',
            origin: 'из Кореи',
            img: 'img/car-santafe.webp',
            fuel: 'Дизель',
            volume: '2 200 см³',
            mileage: '31 470 км',
            drive: 'Полный',
            power: '202 л.с.'
        },
        {
            title: 'Genesis GV80',
            year: '2022',
            priceUsd: '$24 720',
            origin: 'из Кореи',
            img: 'img/car-genesis.webp',
            fuel: 'Бензин',
            volume: '2 500 см³',
            mileage: '35 230 км',
            drive: 'Полный',
            power: '304 л.с.'
        },
        {
            title: 'BMW X5',
            year: '2024',
            priceUsd: '$55 050',
            origin: 'из Кореи',
            img: 'img/car-bmwx5.webp',
            fuel: 'Бензин',
            volume: '3 000 см³',
            mileage: '22 700 км',
            drive: 'Полный',
            power: '381 л.с.'
        },
        {
            title: 'BMW X6',
            year: '2024',
            priceUsd: '$80 020',
            origin: 'из Кореи',
            img: 'img/car-bmwx6.webp',
            fuel: 'Бензин',
            volume: '3 000 см³',
            mileage: '25 100 км',
            drive: 'Полный',
            power: '381 л.с.'
        },
        {
            title: 'Kia Carnival',
            year: '2023',
            priceUsd: '$27 410',
            origin: 'из Кореи',
            img: 'img/car-carnival.webp',
            fuel: 'Дизель',
            volume: '2 200 см³',
            mileage: '35 460 км',
            drive: 'Передний',
            power: '202 л.с.'
        },
        {
            title: 'Kia Mohave',
            year: '2021',
            priceUsd: '$26 800',
            origin: 'из Кореи',
            img: 'img/car-mohave.webp',
            fuel: 'Дизель',
            volume: '3 000 см³',
            mileage: '48 200 км',
            drive: 'Полный',
            power: '260 л.с.'
        },
        {
            title: 'Kia Sorento',
            year: '2023',
            priceUsd: '$27 100',
            origin: 'из Кореи',
            img: 'img/car-sorento.webp',
            fuel: 'Дизель',
            volume: '2 200 см³',
            mileage: '31 840 км',
            drive: 'Полный',
            power: '202 л.с.'
        },
        {
            title: 'Mercedes-Benz GLE-Class',
            year: '2024',
            priceUsd: '$87 080',
            origin: 'из Кореи',
            img: 'img/car-gle.webp',
            fuel: 'Бензин',
            volume: '2 000 см³',
            mileage: '15 100 км',
            drive: 'Полный',
            power: '258 л.с.'
        },
        {
            title: 'Mercedes-Benz GLC-Class',
            year: '2024',
            priceUsd: '$23 110',
            origin: 'из Кореи',
            img: 'img/car-glc.webp',
            fuel: 'Бензин',
            volume: '2 000 см³',
            mileage: '18 460 км',
            drive: 'Полный',
            power: '258 л.с.'
        }

    ];

    const specIcons = {
        fuel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M2 22h14"/><path d="M15 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V9l-3-3"/><path d="M6 9h6"/></svg>`,
        volume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="10" rx="2"/><path d="M7 8V5h10v3"/><path d="M1 12h2"/><path d="M21 12h2"/><path d="M9 13h6"/></svg>`,
        mileage: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l3.5-3.5"/><path d="M7 15h10"/></svg>`,
        drive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M7 8.5v7"/><path d="M17 8.5v7"/><path d="M7 12h10"/></svg>`,
        power: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
    };
    
    if (carsGrid) {
        carsGrid.innerHTML = popularCars.map(car => {
            const rawUsd = parseFloat(car.priceUsd.replace(/\D/g, '')) || 0;
            const calcByn = Math.round(rawUsd * rates.USD);
            const hasGallery = Array.isArray(car.images) && car.images.length > 1;
            const badgeHtml = car.badge
                ? `<span class="car-card__badge"><span class="car-card__badge-dot"></span>${car.badge}</span>`
                : '';

            const mediaHtml = hasGallery
                ? `
                    <div class="car-card__img-wrap">
                        ${badgeHtml}
                        <div class="car-gallery-track">
                            ${car.images.map(src => `<div class="car-gallery-slide" style="background-image: url('${src}')"></div>`).join('')}
                        </div>
                        <button type="button" class="car-gallery-arrow car-gallery-arrow--prev" aria-label="Предыдущее фото">&#8249;</button>
                        <button type="button" class="car-gallery-arrow car-gallery-arrow--next" aria-label="Следующее фото">&#8250;</button>
                        <div class="car-gallery-dots">
                            ${car.images.map((_, i) => `<span class="car-gallery-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}
                        </div>
                    </div>
                `
                : `
                    <div class="car-card__img-wrap" style="background-image: url('${car.img}')">
                        ${badgeHtml}
                    </div>
                `;

            return `
            <article class="car-card open-modal-btn" data-car="${car.title} (${car.year})">
                ${mediaHtml}
                <div class="car-card__body">
                    <div class="car-card__top-row">
                        <h3 class="car-card__title">${car.title}</h3>
                        <span class="car-card__year">${car.year}</span>
                    </div>
                    <div class="car-card__price-row">
                        <div class="car-card__prices-inline">
                            <span class="car-card__price-byn" data-usd="${rawUsd}">${calcByn.toLocaleString('ru-RU')} ${bynSymbolSvg}</span>
                            <button type="button" class="car-card__conv-btn" data-open-converter="${calcByn}" title="Пересчитать в USD / EUR по курсу НБРБ">⇄</button>
                        </div>
                        <span class="car-card__origin">${car.origin}</span>
                    </div>
                    <div class="car-card__specs">
                        <div class="car-card__specs-row">
                            <span class="car-spec-item">${specIcons.fuel}${car.fuel}</span>
                            <span class="car-spec-item">${specIcons.volume}${car.volume}</span>
                            <span class="car-spec-item">${specIcons.mileage}${car.mileage}</span>
                        </div>
                        <div class="car-card__specs-row">
                            <span class="car-spec-item">${specIcons.drive}${car.drive}</span>
                            <span class="car-spec-item">${specIcons.power}${car.power}</span>
                        </div>
                    </div>
                </div>
            </article>
        `;
        }).join('');

        // Логика внутреннего фото-слайдера (стрелки на ПК + синхронизация точек при свайпе пальцем)
        carsGrid.querySelectorAll('.car-gallery-track').forEach(track => {
            const wrap = track.closest('.car-card__img-wrap');
            const dots = wrap.querySelectorAll('.car-gallery-dot');
            const prevBtn = wrap.querySelector('.car-gallery-arrow--prev');
            const nextBtn = wrap.querySelector('.car-gallery-arrow--next');

            prevBtn?.addEventListener('click', (e) => {
                e.stopPropagation();
                track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
            });

            nextBtn?.addEventListener('click', (e) => {
                e.stopPropagation();
                track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
            });

            track.addEventListener('scroll', () => {
                if (!track.clientWidth) return;
                const idx = Math.round(track.scrollLeft / track.clientWidth);
                dots.forEach((d, i) => d.classList.toggle('active', i === idx));
            }, { passive: true });
        });

        const carCards = Array.from(carsGrid.children);
        let carOffset = 0;

        let carDots = [];
        if (carsDotsContainer && carCards.length) {
            carsDotsContainer.innerHTML = carCards
                .map((_, idx) => `<button type="button" class="cars-dot${idx === 0 ? ' active' : ''}" aria-label="Автомобиль ${idx + 1}"></button>`)
                .join('');
            carDots = Array.from(carsDotsContainer.querySelectorAll('.cars-dot'));

            carsGrid.addEventListener('scroll', () => {
                if (window.innerWidth > 1024) return;
                const scrollLeft = carsGrid.scrollLeft;
                let closestIdx = 0;
                let minDiff = Infinity;

                carCards.forEach((card, idx) => {
                    const diff = Math.abs(card.offsetLeft - carsGrid.offsetLeft - scrollLeft);
                    if (diff < minDiff) {
                        minDiff = diff;
                        closestIdx = idx;
                    }
                });

                carDots.forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === closestIdx);
                });
            }, { passive: true });

            carDots.forEach((dot, idx) => {
                dot.addEventListener('click', () => {
                    const targetCard = carCards[idx];
                    if (targetCard) {
                        carsGrid.scrollTo({
                            left: targetCard.offsetLeft - carsGrid.offsetLeft,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        const updateCarsSlider = () => {
            if (window.innerWidth <= 1024) {
                carCards.forEach(card => {
                    card.style.display = '';
                });
                return;
            }

            const visibleCount = window.innerWidth <= 1200 ? 3 : 4;
            const maxOffset = Math.max(0, carCards.length - visibleCount);

            if (carOffset > maxOffset) carOffset = maxOffset;
            if (carOffset < 0) carOffset = 0;

            carCards.forEach((card, idx) => {
                const isVisible = idx >= carOffset && idx < carOffset + visibleCount;
                card.style.display = isVisible ? '' : 'none';

                if (isVisible) {
                    card.classList.add('is-revealed');
                    card.dataset.shownDown = '1';
                }
            });

            if (carsPrevBtn) carsPrevBtn.classList.toggle('is-disabled', carOffset === 0);
            if (carsNextBtn) carsNextBtn.classList.toggle('is-disabled', carOffset >= maxOffset);
        };

        carsNextBtn?.addEventListener('click', () => {
            const visibleCount = window.innerWidth <= 1200 ? 3 : 4;
            const maxOffset = Math.max(0, carCards.length - visibleCount);
            if (carOffset < maxOffset) {
                carOffset++;
                updateCarsSlider();
            }
        });

        carsPrevBtn?.addEventListener('click', () => {
            if (carOffset > 0) {
                carOffset--;
                updateCarsSlider();
            }
        });

        window.addEventListener('resize', updateCarsSlider);
        updateCarsSlider();
    }

    // 6. Modal Logic//
    const modal = document.getElementById('requestModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalCarInfo = document.getElementById('modalCarInfo');
    const leadForm = document.getElementById('leadForm');
    const modalTitle = modal?.querySelector('.modal__title');
    const instagramField = document.getElementById('instagramField');
    const instagramInput = document.getElementById('instagramInput');

    let successBox = document.getElementById('modalSuccessBox');
    if (!successBox && leadForm) {
        successBox = document.createElement('div');
        successBox.id = 'modalSuccessBox';
        successBox.style.display = 'none';
        successBox.style.textAlign = 'center';
        successBox.style.padding = '16px 0 8px';
        leadForm.parentNode.appendChild(successBox);
    }

    function openModal(customText) {
        if (leadForm) leadForm.style.display = 'flex';
        if (modalTitle) modalTitle.style.display = 'block';
        if (modalCarInfo) {
            modalCarInfo.style.display = 'block';
            modalCarInfo.textContent = customText || 'Заполните форму, и наш менеджер свяжется с вами в течение 15 минут.';
        }
        if (instagramField) instagramField.style.display = 'none';
        if (instagramInput) instagramInput.required = false;
        if (successBox) successBox.style.display = 'none';

        modal.classList.add('open');
    }

    function closeModal() {
        modal.classList.remove('open');
    }

    document.querySelectorAll('.open-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.closest('.car-card__conv-btn') || e.target.closest('.car-gallery-arrow')) return;
            const carName = btn.getAttribute('data-car');
            openModal(carName ? `Бронирование автомобиля: ${carName}` : null);
        });
    });

    closeModalBtn?.addEventListener('click', closeModal);
    modalOverlay?.addEventListener('click', closeModal);

    leadForm?.querySelectorAll('input[name="messenger"]').forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'Instagram' && radio.checked) {
                if (instagramField) instagramField.style.display = 'block';
                if (instagramInput) {
                    instagramInput.required = true;
                    instagramInput.focus();
                }
            } else {
                if (instagramField) instagramField.style.display = 'none';
                if (instagramInput) {
                    instagramInput.required = false;
                    instagramInput.value = '';
                }
            }
        });
    });

    // Гибкая скрытая маска телефона (появляется только при начале ввода) для всех форм
    function attachSmartPhoneMask(input) {
        if (!input) return;

        input.addEventListener('input', (e) => {
            let val = e.target.value;

            if (!val.trim()) {
                e.target.value = '';
                return;
            }

            // Если пользователь вводит другой международный код (+7, +48, +370 и т.д.)
            if (val.startsWith('+') && !val.startsWith('+375')) {
                e.target.value = '+' + val.slice(1).replace(/[^\d\s()-]/g, '').slice(0, 18);
                return;
            }

            let digits = val.replace(/\D/g, '');
            if (!digits) {
                e.target.value = '';
                return;
            }

            if (digits.startsWith('80')) {
                digits = '375' + digits.slice(2);
            } else if (!digits.startsWith('375')) {
                if (/^(29|33|44|25)/.test(digits)) {
                    digits = '375' + digits;
                } else if (digits.startsWith('7') && digits.length >= 10) {
                    e.target.value = '+' + digits.slice(0, 11);
                    return;
                } else {
                    digits = '375' + digits;
                }
            }

            let formatted = '+375';
            if (digits.length > 3) formatted += ' (' + digits.slice(3, 5);
            if (digits.length >= 5) formatted += ') ' + digits.slice(5, 8);
            if (digits.length >= 8) formatted += '-' + digits.slice(8, 10);
            if (digits.length >= 10) formatted += '-' + digits.slice(10, 12);
            e.target.value = formatted;
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && e.target.value.replace(/\D/g, '').length <= 3) {
                e.target.value = '';
            }
        });
    }

    // Подключаем скрытую маску к обеим формам
    const ctaForm = document.getElementById('ctaForm');
    attachSmartPhoneMask(leadForm?.querySelector('input[type="tel"], input[name="phone"]'));
    attachSmartPhoneMask(ctaForm?.querySelector('input[type="tel"], input[name="phone"]'));

    const TG_PROXY_URL = 'https://kat-tg-proxy.omelnitskayas.workers.dev';

    async function sendToTelegram(message) {
        const response = await fetch(TG_PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: message
            })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            throw new Error('Ошибка отправки заявки');
        }
    }

    // Отправка формы из модального окна
    leadForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = leadForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : 'Отправить заявку';

        const clientName = leadForm.querySelector('[name="name"]')?.value || 'Не указано';
        const clientPhone = leadForm.querySelector('[name="phone"]')?.value || 'Не указан';
        const clientCar = leadForm.querySelector('[name="car"]')?.value || '';
        const selectedMessenger = leadForm.querySelector('input[name="messenger"]:checked')?.value || 'Звонок';
        const instaNick = instagramInput?.value.trim() || '';
        const selectedContext = modalCarInfo ? modalCarInfo.textContent : '';

        let message = `🚗 <b>Новая заявка — Korea Auto Triumph</b>\n\n`;
        message += `👤 <b>Имя:</b> ${clientName.trim()}\n`;
        message += `📞 <b>Телефон:</b> ${clientPhone.trim()}\n`;
        message += `📲 <b>Способ связи:</b> ${selectedMessenger}\n`;

        if (selectedMessenger === 'Instagram' && instaNick) {
            const cleanNick = instaNick.startsWith('@') ? instaNick : '@' + instaNick;
            message += `📸 <b>Instagram:</b> ${cleanNick}\n`;
        }
        if (selectedContext.includes('Бронирование автомобиля:')) {
            message += `🚘 <b>Бронирование:</b> ${selectedContext.replace('Бронирование автомобиля: ', '').trim()}\n`;
        }
        if (clientCar.trim()) {
            message += `🚘 <b>Интересует:</b> ${clientCar.trim()}\n`;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
        }

        try {
            await sendToTelegram(message);
            leadForm.reset();

            leadForm.style.display = 'none';
            if (modalTitle) modalTitle.style.display = 'none';
            if (modalCarInfo) modalCarInfo.style.display = 'none';

            if (successBox) {
                successBox.innerHTML = `
                    <div style="width: 56px; height: 56px; border-radius: 50%; background: #dcfce7; color: #16a34a; font-size: 28px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">✓</div>
                    <h3 style="font-size: 22px; font-weight: 800; color: #0c2157; margin-bottom: 8px;">Заявка принята!</h3>
                    <p style="font-size: 14px; color: #6b7280; margin-bottom: 24px;">Спасибо! Менеджер свяжется с вами через <b>${selectedMessenger}</b> в течение 15 минут.</p>
                    <button type="button" class="btn btn--navy btn--full" id="closeSuccessBtn">ОК</button>
                `;
                successBox.style.display = 'block';
                document.getElementById('closeSuccessBtn')?.addEventListener('click', closeModal);
            }
        } catch (error) {
            alert('Не удалось отправить заявку. Пожалуйста, позвоните нам по номеру +375 (29) 329-24-31.');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        }
    });

    // Отправка формы из красного CTA-баннера
    ctaForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = ctaForm.querySelector('.cta-banner__submit');
        const originalBtnText = submitBtn ? submitBtn.textContent : 'Получить подборку';
        const clientName = ctaForm.querySelector('[name="name"]')?.value.trim() || 'Не указано';
        const clientPhone = ctaForm.querySelector('[name="phone"]')?.value.trim() || 'Не указан';

        let message = `🔥 <b>Заявка на подборку авто — Korea Auto Triumph</b>\n\n`;
        message += `👤 <b>Имя:</b> ${clientName}\n`;
        message += `📞 <b>Телефон:</b> ${clientPhone}\n`;

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
        }

        try {
            await sendToTelegram(message);
            ctaForm.reset();
            if (submitBtn) {
                submitBtn.textContent = 'Заявка отправлена ✓';
                setTimeout(() => {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                }, 3000);
            }
        } catch (error) {
            alert('Не удалось отправить заявку. Пожалуйста, позвоните нам по номеру +375 (29) 329-24-31.');
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        }
    });

    // 7. Зависимые списки (Марка -> Модель) и переход на Encar //
    const brandSelect = document.getElementById('brandSelect');
    const modelSelect = document.getElementById('modelSelect');
    const encarFilterForm = document.getElementById('encarFilterForm');

    // База марок, моделей и их официальных корейских названий на Encar
    const encarDatabase = {
        'Hyundai': {
            type: 'kor',
            maker: '현대',
            models: {
                'Santa Fe': '싼타페',
                'Palisade': '팰리세이드',
                'Tucson': '투싼',
                'Grandeur': '그랜저',
                'Sonata': '쏘나타',
                'Elantra (Avante)': '아반떼',
                'Staria': '스타리아',
                'Ioniq 5': '아이오닉5'
            }
        },
        'Kia': {
            type: 'kor',
            maker: '기아',
            models: {
                'Sorento': '쏘렌토',
                'Sportage': '스포티지',
                'Carnival': '카니발',
                'K5': 'K5',
                'K8': 'K8',
                'Mohave': '모하비',
                'Seltos': '셀토스',
                'EV6': 'EV6'
            }
        },
        'Genesis': {
            type: 'kor',
            maker: '제네시스',
            models: {
                'GV70': 'GV70',
                'GV80': 'GV80',
                'G80': 'G80',
                'G70': 'G70',
                'G90': 'G90'
            }
        },
        'KG Mobility': {
            type: 'kor',
            maker: 'KG모빌리티(쌍용)',
            models: {
                'Rexton': '렉스턴',
                'Torres': '토레스',
                'Korando': '코란도',
                'Tivoli': '티볼리'
            }
        },
        'Renault Korea': {
            type: 'kor',
            maker: '르노코리아(삼성)',
            models: {
                'QM6': 'QM6',
                'XM3': 'XM3',
                'SM6': 'SM6'
            }
        },
        'BMW': {
            type: 'for',
            maker: 'BMW',
            models: {
                '3 Series': '3시리즈',
                '5 Series': '5시리즈',
                '7 Series': '7시리즈',
                'X3': 'X3',
                'X4': 'X4',
                'X5': 'X5',
                'X6': 'X6',
                'X7': 'X7'
            }
        },
        'Mercedes-Benz': {
            type: 'for',
            maker: '벤츠',
            models: {
                'C-Class': 'C-클래스',
                'E-Class': 'E-클래스',
                'S-Class': 'S-클래스',
                'GLC': 'GLC-클래스',
                'GLE': 'GLE-클래스',
                'GLS': 'GLS-클래스'
            }
        },
        'Audi': {
            type: 'for',
            maker: '아우디',
            models: {
                'A4': 'A4',
                'A6': 'A6',
                'A7': 'A7',
                'Q5': 'Q5',
                'Q7': 'Q7',
                'Q8': 'Q8'
            }
        },
        'Volkswagen': {
            type: 'for',
            maker: '폭스바겐',
            models: {
                'Tiguan': '티구안',
                'Touareg': '투아렉',
                'Passat': '파사트',
                'Golf': '골프'
            }
        },
        'Volvo': {
            type: 'for',
            maker: '볼보',
            models: {
                'XC60': 'XC60',
                'XC90': 'XC90',
                'S90': 'S90',
                'V60': 'V60'
            }
        },
        'Lexus': {
            type: 'for',
            maker: '렉서스',
            models: {
                'ES': 'ES',
                'NX': 'NX',
                'RX': 'RX'
            }
        },
        'Toyota': {
            type: 'for',
            maker: '토요타',
            models: {
                'Camry': '캠리',
                'RAV4': 'RAV4',
                'Highlander': '하이랜더'
            }
        },
        'Porsche': {
            type: 'for',
            maker: '포르쉐',
            models: {
                'Cayenne': '카이엔',
                'Macan': '마칸',
                'Panamera': '파나메라'
            }
        }
    };

    if (brandSelect && modelSelect) {
        brandSelect.addEventListener('change', function () {
            const selectedBrand = this.value;
            modelSelect.innerHTML = '<option value="">Все модели</option>';

            if (selectedBrand && encarDatabase[selectedBrand]) {
                const modelsObj = encarDatabase[selectedBrand].models;
                Object.keys(modelsObj).forEach(modelName => {
                    const option = document.createElement('option');
                    option.value = modelName;
                    option.textContent = modelName;
                    modelSelect.appendChild(option);
                });
            }
        });
    }
    
    if (encarFilterForm) {
        encarFilterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const selectedBrand = brandSelect?.value;
            const selectedModel = modelSelect?.value;
            const selectedBudget = document.getElementById('budgetSelect')?.value;
            const brandData = encarDatabase[selectedBrand];

            const domain = ['https://', 'car.', 'encar.', 'com/list/car'].join('');

            // 1. Формируем прямой путь: /list/car/Марка/Модель
            let pathSegments = [];
            if (brandData) {
                pathSegments.push(encodeURIComponent(brandData.maker));
                if (selectedModel && brandData.models[selectedModel]) {
                    pathSegments.push(encodeURIComponent(brandData.models[selectedModel]));
                }
            }

            let targetUrl = pathSegments.length > 0
                ? `${domain}/${pathSegments.join('/')}`
                : domain;

            // 2. Если выбран бюджет, добавляем официальный параметр page=1&search=...
            if (selectedBudget) {
                const usd = parseInt(selectedBudget, 10);
                const maxPriceManWon = Math.round((usd * 1380) / 10000);
                const carTypeFlag = brandData && brandData.type === 'for' ? 'N' : 'Y';

                let conditions = ['Hidden.N'];

                if (brandData) {
                    let carPart = `Manufacturer.${brandData.maker}`;
                    if (selectedModel && brandData.models[selectedModel]) {
                        carPart += `._.(C.ModelGroup.${brandData.models[selectedModel]})`;
                    }
                    conditions.push(`(C.CarType.${carTypeFlag}._.(C.${carPart}))`);
                } else {
                    conditions.push(`CarType.${carTypeFlag}`);
                }
                
                conditions.push(`(Price.range(..${maxPriceManWon}))`);

                const searchPayload = JSON.stringify({
                    type: 'car',
                    action: `(And.${conditions.join('._.')})`,
                    toggle: {},
                    layer: '',
                    sort: 'ModifiedDate'
                });

                targetUrl += `?page=1&search=${encodeURIComponent(searchPayload)}`;
            }

            window.open(targetUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // 8. Эффект "парящей" шапки при скролле //
    const header = document.querySelector('.header');
    if (header) {
        let isScrolled = false;
        let scrollTicking = false;

        const updateHeaderScroll = () => {
            const y = window.scrollY;
            if (!isScrolled && y > 70) {
                isScrolled = true;
                header.classList.add('is-scrolled');
            } else if (isScrolled && y < 20) {
                isScrolled = false;
                header.classList.remove('is-scrolled');
            }
            scrollTicking = false;
        };

        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                window.requestAnimationFrame(updateHeaderScroll);
                scrollTicking = true;
            }
        }, { passive: true });
    }

    // 9. Анимация счётчиков над Hero (1 раз сверху вниз + 1 раз снизу вверх, далее фиксируются) //
    const statNumbers = document.querySelectorAll('.stat-pill__num');
    const statsContainer = document.querySelector('.hero-intro__stats');

    function resetStatCounters() {
        statNumbers.forEach(el => {
            if (el._rafId) cancelAnimationFrame(el._rafId);
            const suffix = el.getAttribute('data-suffix') || '';
            el.textContent = '0' + suffix;
        });
    }

    function runStatCounters() {
        statNumbers.forEach(el => {
            if (el._rafId) cancelAnimationFrame(el._rafId);

            const target = parseInt(el.getAttribute('data-target'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 1400;
            const startTime = performance.now();

            function updateCounter(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(easeOut * target);
                el.textContent = current + suffix;

                if (progress < 1) {
                    el._rafId = requestAnimationFrame(updateCounter);
                } else {
                    el._rafId = null;
                }
            }

            el._rafId = requestAnimationFrame(updateCounter);
        });
    }

    if (statNumbers.length > 0 && statsContainer) {
        if ('IntersectionObserver' in window) {
            let statsVisible = false;
            let statsPlays = 0; // Максимум 2 запуска: 1 вниз + 1 вверх

            const statsObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !statsVisible) {
                        statsVisible = true;
                        statsPlays += 1;
                        runStatCounters();

                        // После 2-го показа (вниз и обратно вверх) отключаем повторный сброс навсегда
                        if (statsPlays >= 2) {
                            observer.unobserve(statsContainer);
                        }
                    } else if (!entry.isIntersecting && statsVisible && statsPlays < 2) {
                        statsVisible = false;
                        resetStatCounters();
                    }
                });
            }, { threshold: 0.2 });

            statsObserver.observe(statsContainer);
        } else {
            runStatCounters();
        }
    }

    // 10. Мобильный свайп-слайдер карточек в секции "О нашей компании" //
    const aboutCardsContainer = document.querySelector('.about-banner__cards');
    const aboutDots = document.querySelectorAll('#aboutBannerDots .about-dot');

    if (aboutCardsContainer && aboutDots.length > 0) {
        const aboutCards = aboutCardsContainer.querySelectorAll('.about-glass-card');

        aboutCardsContainer.addEventListener('scroll', () => {
            const containerCenter = aboutCardsContainer.scrollLeft + aboutCardsContainer.offsetWidth / 2;
            let closestIndex = 0;
            let minDistance = Infinity;

            aboutCards.forEach((card, idx) => {
                const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                const distance = Math.abs(containerCenter - cardCenter);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIndex = idx;
                }
            });

            aboutDots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === closestIndex);
            });
        }, { passive: true });

        aboutDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                const targetCard = aboutCards[idx];
                if (targetCard) {
                    aboutCardsContainer.scrollTo({
                        left: targetCard.offsetLeft - 18,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // 11. Умная ссылка на Viber (отдельный формат для смартфонов и ПК)
    const viberLinks = document.querySelectorAll('.viber-smart-link, a[href^="viber://"]');
    const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    viberLinks.forEach((link) => {
        link.href = isMobileDevice
            ? 'viber://chat?number=375296996119'
            : 'viber://chat?number=%2B375296996119';
    });

    // 12. Мобильный свайп-слайдер «Этапы работы» (8 карточек + точки)
    const processGrid = document.querySelector('.process-grid');
    const processDots = document.querySelectorAll('.process-dot');
    const processCards = document.querySelectorAll('.process-card');

    if (processGrid && processDots.length && processCards.length) {
        processGrid.addEventListener('scroll', () => {
            const scrollLeft = processGrid.scrollLeft;
            let closestIdx = 0;
            let minDiff = Infinity;

            processCards.forEach((card, idx) => {
                const diff = Math.abs(card.offsetLeft - processGrid.offsetLeft - scrollLeft);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestIdx = idx;
                }
            });

            processDots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === closestIdx);
            });
        }, { passive: true });

        processDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                const targetCard = processCards[idx];
                if (targetCard) {
                    processGrid.scrollTo({
                        left: targetCard.offsetLeft - processGrid.offsetLeft,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // 13. Видеообзоры автомобилей (рендер из массива + стрелки на ПК + свайп и точки + плеер)
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryDotsContainer = document.getElementById('galleryDots');
    const galleryPrevBtn = document.getElementById('galleryPrev');
    const galleryNextBtn = document.getElementById('galleryNext');

    const videoReviews = [
        {
            title: 'BMW X3 xDrive 20i',
            video: 'video/review-1.mp4',
            poster: 'img/video-1.webp'
        },
        {
            title: 'Honda CRV',
            video: 'video/review-2.mp4',
            poster: 'img/video-2.webp'
        },
        {
            title: 'Kia Carnival',
            video: 'video/review-3.mp4',
            poster: 'img/video-3.webp'
        },
        {
            title: 'BMW 740d xDrive',
            video: 'video/review-4.mp4',
            poster: 'img/video-4.webp'
        },
        {
            title: 'BMW X1 xDrive 20i',
            video: 'video/review-5.mp4',
            poster: 'img/video-5.webp'
        },
        {
            title: 'BMW 3 Series',
            video: 'video/review-6.mp4',
            poster: 'img/video-6.webp'
        },
        {
            title: 'BMW X3',
            video: 'video/review-7.mp4',
            poster: 'img/video-7.webp'
        },
        {
            title: 'BMW 5 Series',
            video: 'video/review-8.mp4',
            poster: 'img/video-8.webp'
        },
        {
            title: 'Hyundai Palisade',
            video: 'video/review-9.mp4',
            poster: 'img/video-9.webp'
        },
        {
            title: 'Audi Q5',
            video: 'video/review-10.mp4',
            poster: 'img/video-10.webp'
        },
        {
            title: 'Audi A6',
            video: 'video/review-11.mp4',
            poster: 'img/video-11.webp'
        },
        {
            title: 'BMW 4 Series',
            video: 'video/review-12.mp4',
            poster: 'img/video-12.webp'
        }

    ];

    if (galleryGrid && videoReviews.length) {
        galleryGrid.innerHTML = videoReviews.map(item => `
            <div class="video-card" data-video="${item.video}" style="background-image: url('${item.poster}'); background-position: center; background-size: cover; background-repeat: no-repeat;">
                <button type="button" class="play-btn" aria-label="Смотреть видеообзор"></button>
                <span class="video-card__title">${item.title}</span>
            </div>
        `).join('');

        const videoCards = Array.from(galleryGrid.querySelectorAll('.video-card'));
        let galleryOffset = 0;

        if (galleryDotsContainer) {
            galleryDotsContainer.innerHTML = videoCards
                .map((_, idx) => `<button type="button" class="gallery-dot${idx === 0 ? ' active' : ''}" aria-label="Видеообзор ${idx + 1}"></button>`)
                .join('');

            const galleryDots = galleryDotsContainer.querySelectorAll('.gallery-dot');

            galleryGrid.addEventListener('scroll', () => {
                if (window.innerWidth > 1024) return;
                const scrollLeft = galleryGrid.scrollLeft;
                let closestIdx = 0;
                let minDiff = Infinity;

                videoCards.forEach((card, idx) => {
                    const diff = Math.abs(card.offsetLeft - galleryGrid.offsetLeft - scrollLeft);
                    if (diff < minDiff) {
                        minDiff = diff;
                        closestIdx = idx;
                    }
                });

                galleryDots.forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === closestIdx);
                });
            }, { passive: true });

            galleryDots.forEach((dot, idx) => {
                dot.addEventListener('click', () => {
                    const targetCard = videoCards[idx];
                    if (targetCard) {
                        galleryGrid.scrollTo({
                            left: targetCard.offsetLeft - galleryGrid.offsetLeft,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        const updateGallerySlider = () => {
            if (window.innerWidth <= 1024) {
                videoCards.forEach(card => {
                    card.style.display = '';
                });
                return;
            }

            const visibleCount = 4;
            const maxOffset = Math.max(0, videoCards.length - visibleCount);

            if (galleryOffset > maxOffset) galleryOffset = maxOffset;
            if (galleryOffset < 0) galleryOffset = 0;

            videoCards.forEach((card, idx) => {
                const isVisible = idx >= galleryOffset && idx < galleryOffset + visibleCount;
                card.style.display = isVisible ? '' : 'none';

                if (isVisible) {
                    card.classList.add('is-revealed');
                    card.dataset.shownDown = '1';
                    if (card.dataset.bg) {
                        card.style.backgroundImage = `url('${card.dataset.bg}')`;
                        card.removeAttribute('data-bg');
                    }
                }
            });

            if (galleryPrevBtn) galleryPrevBtn.classList.toggle('is-disabled', galleryOffset === 0);
            if (galleryNextBtn) galleryNextBtn.classList.toggle('is-disabled', galleryOffset >= maxOffset);
        };

        galleryNextBtn?.addEventListener('click', () => {
            const maxOffset = Math.max(0, videoCards.length - 4);
            if (galleryOffset < maxOffset) {
                galleryOffset++;
                updateGallerySlider();
            }
        });

        galleryPrevBtn?.addEventListener('click', () => {
            if (galleryOffset > 0) {
                galleryOffset--;
                updateGallerySlider();
            }
        });

        window.addEventListener('resize', updateGallerySlider);
        updateGallerySlider();
    }

    // 14. Курсы НБРБ + Таможенный калькулятор РБ + Универсальный конвертер валют
    function updatePopularCarsByn(usdRate) {
        document.querySelectorAll('.car-card__price-byn[data-usd]').forEach(el => {
            const usd = parseFloat(el.getAttribute('data-usd'));
            if (!isNaN(usd) && usd > 0) {
                const bynVal = Math.round(usd * usdRate);
                el.innerHTML = bynVal.toLocaleString('ru-RU') + ' ' + bynSymbolSvg;
                const convBtn = el.parentElement?.querySelector('.car-card__conv-btn');
                if (convBtn) {
                    convBtn.setAttribute('data-open-converter', bynVal);
                }
            }
        });
    }

    updatePopularCarsByn(rates.USD);

    const calcSection = document.getElementById('calculator');
    let lastTotalByn = 0;
    let recalcFn = null;

    if (calcSection) {
        const calcState = {
            origin: 'korea',
            usaRoute: 'klaipeda',
            age: '3to5',
            engine: 'petrol',
            inputCurrency: 'USD',
            customsOnly: false
        };

        const usaRouteBox = document.getElementById('usaRouteBox');
        const volumeInput = document.getElementById('calcVolume');
        const volumeField = document.getElementById('calcVolumeField');
        const priceInput = document.getElementById('calcPrice');
        const ukaz140Checkbox = document.getElementById('calcUkaz140');
        const customsOnlyCheckbox = document.getElementById('calcCustomsOnly');

        function formatBynHtml(val) {
            return Math.round(val).toLocaleString('ru-RU') + ' ' + bynSymbolSvg;
        }

        function estimateUsaAuctionFee(lotUsd) {
            if (lotUsd <= 5000) return 550;
            if (lotUsd <= 15000) return 750;
            if (lotUsd <= 30000) return 950;
            return 1150;
        }

        function calculateAll() {
            const rawPrice = Math.max(0, parseFloat(priceInput?.value) || 0);
            const volume = Math.max(0, parseInt(volumeInput?.value, 10) || 0);
            const isUkaz140 = ukaz140Checkbox?.checked || false;
            const isCustomsOnly = calcState.customsOnly;

            document.getElementById('calcResultHeading').textContent = isCustomsOnly ? 'Расчёт таможни' : 'Расчёт под ключ';
            document.getElementById('totalBoxLabel').textContent = isCustomsOnly ? 'Итого таможенные платежи' : 'Итоговая стоимость под ключ';

            const lineCarPrice = document.getElementById('lineCarPrice');
            const lineLogistics = document.getElementById('lineLogistics');
            const lineContract = document.getElementById('lineContract');

            if (isCustomsOnly) {
                lineCarPrice?.classList.add('calc-line--ref');
                document.getElementById('carPriceTitle').textContent = 'Стоимость авто (справочно)';
                document.getElementById('carPriceDesc').textContent = 'Не входит в итог таможенных платежей';
                lineLogistics?.classList.add('is-hidden-in-customs');
                lineContract?.classList.add('is-hidden-in-customs');
            } else {
                lineCarPrice?.classList.remove('calc-line--ref');
                document.getElementById('carPriceTitle').textContent = 'Стоимость авто на площадке';
                document.getElementById('carPriceDesc').textContent = 'Цена лота за рубежом в пересчёте по курсу НБРБ';
                lineLogistics?.classList.remove('is-hidden-in-customs');
                lineContract?.classList.remove('is-hidden-in-customs');
            }

            const utilByn = calcState.age === 'under3' ? 624.92 : 1282.02;
            const customsFeeByn = 120;
            const utilAndFeeTotalByn = utilByn + customsFeeByn;

            document.getElementById('utilDesc').textContent = 'Утильсбор (' + utilByn.toLocaleString('ru-RU') + ' BYN) + тамож. оформление (120 BYN)';
            document.getElementById('resUtilAndFee').innerHTML = formatBynHtml(utilAndFeeTotalByn);

            let logisticsUsd = 0;
            let logisticsText = '';

            if (calcState.origin === 'korea') {
                logisticsUsd = 4700;
                logisticsText = 'Маршрут Бусан — Владивосток — Минск (от 4 700 $)';
            } else if (calcState.origin === 'usa') {
                const priceInUsd = calcState.inputCurrency === 'USD'
                    ? rawPrice
                    : (calcState.inputCurrency === 'EUR' ? (rawPrice * rates.EUR / rates.USD) : (rawPrice / rates.USD));
                const aucFee = estimateUsaAuctionFee(priceInUsd || 15000);

                if (calcState.usaRoute === 'klaipeda') {
                    logisticsUsd = 3250 + aucFee;
                    logisticsText = 'Через Клайпеду (~3 250 $) + аукц. сбор (~' + aucFee + ' $)';
                } else {
                    logisticsUsd = 4750 + aucFee;
                    logisticsText = 'Через Грузию (~4 750 $) + аукц. сбор (~' + aucFee + ' $)';
                }
            } else if (calcState.origin === 'china') {
                logisticsUsd = 2600;
                logisticsText = 'Доставка из Китая до Минска + экспорт (~2 600 $)';
            } else {
                logisticsUsd = Math.round((1800 * rates.EUR) / rates.USD);
                logisticsText = 'Автовоз из Европы до Минска + EX-1 (~1 800 €)';
            }

            const logisticsByn = logisticsUsd * rates.USD;
            document.getElementById('logisticsDesc').textContent = logisticsText;

            const applyBtn = document.getElementById('calcApplyBtn');
            const totalBox = document.querySelector('.calc-total-box');

            const hasInput = calcState.engine === 'electric' ? rawPrice > 0 : (rawPrice > 0 && volume > 0);
            if (!hasInput) {
                applyBtn?.classList.remove('is-ready');
                totalBox?.classList.remove('is-calculated');

                document.getElementById('resCarPrice').textContent = '—';
                document.getElementById('resCarPriceOrig').textContent = '';
                document.getElementById('resLogistics').textContent = '—';
                document.getElementById('resLogisticsOrig').textContent = '';
                document.getElementById('resDuty').textContent = '—';
                document.getElementById('resDutyEur').textContent = '';
                document.getElementById('resSvh').innerHTML = formatBynHtml(600);
                document.getElementById('resContract').innerHTML = formatBynHtml(750);
                document.getElementById('resTotal').textContent = '—';
                lastTotalByn = 0;
                return;
            }

            applyBtn?.classList.add('is-ready');
            totalBox?.classList.add('is-calculated');

            document.getElementById('resLogistics').innerHTML = (calcState.origin === 'korea' ? 'от ' : '') + formatBynHtml(logisticsByn);
            document.getElementById('resLogisticsOrig').textContent = calcState.origin === 'korea'
                ? 'от $' + logisticsUsd.toLocaleString('ru-RU')
                : '≈ $' + logisticsUsd.toLocaleString('ru-RU');

            let priceByn = rawPrice;
            if (calcState.inputCurrency === 'USD') priceByn = rawPrice * rates.USD;
            if (calcState.inputCurrency === 'EUR') priceByn = rawPrice * rates.EUR;
            const priceEur = priceByn / rates.EUR;

            document.getElementById('resCarPrice').innerHTML = formatBynHtml(priceByn);
            document.getElementById('resCarPriceOrig').textContent = calcState.inputCurrency !== 'BYN'
                ? rawPrice.toLocaleString('ru-RU') + ' ' + calcState.inputCurrency
                : '';

            let dutyEur = 0;
            if (calcState.engine === 'electric') {
                dutyEur = 0;
            } else if (calcState.age === 'under3') {
                let pct = 0.48;
                let minPerCm3 = 2.5;
                if (priceEur <= 8500) { pct = 0.54; minPerCm3 = 2.5; }
                else if (priceEur <= 16700) minPerCm3 = 3.5;
                else if (priceEur <= 42300) minPerCm3 = 5.5;
                else if (priceEur <= 84500) minPerCm3 = 7.5;
                else if (priceEur <= 169000) minPerCm3 = 15.0;
                else minPerCm3 = 20.0;
                dutyEur = Math.max(priceEur * pct, volume * minPerCm3);
            } else if (calcState.age === '3to5') {
                let rate = 1.5;
                if (volume > 3000) rate = 3.6;
                else if (volume > 2300) rate = 3.0;
                else if (volume > 1800) rate = 2.7;
                else if (volume > 1500) rate = 2.5;
                else if (volume > 1000) rate = 1.7;
                dutyEur = volume * rate;
            } else {
                let rate = 3.0;
                if (volume > 3000) rate = 5.7;
                else if (volume > 2300) rate = 5.0;
                else if (volume > 1800) rate = 4.8;
                else if (volume > 1500) rate = 3.5;
                else if (volume > 1000) rate = 3.2;
                dutyEur = volume * rate;
            }

            if (isUkaz140) dutyEur *= 0.5;

            const dutyByn = dutyEur * rates.EUR;
            const svhByn = 600;
            const contractByn = 750;

            document.getElementById('resDuty').innerHTML = formatBynHtml(dutyByn);
            document.getElementById('resDutyEur').textContent = calcState.engine === 'electric'
                ? 'Льгота 0% (электро)'
                : '€' + Math.round(dutyEur).toLocaleString('ru-RU');

            document.getElementById('resSvh').innerHTML = formatBynHtml(svhByn);
            document.getElementById('resContract').innerHTML = formatBynHtml(contractByn);

            const totalByn = isCustomsOnly
                ? (dutyByn + utilAndFeeTotalByn + svhByn)
                : (priceByn + logisticsByn + dutyByn + utilAndFeeTotalByn + svhByn + contractByn);

            lastTotalByn = totalByn;
            document.getElementById('resTotal').innerHTML = formatBynHtml(totalByn);
        }

        let isSubmitted = false;

        function updateReadyState() {
            const rawPrice = Math.max(0, parseFloat(priceInput?.value) || 0);
            const volume = Math.max(0, parseInt(volumeInput?.value, 10) || 0);
            const hasInput = calcState.engine === 'electric' ? rawPrice > 0 : (rawPrice > 0 && volume > 0);
            const applyBtn = document.getElementById('calcApplyBtn');

            if (hasInput) {
                applyBtn?.classList.add('is-ready');
            } else {
                applyBtn?.classList.remove('is-ready');
                isSubmitted = false;
                clearResults();
            }
            return hasInput;
        }

        function clearResults() {
            const totalBox = document.querySelector('.calc-total-box');
            totalBox?.classList.remove('is-calculated');

            const isCustomsOnly = calcState.customsOnly;
            document.getElementById('calcResultHeading').textContent = isCustomsOnly ? 'Расчёт таможни' : 'Расчёт под ключ';
            document.getElementById('totalBoxLabel').textContent = isCustomsOnly ? 'Итого таможенные платежи' : 'Итоговая стоимость под ключ';

            const lineCarPrice = document.getElementById('lineCarPrice');
            const lineLogistics = document.getElementById('lineLogistics');
            const lineContract = document.getElementById('lineContract');

            if (isCustomsOnly) {
                lineCarPrice?.classList.add('calc-line--ref');
                document.getElementById('carPriceTitle').textContent = 'Стоимость авто (справочно)';
                document.getElementById('carPriceDesc').textContent = 'Не входит в итог таможенных платежей';
                lineLogistics?.classList.add('is-hidden-in-customs');
                lineContract?.classList.add('is-hidden-in-customs');
            } else {
                lineCarPrice?.classList.remove('calc-line--ref');
                document.getElementById('carPriceTitle').textContent = 'Стоимость авто на площадке';
                document.getElementById('carPriceDesc').textContent = 'Цена лота за рубежом в пересчёте по курсу НБРБ';
                lineLogistics?.classList.remove('is-hidden-in-customs');
                lineContract?.classList.remove('is-hidden-in-customs');
            }

            const utilByn = calcState.age === 'under3' ? 624.92 : 1282.02;
            document.getElementById('utilDesc').textContent = 'Утильсбор (' + utilByn.toLocaleString('ru-RU') + ' BYN) + тамож. оформление (120 BYN)';
            document.getElementById('resUtilAndFee').innerHTML = formatBynHtml(utilByn + 120);

            document.getElementById('resCarPrice').textContent = '—';
            document.getElementById('resCarPriceOrig').textContent = '';
            document.getElementById('resLogistics').textContent = '—';
            document.getElementById('resLogisticsOrig').textContent = '';
            document.getElementById('resDuty').textContent = '—';
            document.getElementById('resDutyEur').textContent = '';
            document.getElementById('resSvh').innerHTML = formatBynHtml(600);
            document.getElementById('resContract').innerHTML = formatBynHtml(750);
            document.getElementById('resTotal').textContent = '—';
            lastTotalByn = 0;
        }

        recalcFn = () => {
            if (isSubmitted) {
                calculateAll();
            } else {
                clearResults();
            }
        };

        calcSection.querySelectorAll('[data-group]').forEach(group => {
            const groupName = group.getAttribute('data-group');
            group.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('click', () => {
                    group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    calcState[groupName] = btn.getAttribute('data-value');

                    if (groupName === 'origin') {
                        usaRouteBox?.classList.toggle('is-visible', calcState.origin === 'usa');
                    }
                    if (groupName === 'engine') {
                        volumeField?.classList.toggle('is-disabled', calcState.engine === 'electric');
                    }

                    updateReadyState();
                    if (isSubmitted) {
                        calculateAll();
                    } else {
                        clearResults();
                    }
                });
            });
        });

        ukaz140Checkbox?.addEventListener('change', () => {
            if (isSubmitted) calculateAll();
        });

        customsOnlyCheckbox?.addEventListener('change', () => {
            calcState.customsOnly = customsOnlyCheckbox.checked;
            if (isSubmitted) {
                calculateAll();
            } else {
                clearResults();
            }
        });

        // При вводе текста только проверяем готовность и подсвечиваем кнопку «Рассчитать»
        priceInput?.addEventListener('input', updateReadyState);
        volumeInput?.addEventListener('input', updateReadyState);

        // Запуск расчёта строго по клику на кнопку «Рассчитать»
        document.getElementById('calcApplyBtn')?.addEventListener('click', () => {
            if (!updateReadyState()) return;
            isSubmitted = true;
            calculateAll();
        });

        // Полный сброс формы и результатов
        document.getElementById('calcResetBtn')?.addEventListener('click', () => {
            if (volumeInput) volumeInput.value = '';
            if (priceInput) priceInput.value = '';
            if (ukaz140Checkbox) ukaz140Checkbox.checked = false;
            if (customsOnlyCheckbox) customsOnlyCheckbox.checked = false;
            calcState.customsOnly = false;
            isSubmitted = false;
            updateReadyState();
        });

        document.getElementById('calcLeadBtn')?.addEventListener('click', () => {
            const originNames = { korea: 'Корея', europe: 'Европа', china: 'Китай', usa: 'США' };
            const volText = volumeInput?.value.trim() ? ', ' + volumeInput.value.trim() + ' см³' : '';
            const priceText = priceInput?.value.trim() ? ', цена ' + priceInput.value.trim() + ' ' + calcState.inputCurrency : '';
            openModal('Расчёт авто (' + originNames[calcState.origin] + volText + priceText + ')');
        });

        clearResults();
    }

    // Универсальный конвертер валют НБРБ (работает на любых страницах сайта)
    const convModal = document.getElementById('nbrbConverterModal');
    const convInputByn = document.getElementById('convInputByn');
    const convInputUsd = document.getElementById('convInputUsd');
    const convInputEur = document.getElementById('convInputEur');
    const convRateBanner = document.getElementById('convRateBanner');

    function formatConvNum(num) {
        const rounded = Math.round(num);
        return rounded > 0 ? rounded.toLocaleString('ru-RU') : '';
    }

    function parseConvNum(str) {
        return parseFloat(String(str).replace(/\s+/g, '').replace(',', '.')) || 0;
    }

    window.openNbrbConverter = function (amountByn) {
        if (!convModal) return;
        convRateBanner.innerHTML = 'Актуальный курс НБРБ: 1 USD = ' + rates.USD.toFixed(4) + ' BYN<br>1 EUR = ' + rates.EUR.toFixed(4) + ' BYN';
        const val = parseConvNum(amountByn);
        if (val > 0) {
            convInputByn.value = formatConvNum(val);
            convInputUsd.value = formatConvNum(val / rates.USD);
            convInputEur.value = formatConvNum(val / rates.EUR);
        } else {
            convInputByn.value = '';
            convInputUsd.value = '';
            convInputEur.value = '';
        }
        convModal.classList.add('open');
    };

    if (convModal) {
        convInputByn?.addEventListener('input', () => {
            const v = parseConvNum(convInputByn.value);
            convInputByn.value = formatConvNum(v);
            convInputUsd.value = formatConvNum(v / rates.USD);
            convInputEur.value = formatConvNum(v / rates.EUR);
        });
        convInputUsd?.addEventListener('input', () => {
            const v = parseConvNum(convInputUsd.value);
            const byn = v * rates.USD;
            convInputUsd.value = formatConvNum(v);
            convInputByn.value = formatConvNum(byn);
            convInputEur.value = formatConvNum(byn / rates.EUR);
        });
        convInputEur?.addEventListener('input', () => {
            const v = parseConvNum(convInputEur.value);
            const byn = v * rates.EUR;
            convInputEur.value = formatConvNum(v);
            convInputByn.value = formatConvNum(byn);
            convInputUsd.value = formatConvNum(byn / rates.USD);
        });

        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-open-converter]');
            if (trigger) {
                const sum = trigger.getAttribute('data-open-converter');
                window.openNbrbConverter(sum || lastTotalByn);
            }
        });

        document.getElementById('openTotalConvBtn')?.addEventListener('click', () => {
            window.openNbrbConverter(lastTotalByn);
        });
        document.getElementById('closeConvBtn')?.addEventListener('click', () => convModal.classList.remove('open'));
        document.getElementById('convOverlay')?.addEventListener('click', () => convModal.classList.remove('open'));
    }

    const nbrbApi = ['https://', 'api.', 'nbrb.', 'by/exrates/rates/'].join('');
    Promise.all([
        fetch(nbrbApi + '431').then(r => r.json()).catch(() => null),
        fetch(nbrbApi + '451').then(r => r.json()).catch(() => null)
    ]).then(([usdData, eurData]) => {
        if (usdData?.Cur_OfficialRate) rates.USD = usdData.Cur_OfficialRate;
        if (eurData?.Cur_OfficialRate) rates.EUR = eurData.Cur_OfficialRate;

        updatePopularCarsByn(rates.USD);
        if (typeof recalcFn === 'function') recalcFn();
    });

    // 15. Подсветка активного пункта меню при клике и прокрутке
    const navLinks = document.querySelectorAll('.nav__link');
    const trackedSections = Array.from(navLinks)
        .map(link => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return null;
            const target = href === '#' ? document.body : document.querySelector(href);
            return target ? { link, target, href } : null;
        })
        .filter(Boolean);

    function setActiveNavLink(activeLink) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (activeLink) activeLink.classList.add('active');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => setActiveNavLink(link));
    });

    if (trackedSections.length) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 200;
            const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

            if (isAtBottom) {
                const contactsItem = trackedSections.find(item => item.href === '#contacts');
                if (contactsItem) {
                    setActiveNavLink(contactsItem.link);
                    return;
                }
            }

            if (window.scrollY < 160) {
                setActiveNavLink(trackedSections[0]?.link);
                return;
            }

            let currentItem = trackedSections[0];
            trackedSections.forEach(item => {
                if (item.href !== '#' && item.target.offsetTop <= scrollPos) {
                    currentItem = item;
                }
            });

            if (currentItem) {
                setActiveNavLink(currentItem.link);
            }
        }, { passive: true });
    }

    // 16. Онлайн-чат 24/7 (на мобильном: сначала карточка сообщения через 30 сек, при закрытии — иконка с «1»)
    const jivoChat = document.getElementById('jivoChat');
    if (jivoChat) {
        const jivoBar = document.getElementById('jivoChatBar');
        const jivoFab = document.getElementById('jivoChatFab');
        const jivoBadge = document.getElementById('jivoChatBadge');
        const jivoBubble = document.getElementById('jivoChatBubble');
        const jivoBubbleClose = document.getElementById('jivoBubbleClose');
        const jivoClose = document.getElementById('jivoChatClose');
        const jivoMessages = document.getElementById('jivoChatMessages');
        const jivoPills = document.getElementById('jivoChatPills');
        const jivoForm = document.getElementById('jivoChatForm');
        const jivoInput = document.getElementById('jivoChatInput');
        const jivoSend = document.getElementById('jivoChatSend');

        const jivoWelcomeTime = document.getElementById('jivoWelcomeTime');
        if (jivoWelcomeTime) {
            const now = new Date();
            jivoWelcomeTime.textContent = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        }

        let userQuestion = '';
        let awaitingPhone = false;
        let audioCtx = null;
        let userDismissed = false;

        function unlockAudioOnGesture() {
            if (!audioCtx) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (AudioContextClass) {
                    audioCtx = new AudioContextClass();
                }
            }
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => {});
            }
        }

        ['click', 'touchend', 'pointerdown', 'keydown'].forEach(evt => {
            document.addEventListener(evt, unlockAudioOnGesture, { passive: true });
        });

        function playChatSound() {
            if (!audioCtx || audioCtx.state !== 'running') return;
            try {
                const now = audioCtx.currentTime;
                const notes = [880, 1174.66]; // Ля5 -> Ре6

                notes.forEach((freq, idx) => {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();

                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now + idx * 0.11);

                    gain.gain.setValueAtTime(0.001, now + idx * 0.11);
                    gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.11 + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.3);

                    osc.connect(gain);
                    gain.connect(audioCtx.destination);

                    osc.start(now + idx * 0.11);
                    osc.stop(now + idx * 0.11 + 0.32);
                });
            } catch (e) {}
        }

        function collapseBubbleToFab() {
            userDismissed = true;
            jivoBubble?.classList.remove('is-visible');
            jivoFab?.classList.add('is-visible');
        }

        function openJivoChat(withSound = false) {
            unlockAudioOnGesture();
            jivoBubble?.classList.remove('is-visible');
            jivoFab?.classList.remove('is-visible');
            jivoBadge?.classList.add('is-hidden');
            jivoChat.classList.add('is-open');
            document.getElementById('jivoChatBox')?.setAttribute('aria-hidden', 'false');
            if (withSound) playChatSound();
        }

        function closeJivoChat() {
            userDismissed = true;
            jivoChat.classList.remove('is-open');
            document.getElementById('jivoChatBox')?.setAttribute('aria-hidden', 'true');
            jivoFab?.classList.add('is-visible');
        }

        function appendMsg(text, type) {
            const div = document.createElement('div');
            div.className = `jivo-msg jivo-msg--${type}`;
            div.textContent = text;
            jivoMessages?.appendChild(div);
            if (jivoMessages) jivoMessages.scrollTop = jivoMessages.scrollHeight;
            if (type === 'bot') playChatSound();
        }

        // Через 30 секунд после загрузки страницы показываем приветствие (карточку на мобильных / чат на ПК)
        const autoOpenTimer = setTimeout(() => {
            if (userDismissed || jivoChat.classList.contains('is-open')) return;

            const isMobileView = window.matchMedia('(max-width: 768px)').matches;
            if (isMobileView) {
                jivoFab?.classList.remove('is-visible');
                jivoBubble?.classList.add('is-visible');
                playChatSound();
            } else {
                openJivoChat(true);
            }
        }, 30000);

        jivoBar?.addEventListener('click', () => {
            clearTimeout(autoOpenTimer);
            openJivoChat(true);
            jivoInput?.focus();
        });

        jivoFab?.addEventListener('click', () => {
            clearTimeout(autoOpenTimer);
            openJivoChat(true);
        });

        jivoBubble?.addEventListener('click', (e) => {
            if (e.target.closest('#jivoBubbleClose')) return;
            clearTimeout(autoOpenTimer);
            openJivoChat(true);
        });

        jivoBubbleClose?.addEventListener('click', (e) => {
            e.stopPropagation();
            clearTimeout(autoOpenTimer);
            collapseBubbleToFab();
        });

        jivoClose?.addEventListener('click', closeJivoChat);

        jivoInput?.addEventListener('input', () => {
            jivoSend?.classList.toggle('is-ready', jivoInput.value.trim().length > 0);
        });

        async function handleChatText(rawText) {
            const text = rawText.trim();
            if (!text) return;

            appendMsg(text, 'user');
            if (jivoPills) jivoPills.style.display = 'none';

            if (!awaitingPhone) {
                userQuestion = text;
                awaitingPhone = true;
                setTimeout(() => {
                    appendMsg('Подскажите, пожалуйста, ваш номер телефона или ник в Telegram — менеджер сразу свяжется с вами и ответит!', 'bot');
                    if (jivoInput) jivoInput.placeholder = '+375 (__) ___-__-__ или @ник';
                }, 400);
            } else {
                awaitingPhone = false;
                if (jivoInput) jivoInput.placeholder = 'Введите сообщение';

                const tgMessage = `💬 <b>Сообщение из онлайн-чата</b>\n\n❓ <b>Запрос:</b> ${userQuestion}\n📞 <b>Контакт:</b> ${text}`;
                try {
                    await sendToTelegram(tgMessage);
                    appendMsg('Спасибо! Сообщение передано оператору, скоро ответим вам ✓', 'bot');
                } catch (err) {
                    appendMsg('Не удалось отправить. Позвоните нам: +375 (29) 329-24-31', 'bot');
                }
            }
        }

        jivoChat.querySelectorAll('.jivo-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                const text = pill.getAttribute('data-text') || pill.textContent;
                handleChatText(text);
            });
        });

        jivoForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!jivoInput) return;
            const val = jivoInput.value;
            jivoInput.value = '';
            jivoSend?.classList.remove('is-ready');
            handleChatText(val);
        });
    }

    // 17. Всплывающий видеоплеер для раздела «Видеообзоры автомобилей»
    const videoModal = document.getElementById('videoModal');
    const videoModalPlayer = document.getElementById('videoModalPlayer');
    const videoModalOverlay = document.getElementById('videoModalOverlay');
    const videoModalClose = document.getElementById('videoModalClose');

    function closeVideoModal() {
        if (!videoModal) return;
        videoModal.classList.remove('open');
        videoModal.setAttribute('aria-hidden', 'true');
        if (videoModalPlayer) {
            videoModalPlayer.pause();
            videoModalPlayer.removeAttribute('src');
            videoModalPlayer.load();
        }
    }

    galleryGrid?.addEventListener('click', (e) => {
        const card = e.target.closest('.video-card[data-video]');
        if (!card || !videoModal || !videoModalPlayer) return;

        const videoSrc = card.getAttribute('data-video');
        if (!videoSrc) return;

        videoModalPlayer.src = videoSrc;
        videoModal.classList.add('open');
        videoModal.setAttribute('aria-hidden', 'false');
        videoModalPlayer.play().catch(() => {});
    });

    videoModalClose?.addEventListener('click', closeVideoModal);
    videoModalOverlay?.addEventListener('click', closeVideoModal);

    
    // 18. Плавное появление элементов при скролле (строго 1 раз сверху вниз + 1 раз снизу вверх)
    const revealGroups = [
        // Вертикальные / секционные блоки
        { selector: '.benefits .about-banner__info', mobileVertical: true },
        { selector: '.calc-section .section-header', mobileVertical: true },
        { selector: '.calc-section .calc-card__inputs', mobileVertical: true },
        { selector: '.calc-section .calc-card__result', mobileVertical: true },
        { selector: '.cars .section-header', mobileVertical: true },
        { selector: '.process-section .section-header', mobileVertical: true },
        { selector: '.gallery .section-header', mobileVertical: true },
        { selector: '.reviews-section .section-header', mobileVertical: true },
        { selector: '.cta-banner', mobileVertical: true },

        // Элементы подвала — всегда сверху вниз на всех экранах
        { selector: '.footer', topDown: true },

        // Горизонтальные ряды карточек (слева направо волной при движении вниз)
        { selector: '.benefits .about-glass-card', mobileVertical: false, isHorizontalSlider: true },
        { selector: '.cars .car-card', mobileVertical: false, isHorizontalSlider: true },
        { selector: '.process-section .process-card', mobileVertical: false, isHorizontalSlider: true },
        { selector: '.gallery .video-card', mobileVertical: false, isHorizontalSlider: true },
        { selector: '.reviews-section .review-card', mobileVertical: false, isHorizontalSlider: true }
    ];

    const revealElements = [];

    revealGroups.forEach(group => {
        const items = document.querySelectorAll(group.selector);
        items.forEach((el, index) => {
            el.classList.add('reveal-on-scroll');
            if (group.topDown) {
                el.classList.add('reveal--top-down');
            } else if (group.mobileVertical) {
                el.classList.add('reveal--vertical');
            }

            if (group.isHorizontalSlider) {
                el.dataset.horizontalSlider = '1';
            }

            const staggerDelay = (index % 4) * 100;
            el.style.setProperty('--reveal-delay', `${staggerDelay}ms`);

            // Флаги однократного показа: 1 раз при движении вниз и 1 раз при движении вверх
            el.dataset.shownDown = '0';
            el.dataset.shownUp = '0';

            const rect = el.getBoundingClientRect();
            const isInitiallyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
            if (isInitiallyVisible) {
                el.classList.add('is-revealed');
                el.dataset.shownDown = '1';
            }

            revealElements.push(el);
        });
    });

    if (revealElements.length > 0) {
        const updateRevealStates = () => {
            const vh = window.innerHeight;
            const isMobileSlider = window.innerWidth <= 1024;

            revealElements.forEach(el => {
                // На мобильных экранах горизонтальные свайп-карточки после первого показа не прячем повторно
                if (isMobileSlider && el.dataset.horizontalSlider === '1' && el.dataset.shownDown === '1') {
                    el.classList.add('is-revealed');
                    el.classList.remove('is-from-bottom');
                    return;
                }

                // Если элемент уже отыграл оба прохода (вниз и вверх), больше никогда его не скрываем
                if (el.dataset.shownDown === '1' && el.dataset.shownUp === '1') {
                    el.classList.add('is-revealed');
                    return;
                }

                const rect = el.getBoundingClientRect();
                const inView = rect.top < vh * 0.92 && rect.bottom > vh * 0.08;

                if (inView) {
                    el.classList.add('is-revealed');
                    if (el.classList.contains('is-from-bottom')) {
                        el.dataset.shownUp = '1';
                    } else {
                        el.dataset.shownDown = '1';
                    }
                } else if (rect.bottom <= 0) {
                    // Элемент ушёл выше экрана: готовим однократное обратное появление снизу вверх, если его ещё не было
                    if (el.dataset.shownUp === '0') {
                        el.classList.remove('is-revealed');
                        el.classList.add('is-from-bottom');
                    }
                } else if (rect.top >= vh) {
                    // Элемент ниже экрана: готовим однократное появление сверху вниз, если его ещё не было
                    if (el.dataset.shownDown === '0') {
                        el.classList.remove('is-revealed');
                        el.classList.remove('is-from-bottom');
                    }
                }
            });
        };

        let revealTicking = false;
        window.addEventListener('scroll', () => {
            if (!revealTicking) {
                window.requestAnimationFrame(() => {
                    updateRevealStates();
                    revealTicking = false;
                });
                revealTicking = true;
            }
        }, { passive: true });

        window.addEventListener('resize', updateRevealStates, { passive: true });
        updateRevealStates();
    }

});

