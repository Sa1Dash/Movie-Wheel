const BYBIT_DONATE = {
  uid: "", // при желании впиши свой UID, чтобы показать бейдж
  qrSrc: "bybit-qr.png",
  url: "https://www.bybit.com/invite?ref=VGEDV6W",
  ctaText: "Открыть Bybit "
};

const DEFAULT_MOVIES = [
  { title: "Проект «Конец света»", genre: "Фантастика", rating: "IMDb 8.2 / КП 8.4", desc: "Школьный учитель приходит в себя на космическом корабле и должен спасти Землю." },
  { title: "Одиссея", genre: "Приключения", rating: "IMDb 8.3 / КП 8.0", desc: "Масштабная экранизация Гомера от Кристофера Нолана с Мэттом Дэймоном." },
  { title: "Человек-паук: Новый день", genre: "Боевик", rating: "IMDb 7.8 / КП 7.9", desc: "Питер Паркер начинает с нуля в Нью-Йорке, где его никто не помнит." },
  { title: "Обитель зла (2026)", genre: "Ужасы", rating: "Новинка", desc: "Перезапуск от Зака Креггера про курьера в эпицентре вспышки Т-вируса." },
  { title: "28 лет спустя: Храм костей", genre: "Ужасы", rating: "IMDb 7.2", desc: "Мрачное продолжение культовой зомби-серии." },
  { title: "Обсессия", genre: "Ужасы", rating: "Новинка", desc: "Комедийная неловкость перерастает в жёсткий хоррор из-за сбывшегося желания." },
  { title: "Грязные деньги", genre: "Боевик", rating: "Новинка", desc: "Новый экшен Гая Ричи про команду спецагентов и миллиард долларов." },
  { title: "Жена и пес", genre: "Боевик", rating: "Новинка", desc: "Британская аристократия и фирменный стиль Гая Ричи." },
  { title: "Дюна: Мессия", genre: "Фантастика", rating: "Топ-ожиданий", desc: "Продолжение саги об Арракисе и тяжёлая цена власти Пола Атрейдеса." },
  { title: "Аватар: Огонь и пепел", genre: "Фантастика", rating: "IMDb 7.6", desc: "Новое путешествие по Пандоре с акцентом на кланы огня." },
  { title: "Улыбка 2", genre: "Ужасы", rating: "IMDb 6.7", desc: "Проклятие выходит на сцену мирового тура — психологический хоррор с давлением." },
  { title: "Астрал: Красная дверь", genre: "Ужасы", rating: "КП 6.3", desc: "Возвращение семьи Ламберт к тёмным тайнам астрала." },
  { title: "Главный герой", genre: "Комедия", rating: "IMDb 7.1 / КП 7.4", desc: "NPC из открытого мира внезапно осознаёт себя и ломает сценарий игры." },
  { title: "Джентльмены", genre: "Комедия", rating: "IMDb 7.8 / КП 8.5", desc: "Криминальная комедия с плотными диалогами и жёстким юмором." },
  { title: "Безумный Макс: Дорога ярости", genre: "Боевик", rating: "IMDb 8.1 / КП 7.9", desc: "Беспрерывная погоня по пустоши с живыми трюками и рёвом моторов." },
  { title: "Интерстеллар", genre: "Фантастика", rating: "IMDb 8.7 / КП 8.6", desc: "Экспедиция сквозь кротовую нору ради спасения человечества." },
  { title: "Начало", genre: "Фантастика", rating: "IMDb 8.8 / КП 8.7", desc: "Ограбление внутри многослойных снов, где любая ошибка стоит рассудка." },
  { title: "Побег из Шоушенка", genre: "Драма", rating: "IMDb 9.3 / КП 9.1", desc: "История десятилетий терпения, дружбы и тихого расчёта." },
  { title: "Остров проклятых", genre: "Триллер", rating: "IMDb 8.2 / КП 8.5", desc: "Расследование на изолированном острове, где нельзя верить даже себе." },
  { title: "Поймай меня, если сможешь", genre: "Комедия", rating: "IMDb 8.1 / КП 8.5", desc: "Игра в кошки-мышки между молодым аферистом и агентом ФБР." },
  { title: "Бегущий по лезвию 2049", genre: "Фантастика", rating: "IMDb 8.0 / КП 7.8", desc: "Неоновый киберпанк, тяжёлый саундтрек и поиск ответа на вопрос о памяти." },
  { title: "Прибытие", genre: "Фантастика", rating: "IMDb 7.9 / КП 7.8", desc: "Лингвист пытается понять язык пришельцев до того, как мир начнёт войну." },
  { title: "Район № 9", genre: "Фантастика", rating: "IMDb 7.9 / КП 7.7", desc: "Псевдодокументальный фантастический триллер о карантинном секторе." },
  { title: "Чужой: Ромул", genre: "Ужасы", rating: "IMDb 7.1 / КП 7.2", desc: "Команда молодых колонистов заглядывает на заброшенную станцию." },
  { title: "Сияние", genre: "Ужасы", rating: "IMDb 8.4 / КП 8.0", desc: "Зимняя изоляция в пустом отеле постепенно сводит с ума." },
  { title: "Реинкарнация", genre: "Ужасы", rating: "IMDb 7.3 / КП 6.8", desc: "Семейная трагедия оборачивается пугающим ритуалом." },
  { title: "Субстанция", genre: "Ужасы", rating: "IMDb 7.3 / КП 7.3", desc: "Жёсткий боди-хоррор и сатира на культ вечной молодости." },
  { title: "Джон Уик 4", genre: "Боевик", rating: "IMDb 7.7 / КП 7.6", desc: "Неоновые перестрелки, каскадёры и попытка выкупить свободу." },
  { title: "Гнев человеческий", genre: "Боевик", rating: "IMDb 7.1 / КП 7.6", desc: "Холодная месть инкассатора с фирменным монтажом Гая Ричи." },
  { title: "Схватка", genre: "Боевик", rating: "IMDb 8.3 / КП 8.0", desc: "Эталонное противостояние профи-грабителя и детектива в Лос-Анджелесе." },
  { title: "Маска", genre: "Комедия", rating: "IMDb 6.9 / КП 7.9", desc: "Безумная классика с Джимом Керри для лёгкого вечера." },
  { title: "Однажды в Голливуде", genre: "Комедия", rating: "IMDb 7.6 / КП 7.7", desc: "Ностальгический портрет конца 1960-х с резким финалом." },
  { title: "Властелин колец: Братство Кольца", genre: "Приключения", rating: "IMDb 8.9 / КП 8.6", desc: "Начало большого похода через Средиземье." },
  { title: "Индиана Джонс и последний крестовый поход", genre: "Приключения", rating: "IMDb 8.2 / КП 8.1", desc: "Бодрое приключение с отличной химией между героями." },
  { title: "Паразиты", genre: "Триллер", rating: "IMDb 8.5 / КП 8.0", desc: "Социальная сатира, которая незаметно превращается в ледяной триллер." },
  { title: "Семь", genre: "Триллер", rating: "IMDb 8.6 / КП 8.3", desc: "Дождливый нуар и расследование серии изощрённых преступлений." },
  { title: "Бойцовский клуб", genre: "Драма", rating: "IMDb 8.8 / КП 8.7", desc: "Подпольный клуб, потеря границ и жёсткий пересмотр реальности." },
  { title: "Зелёная миля", genre: "Драма", rating: "IMDb 8.6 / КП 9.1", desc: "Тяжёлая и тёплая история в блоке смертников с нотками чуда." },
  { title: "Пираты Карибского моря: Проклятие Чёрной жемчужины", genre: "Приключения", rating: "IMDb 8.1 / КП 8.4", desc: "Морские погони, проклятое золото и харизма Джека Воробья." },
  { title: "Выживший", genre: "Приключения", rating: "IMDb 8.0 / КП 7.8", desc: "Ледяная борьба за жизнь на дикой границе ради мести." },
  { title: "Пленницы", genre: "Триллер", rating: "IMDb 8.1 / КП 7.8", desc: "Пропажа детей запускает отчаянный и мрачный допрос." },
  { title: "Зодиак", genre: "Триллер", rating: "IMDb 7.7 / КП 7.4", desc: "Десятилетия одержимости нераскрытым шифром серийного убийцы." }
];

