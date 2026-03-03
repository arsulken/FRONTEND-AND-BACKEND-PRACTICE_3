Ссылка на сайт: https://arsulken.github.io/FRONTEND-AND-BACKEND-PRACTICE_1/

# Практическая работа №1 — CSS-препроцессоры

**Дисциплина:** Фронтенд и бэкенд разработка  
**Задание:** Карточка товара на SASS

## Что реализовано

- Карточка товара с изображением, названием, описанием и кнопкой
- Использованы **переменные** (`$primary-color`, `$text-color`, `$card-bg`, `$border-radius`)
- Использован **миксин** `box-shadow` для кросс-браузерной тени
- **Вложенная структура** селекторов по методологии BEM

## Структура проекта

```
practice_01/
├── index.html
├── scss/
│   └── styles.scss   ← исходный файл препроцессора
├── css/
│   └── styles.css    ← скомпилированный CSS
└── README.md
```

## Компиляция SCSS в CSS

```bash
npm install -g sass
sass scss/styles.scss css/styles.css
```
