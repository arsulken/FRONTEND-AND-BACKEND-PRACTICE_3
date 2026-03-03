# Практическое занятие 3 — JSON и внешние API + Postman

Это готовый шаблон проекта под требования практики:
- Внутреннее API (CRUD `/users`) для тестов в Postman (≥ 3 запроса)
- Внешние API (OpenWeatherMap и ExchangeRate-API) — в коллекции Postman ≥ 5 запросов

## 1) Установка и запуск

```bash
npm i
npm run start
# или для автоперезапуска:
# npm run dev
```

Сервер: `http://localhost:3000`

## 2) Postman (что приложить в отчет)

В папке `postman/` лежат:
- коллекция `Practice3.postman_collection.json`
- окружение `Practice3.postman_environment.json`

### Импорт
1. Postman → **Import** → выбери два JSON файла из `postman/`
2. В правом верхнем углу Postman выбери Environment: **Practice3**
3. Заполни переменные:
   - `openWeatherKey` (ключ OpenWeatherMap)
   - `exchangeRateKey` (ключ ExchangeRate-API)

### Запросы (минимум)
- Внутренние (на свой сервер): `GET /users`, `GET /users/:id`, `POST /users`
- Внешние: 3 запроса к погоде + 2 запроса к курсам валют (в коллекции уже есть 5)

## 3) Куда вставлять скриншоты
- Положи скриншоты результатов отправки запросов в папку `screenshots/`
- Затем вставь их в `report/REPORT.md` (там есть места/названия).

## 4) Дополнительно (по желанию)
Есть прокси-эндпоинты на внешние API:
- `GET /external/weather?city=Moscow`
- `GET /external/rates?base=USD`
Чтобы работало — создай `.env` по примеру `.env.example`.

