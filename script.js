// Конфигурация проекта
const CONFIG = {
    musicEnabled: true
};

// 50 загадок с вариантами ответов (от простых к сложным)
const riddles = [
    // Лёгкие (1-10)
    {
        riddle: "Что можно приготовить, но нельзя съесть?",
        options: ["Уроки", "Обед", "Завтрак"],
        answer: "Уроки",
        difficulty: "easy"
    },
    {
        riddle: "Что становится больше, если его поставить вверх ногами?",
        options: ["Число 6", "Стул", "Дом"],
        answer: "Число 6",
        difficulty: "easy"
    },
    {
        riddle: "Что принадлежит вам, но другие пользуются им чаще?",
        options: ["Имя", "Зубная щётка", "Телефон"],
        answer: "Имя",
        difficulty: "easy"
    },
    {
        riddle: "У чего нет длины, глубины, ширины, высоты, но можно измерить?",
        options: ["Температура", "Время", "Громкость"],
        answer: "Время",
        difficulty: "easy"
    },
    {
        riddle: "Что можно увидеть с закрытыми глазами?",
        options: ["Сон", "Свет", "Тьму"],
        answer: "Сон",
        difficulty: "easy"
    },
    {
        riddle: "Что все люди на земле делают одновременно?",
        options: ["Дышат", "Стареют", "Моргают"],
        answer: "Стареют",
        difficulty: "easy"
    },
    {
        riddle: "Что становится влажным при сушке?",
        options: ["Полотенце", "Волосы", "Одежда"],
        answer: "Полотенце",
        difficulty: "easy"
    },
    {
        riddle: "Что имеет ключ, но не может открыть замок?",
        options: ["Нота", "Дверь", "Шифр"],
        answer: "Нота",
        difficulty: "easy"
    },
    {
        riddle: "Что имеет иглы, но не шьет?",
        options: ["Ёж", "Сосна", "Шприц"],
        answer: "Ёж",
        difficulty: "easy"
    },
    {
        riddle: "Что всегда перед нами, но мы не можем это увидеть?",
        options: ["Будущее", "Прошлое", "Настоящее"],
        answer: "Будущее",
        difficulty: "easy"
    },
    
    // Средние (11-25)
    {
        riddle: "Чем больше из неё берёшь, тем больше она становится. Что это?",
        options: ["Яма", "Зарплата", "Книга"],
        answer: "Яма",
        difficulty: "medium"
    },
    {
        riddle: "Что может обойти весь мир, оставаясь в одном углу?",
        options: ["Почтовая марка", "Солнце", "Ветер"],
        answer: "Почтовая марка",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет голову, но не плачет?",
        options: ["Лук", "Чеснок", "Капуста"],
        answer: "Лук",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет кольцо, но не имеет пальца?",
        options: ["Телефон", "Салфетка", "Кастрюля"],
        answer: "Телефон",
        difficulty: "medium"
    },
    {
        riddle: "Что можно поймать, но нельзя бросить?",
        options: ["Простуду", "Взгляд", "Мысль"],
        answer: "Простуду",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет зубы, но не кусается?",
        options: ["Расческа", "Грабли", "Пила"],
        answer: "Расческа",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет ручку, но не может писать?",
        options: ["Дверь", "Чайник", "Кружка"],
        answer: "Дверь",
        difficulty: "medium"
    },
    {
        riddle: "Что может упасть и не разбиться, но если уронить в воду - пропадет?",
        options: ["Лист бумаги", "Мыльный пузырь", "Воздушный шар"],
        answer: "Лист бумаги",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет язык, но не говорит?",
        options: ["Колокол", "Ботинок", "Замок"],
        answer: "Колокол",
        difficulty: "medium"
    },
    {
        riddle: "Что становится легче, когда увеличивается в размерах?",
        options: ["Воздушный шар", "Облако", "Дыра"],
        answer: "Воздушный шар",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет шею, но не имеет головы?",
        options: ["Бутылка", "Рубашка", "Гитара"],
        answer: "Бутылка",
        difficulty: "medium"
    },
    {
        riddle: "Что может путешествовать по всему миру, не покидая угла?",
        options: ["Интернет", "Книга", "Мысль"],
        answer: "Книга",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет город, но не имеет домов?",
        options: ["Шахматы", "Карта", "Компьютерная игра"],
        answer: "Карта",
        difficulty: "medium"
    },
    {
        riddle: "Что имеет берега, но не имеет воды?",
        options: ["Река на карте", "Пустыня", "Стакан"],
        answer: "Река на карте",
        difficulty: "medium"
    },
    {
        riddle: "Что можно сломать, даже не прикасаясь?",
        options: ["Обещание", "Стекло", "Тишину"],
        answer: "Обещание",
        difficulty: "medium"
    },
    
    // Сложные (26-40)
    {
        riddle: "Кто говорит на всех языках, но не знает ни одного?",
        options: ["Эхо", "Переводчик", "Попугай"],
        answer: "Эхо",
        difficulty: "hard"
    },
    {
        riddle: "Что может быть вчерашним и завтрашним, но никогда не сегодняшним?",
        options: ["Сон", "Календарь", "Название дня"],
        answer: "Название дня",
        difficulty: "hard"
    },
    {
        riddle: "Что можно держать, не прикасаясь к этому руками?",
        options: ["Мысли", "Тайну", "Обещание"],
        answer: "Тайну",
        difficulty: "hard"
    },
    {
        riddle: "Что проходит через города и поля, но никогда не движется?",
        options: ["Дорога", "Река", "Граница"],
        answer: "Дорога",
        difficulty: "hard"
    },
    {
        riddle: "У чего нет начала и конца?",
        options: ["Кольцо", "Сфера", "Время"],
        answer: "Кольцо",
        difficulty: "hard"
    },
    {
        riddle: "Что имеет много ключей, но не может открыть ни одной двери?",
        options: ["Пианино", "Связка ключей", "Код"],
        answer: "Пианино",
        difficulty: "hard"
    },
    {
        riddle: "Что можно увидеть ночью, но нельзя днем?",
        options: ["Сны", "Звезды", "Луну"],
        answer: "Сны",
        difficulty: "hard"
    },
    {
        riddle: "Что имеет вес и форму, но не имеет размера?",
        options: ["Тень", "Свет", "Вода"],
        answer: "Тень",
        difficulty: "hard"
    },
    {
        riddle: "Что становится выше, когда садится?",
        options: ["Утка", "Самолет", "Температура"],
        answer: "Утка",
        difficulty: "hard"
    },
    {
        riddle: "Что можно разделить, но нельзя умножить?",
        options: ["Время", "Деньги", "Секрет"],
        answer: "Секрет",
        difficulty: "hard"
    },
    {
        riddle: "Что не имеет крыльев, но летает?",
        options: ["Время", "Мысль", "Облако"],
        answer: "Время",
        difficulty: "hard"
    },
    {
        riddle: "Что можно найти в середине воды?",
        options: ["Буква 'д'", "Рыба", "Пузырьки"],
        answer: "Буква 'д'",
        difficulty: "hard"
    },
    {
        riddle: "Что всегда возвращается, но никогда не приходит?",
        options: ["Эхо", "Прошлое", "Бумеранг"],
        answer: "Эхо",
        difficulty: "hard"
    },
    {
        riddle: "Что имеет глаза, но не видит?",
        options: ["Картошка", "Игла", "Зеркало"],
        answer: "Картошка",
        difficulty: "hard"
    },
    {
        riddle: "Что имеет уши, но не слышит?",
        options: ["Кастрюля", "Лиса", "Гриб"],
        answer: "Кастрюля",
        difficulty: "hard"
    },
    
    // Экспертные (41-50)
    {
        riddle: "Кто создает меня, но не использует. Кто покупает меня, но не нуждается во мне. Кто использует меня, но не знает об этом?",
        options: ["Гроб", "Секрет", "Имя"],
        answer: "Гроб",
        difficulty: "expert"
    },
    {
        riddle: "Я всегда прихожу, но никогда не приду. Кто я?",
        options: ["Завтра", "Рассвет", "Смерть"],
        answer: "Завтра",
        difficulty: "expert"
    },
    {
        riddle: "Меня берут перед получением, но никогда не берут после получения. Что я?",
        options: ["Имя", "Деньги", "Приглашение"],
        answer: "Имя",
        difficulty: "expert"
    },
    {
        riddle: "Чем больше вы меня берете, тем больше оставляете. Что я?",
        options: ["Следы", "Долги", "Фотографии"],
        answer: "Следы",
        difficulty: "expert"
    },
    {
        riddle: "Я падаю, но никогда не разбиваюсь. Я теку, но никогда не двигаюсь. Кто я?",
        options: ["Водопад", "Снег", "Дождь"],
        answer: "Водопад",
        difficulty: "expert"
    },
    {
        riddle: "Я есть у всех, но никто не может меня потерять. Я легче пера, но никто не может меня удержать. Что я?",
        options: ["Тень", "Дыхание", "Имя"],
        answer: "Дыхание",
        difficulty: "expert"
    },
    {
        riddle: "Меня можно увидеть, но нельзя потрогать. Если назвать меня по имени, я исчезну. Кто я?",
        options: ["Тишина", "Тень", "Свет"],
        answer: "Тишина",
        difficulty: "expert"
    },
    {
        riddle: "Что соединяет два имени, но разделяет двух людей?",
        options: ["Буква 'И'", "Дорога", "Секрет"],
        answer: "Буква 'И'",
        difficulty: "expert"
    },
    {
        riddle: "Я всегда там, куда ты идешь, но никогда не прихожу. Что я?",
        options: ["Прошлое", "Будущее", "Путь"],
        answer: "Будущее",
        difficulty: "expert"
    },
    {
        riddle: "Чем больше меня, тем меньше видишь. Что я?",
        options: ["Темнота", "Туман", "Возраст"],
        answer: "Темнота",
        difficulty: "expert"
    }
];

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.querySelector('.splash-screen');
    const mainPage = document.querySelector('.main-page');
    const musicControl = document.querySelector('.music-control');
    const bgMusic = document.getElementById('bgMusic');
    
    const completedLevels = JSON.parse(localStorage.getItem('completedRiddles')) || [];
    
    createConstellations();
    
    if (CONFIG.musicEnabled) {
        bgMusic.volume = 0.3;
        musicControl.style.display = 'flex';
        musicControl.addEventListener('click', toggleMusic);
    } else {
        musicControl.style.display = 'none';
    }
    
    updateStats(completedLevels.length);
    
    setTimeout(() => {
        splashScreen.style.display = 'none';
        mainPage.style.display = 'block';
        generateLevelButtons(completedLevels);
        
        if (CONFIG.musicEnabled) {
            bgMusic.play().catch(() => {
                musicControl.textContent = '🎵';
            });
        }
    }, 3000);
    
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.modal-overlay').style.display = 'none';
        });
    });
    
    document.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === document.querySelector('.modal-overlay')) {
            e.target.style.display = 'none';
        }
    });
});

