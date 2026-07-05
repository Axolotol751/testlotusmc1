# Vanilla+ / LotusМС — сайт сервера

Статичный сайт на чистом HTML/CSS/JS, без сборщиков и зависимостей (кроме Google Fonts). Готов к загрузке на GitHub Pages как есть.

## Структура

```
lotus/
├── index.html              # разметка всех секций
├── css/
│   ├── tokens.css          # цвета, шрифты, отступы (переменные) — правь тут для смены темы
│   ├── base.css             # reset, глобальная типографика, film-grain оверлей
│   ├── components.css       # навигация, кнопки, контейнер, разделители
│   ├── sections.css         # hero / about / rules / shop / footer + их адаптив
│   └── animations.css       # scroll-reveal анимации
├── js/
│   ├── nav.js                # фон навбара при скролле + мобильное меню
│   ├── reveal.js              # появление блоков при скролле (IntersectionObserver)
│   └── smooth-scroll.js       # плавный скролл по якорям
├── assets/
│   └── favicon.svg
└── README.md
```

## Как задеплоить на GitHub Pages

1. Скопируй содержимое папки `lotus/` в репозиторий (например `Lotus`)
2. В настройках репозитория → Pages → Source: `main` branch, `/root`
3. Сайт появится на `https://axolotol751.github.io/Lotus/`

## Как менять

- **Цвета/шрифты** — все переменные в `css/tokens.css`
- **Текст правил** — прямо в `index.html`, секция `#rules`
- **Ссылки** (Telegram, владелец) — ищи `t.me/lotusmc` и `t.me/darknesskarma` по всему `index.html`
- **Товары в магазине** — добавляй новые `.shop-card` в секцию `#shop` по образцу карточки "Разбан"

## Локальный просмотр

Просто открой `index.html` в браузере — модули не используются, всё работает через file://.