const COLORS = [
  "#ff4d4f", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899",
  "#06b6d4", "#ef4444", "#6366f1", "#14b8a6", "#f97316", "#a855f7"
];

const STORAGE_CUSTOM = "movie_wheel_custom_v1";
const STORAGE_HIDDEN = "movie_wheel_hidden_v1";

let customMovies = JSON.parse(localStorage.getItem(STORAGE_CUSTOM) || "[]");
let hiddenTitles = new Set(JSON.parse(localStorage.getItem(STORAGE_HIDDEN) || "[]"));

let currentGenre = "Все";
let pool = [];
let angle = 0;
let spinning = false;
let lastIndex = -1;
let audioCtx = null;

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const resultEl = document.getElementById("result");
const filtersEl = document.getElementById("filters");
const poolCounterEl = document.getElementById("poolCounter");

const bybitUidBadge = document.getElementById("bybitUidBadge");
const bybitQrImg = document.getElementById("bybitQrImg");
const bybitQrFallback = document.getElementById("bybitQrFallback");
const bybitLinkBtn = document.getElementById("bybitLinkBtn");

function renderBybitDonate() {
  if (bybitQrImg && BYBIT_DONATE.qrSrc) {
    bybitQrImg.onerror = () => {
      bybitQrImg.hidden = true;
      if (bybitQrFallback) bybitQrFallback.hidden = false;
    };
    bybitQrImg.onload = () => {
      bybitQrImg.hidden = false;
      if (bybitQrFallback) bybitQrFallback.hidden = true;
    };
    bybitQrImg.src = BYBIT_DONATE.qrSrc;
  }
  if (bybitUidBadge) {
    if (BYBIT_DONATE.uid) {
      bybitUidBadge.textContent = `UID: ${BYBIT_DONATE.uid}`;
      bybitUidBadge.hidden = false;
    } else {
      bybitUidBadge.hidden = true;
    }
  }
  if (bybitLinkBtn) {
    const rawUrl = (BYBIT_DONATE.url || "https://www.bybit.com/invite?ref=VGEDV6W").trim();
    bybitLinkBtn.href = /^https?:\/\//i.test(rawUrl) ? rawUrl : "https://www.bybit.com/invite?ref=VGEDV6W";
    if (BYBIT_DONATE.ctaText) {
      bybitLinkBtn.textContent = BYBIT_DONATE.ctaText;
    }
  }
}