// Создание созвездий
function createConstellations() {
    const container = document.querySelector('.constellations');
    const count = 20;
    const symbols = ['✨', '⭐', '🌟', '💫', '⚡', '🌠', '☄️'];
    
    for (let i = 0; i < count; i++) {
        const constellation = document.createElement('div');
        constellation.className = 'constellation';
        constellation.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        constellation.style.left = `${Math.random() * 100}vw`;
        constellation.style.animationDuration = `${8 + Math.random() * 15}s`;
        constellation.style.animationDelay = `${Math.random() * 5}s`;
        constellation.style.fontSize = `${20 + Math.random() * 40}px`;
        constellation.style.color = `rgba(100, 200, 255, ${0.3 + Math.random() * 0.7})`;
        container.appendChild(constellation);
    }
}

// Управление музыкой
function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicControl = document.querySelector('.music-control');
    
    if (bgMusic.paused) {
        bgMusic.play();
        musicControl.textContent = '🔊';
    } else {
        bgMusic.pause();
        musicControl.textContent = '🎵';
    }
}

// Обновление статистики
function updateStats(completedCount) {
    document.getElementById('completed-count').textContent = completedCount;
    
    if (completedCount === 50) {
        document.getElementById('difficulty-indicator').innerHTML = '🏆 Мастер';
    } else if (completedCount >= 40) {
        document.getElementById('difficulty-indicator').innerHTML = '🔮 Эксперт';
    } else if (completedCount >= 25) {
        document.getElementById('difficulty-indicator').innerHTML = '⚡ Продвинутый';
    } else if (completedCount >= 10) {
        document.getElementById('difficulty-indicator').innerHTML = '📚 Ученик';
    } else {
        document.getElementById('difficulty-indicator').innerHTML = '🌱 Новичок';
    }
}

// Генерация кнопок уровней
function generateLevelButtons(completedLevels) {
    const grid = document.querySelector('.levels-grid');
    grid.innerHTML = '';
    
    riddles.forEach((riddle, index) => {
        const btn = document.createElement('button');
        btn.className = 'level-btn';
        btn.id = `level-${index + 1}`;
        
        const number = document.createElement('span');
        number.textContent = index + 1;
        btn.appendChild(number);
        
        const difficultyDot = document.createElement('span');
        difficultyDot.className = 'difficulty-dot';
        
        // Эмодзи сложности
        switch(riddle.difficulty) {
            case 'easy': difficultyDot.textContent = '🌱'; break;
            case 'medium': difficultyDot.textContent = '⚡'; break;
            case 'hard': difficultyDot.textContent = '🔮'; break;
            case 'expert': difficultyDot.textContent = '🏆'; break;
        }
        
        btn.appendChild(difficultyDot);
        
        if (completedLevels.includes(index)) {
            btn.classList.add('completed');
            btn.onclick = () => showRiddle(index);
        } else {
            btn.addEventListener('click', () => openRiddle(index));
        }
        
        grid.appendChild(btn);
    });
}

// Открытие загадки
function openRiddle(index) {
    const riddle = riddles[index];
    const modal = document.querySelector('.modal-overlay');
    
    document.getElementById('current-level').textContent = index + 1;
    document.getElementById('riddle-text').textContent = riddle.riddle;
    
    // Установка бейджа сложности
    const badge = document.getElementById('difficulty-badge');
    badge.className = 'difficulty-badge';
    let difficultyText = '';
    switch(riddle.difficulty) {
        case 'easy': 
            badge.classList.add('difficulty-easy'); 
            difficultyText = '🌱 Легко';
            break;
        case 'medium': 
            badge.classList.add('difficulty-medium'); 
            difficultyText = '⚡ Средне';
            break;
        case 'hard': 
            badge.classList.add('difficulty-hard'); 
            difficultyText = '🔮 Сложно';
            break;
        case 'expert': 
            badge.classList.add('difficulty-expert'); 
            difficultyText = '🏆 Эксперт';
            break;
    }
    badge.textContent = difficultyText;
    
    // Создание вариантов ответов
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    // Перемешиваем варианты
    const shuffled = [...riddle.options].sort(() => Math.random() - 0.5);
    
    shuffled.forEach((option, i) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.innerHTML = `<span class="option-prefix">${String.fromCharCode(65 + i)}.</span> ${option}`;
        optionBtn.addEventListener('click', () => checkAnswer(index, option, optionBtn));
        optionsContainer.appendChild(optionBtn);
    });
    
    document.getElementById('feedback-message').innerHTML = '';
    modal.style.display = 'flex';
}