function getAllMovies() {
  return [...DEFAULT_MOVIES, ...customMovies];
}

function saveState() {
  localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(customMovies));
  localStorage.setItem(STORAGE_HIDDEN, JSON.stringify([...hiddenTitles]));
}

function playTick() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(620, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.03);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.035);
}

function updatePool() {
  pool = getAllMovies().filter(
    (m) => !hiddenTitles.has(m.title) && (currentGenre === "Все" || m.genre === currentGenre)
  );
  if (poolCounterEl) {
    poolCounterEl.textContent = `в барабане: ${pool.length}`;
  }
  drawWheel();
  spinBtn.disabled = pool.length === 0;
}

function renderFilters() {
  const genres = ["Все", ...new Set(getAllMovies().map((m) => m.genre))];
  filtersEl.innerHTML = "";
  genres.forEach((g) => {
    const b = document.createElement("button");
    b.textContent = g;
    if (g === currentGenre) b.className = "active";
    b.onclick = () => {
      if (spinning) return;
      currentGenre = g;
      renderFilters();
      updatePool();
    };
    filtersEl.appendChild(b);
  });
}

function drawWheel() {
  const r = canvas.width / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!pool.length) {
    ctx.fillStyle = "#9ca3af";
    ctx.font = "20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Фильмы закончились", r, r);
    return;
  }

  const step = (Math.PI * 2) / pool.length;
  const fontSize = pool.length > 24 ? 10 : pool.length > 14 ? 12 : 16;
  const maxLen = pool.length > 24 ? 13 : pool.length > 14 ? 15 : 18;

  pool.forEach((m, i) => {
    const start = angle + i * step;
    const end = start + step;

    ctx.beginPath();
    ctx.moveTo(r, r);
    ctx.arc(r, r, r - 6, start, end);
    ctx.fillStyle = COLORS[i % COLORS.length];
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#0e0f14";
    ctx.stroke();

    ctx.save();
    ctx.translate(r, r);
    ctx.rotate(start + step / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.font = `bold ${fontSize}px system-ui`;
    const label = m.title.length > maxLen ? m.title.slice(0, maxLen) + "…" : m.title;
    ctx.fillText(label, r - 20, fontSize / 3);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(r, r, 22, 0, Math.PI * 2);
  ctx.fillStyle = "#0e0f14";
  ctx.fill();
}

function getCurrentIndex() {
  const step = (Math.PI * 2) / pool.length;
  const pointer = (Math.PI * 1.5 - angle) % (Math.PI * 2);
  const norm = (pointer + Math.PI * 2) % (Math.PI * 2);
  return Math.floor(norm / step) % pool.length;
}

spinBtn.onclick = () => {
  if (spinning || pool.length === 0) return;
  spinning = true;
  spinBtn.disabled = true;
  resultEl.hidden = true;

  const duration = 3800 + Math.random() * 1200;
  const startAngle = angle;
  const extra = Math.PI * 2 * (6 + Math.random() * 4);
  const startTime = performance.now();

  function frame(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 4);
    angle = startAngle + extra * ease;
    drawWheel();

    const idx = getCurrentIndex();
    if (idx !== lastIndex) {
      playTick();
      lastIndex = idx;
    }

    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      spinning = false;
      spinBtn.disabled = false;
      const movie = pool[idx];
      document.getElementById("resTitle").textContent = movie.title;
      document.getElementById("resMeta").textContent = `${movie.genre} • ${movie.rating}`;
      document.getElementById("resDesc").textContent = movie.desc || "Без описания.";
      resultEl.hidden = false;

      document.getElementById("seenBtn").onclick = () => {
        hiddenTitles.add(movie.title);
        saveState();
        resultEl.hidden = true;
        updatePool();
      };
    }
  }

  requestAnimationFrame(frame);
};

document.getElementById("addForm").onsubmit = (e) => {
  e.preventDefault();
  const title = document.getElementById("movieTitle").value.trim();
  const genre = document.getElementById("movieGenre").value;
  const desc = document.getElementById("movieDesc").value.trim();
  if (!title) return;

  const exists = getAllMovies().some((m) => m.title.toLowerCase() === title.toLowerCase());
  if (exists) {
    alert("Такой фильм уже есть в списке.");
    return;
  }

  customMovies.push({ title, genre, rating: "Свой список", desc });
  saveState();
  e.target.reset();
  renderFilters();
  updatePool();
};

document.getElementById("resetBtn").onclick = () => {
  hiddenTitles.clear();
  saveState();
  updatePool();
};

renderBybitDonate();
renderFilters();
updatePool();