// Показ уже пройденной загадки
function showRiddle(index) {
    const riddle = riddles[index];
    const modal = document.querySelector('.modal-overlay');
    
    document.getElementById('current-level').textContent = index + 1;
    document.getElementById('riddle-text').textContent = riddle.riddle;
    
    const badge = document.getElementById('difficulty-badge');
    badge.className = 'difficulty-badge';
    let difficultyText = '';
    switch(riddle.difficulty) {
        case 'easy': 
            badge.classList.add('difficulty-easy'); 
            difficultyText = '🌱 Легко ✓';
            break;
        case 'medium': 
            badge.classList.add('difficulty-medium'); 
            difficultyText = '⚡ Средне ✓';
            break;
        case 'hard': 
            badge.classList.add('difficulty-hard'); 
            difficultyText = '🔮 Сложно ✓';
            break;
        case 'expert': 
            badge.classList.add('difficulty-expert'); 
            difficultyText = '🏆 Эксперт ✓';
            break;
    }
    badge.textContent = difficultyText;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    riddles[index].options.forEach((option, i) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        if (option === riddle.answer) {
            optionBtn.classList.add('selected-correct');
        }
        optionBtn.innerHTML = `<span class="option-prefix">${String.fromCharCode(65 + i)}.</span> ${option}`;
        optionBtn.disabled = true;
        optionsContainer.appendChild(optionBtn);
    });
    
    document.getElementById('feedback-message').innerHTML = '<span class="feedback-success">✓ Загадка разгадана!</span>';
    modal.style.display = 'flex';
}

// Проверка ответа
function checkAnswer(index, selectedOption, selectedBtn) {
    const riddle = riddles[index];
    const options = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback-message');
    
    // Блокируем все кнопки
    options.forEach(btn => {
        btn.disabled = true;
    });
    
    if (selectedOption === riddle.answer) {
        // Правильный ответ
        selectedBtn.classList.add('selected-correct');
        feedback.innerHTML = '<span class="feedback-success">✓ Правильно! Загадка разгадана!</span>';
        
        // Сохраняем прогресс
        const completedLevels = JSON.parse(localStorage.getItem('completedRiddles')) || [];
        if (!completedLevels.includes(index)) {
            completedLevels.push(index);
            localStorage.setItem('completedRiddles', JSON.stringify(completedLevels));
        }
        
        // Обновляем статистику
        updateStats(completedLevels.length);
        
        // Обновляем кнопку уровня
        const levelBtn = document.getElementById(`level-${index + 1}`);
        levelBtn.classList.add('completed');
        levelBtn.onclick = () => showRiddle(index);
        
        // Если все загадки пройдены
        if (completedLevels.length === 50) {
            setTimeout(() => {
                alert('🎉 Поздравляем! Вы разгадали все 50 загадок! Вы настоящий мастер интеллекта! 🧠');
            }, 500);
        }
    } else {
        // Неправильный ответ
        selectedBtn.classList.add('selected-wrong');
        
        // Подсвечиваем правильный ответ
        options.forEach(btn => {
            if (btn.textContent.includes(riddle.answer)) {
                btn.classList.add('selected-correct');
            }
        });
        
        feedback.innerHTML = '<span class="feedback-error">✗ Неправильно. Попробуйте другую загадку!</span>';
    }
}

// Сброс прогресса
function resetProgress() {
    const modal = document.createElement('div');
    modal.className = 'confirm-modal-overlay';
    modal.innerHTML = `
        <div class="confirm-modal">
            <h3>Сбросить весь прогресс?</h3>
            <p>Все разгаданные загадки будут сброшены, и вам придется начать заново.</p>
            <div class="confirm-buttons">
                <button class="confirm-btn confirm-yes">Да, сбросить</button>
                <button class="confirm-btn confirm-no">Нет, оставить</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Стили для модального окна подтверждения
    const style = document.createElement('style');
    style.textContent = `
        .confirm-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            backdrop-filter: blur(5px);
        }
        .confirm-modal {
            background: rgba(10, 10, 30, 0.95);
            padding: 30px;
            border-radius: 20px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 0 30px #00ffff;
            border: 2px solid #00ffff;
        }
        .confirm-modal h3 {
            color: #00ffff;
            margin-bottom: 15px;
            font-family: 'Orbitron', sans-serif;
        }
        .confirm-modal p {
            margin-bottom: 25px;
            color: #e0e0ff;
        }
        .confirm-buttons {
            display: flex;
            justify-content: center;
            gap: 15px;
        }
        .confirm-btn {
            padding: 12px 25px;
            border: 2px solid;
            border-radius: 30px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s;
            font-family: 'Orbitron', sans-serif;
            background: transparent;
        }
        .confirm-yes {
            color: #ff4d4d;
            border-color: #ff4d4d;
        }
        .confirm-yes:hover {
            background: #ff4d4d;
            color: black;
            box-shadow: 0 0 20px #ff4d4d;
        }
        .confirm-no {
            color: #00ffff;
            border-color: #00ffff;
        }
        .confirm-no:hover {
            background: #00ffff;
            color: black;
            box-shadow: 0 0 20px #00ffff;
        }
    `;
    document.head.appendChild(style);
    
    document.querySelector('.confirm-yes').addEventListener('click', () => {
        localStorage.removeItem('completedRiddles');
        location.reload();
    });
    
    document.querySelector('.confirm-no').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
}