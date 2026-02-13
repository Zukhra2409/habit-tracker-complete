# 🚀 ПОЛНАЯ ИНСТРУКЦИЯ ПО ЗАПУСКУ

## ⚡ Быстрый старт (5 минут)

### 1. Установка зависимостей

```bash
cd backend
npm install
```

### 2. Настройка MongoDB Atlas

1. Перейдите на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Создайте аккаунт (бесплатный)
3. Создайте новый кластер (выберите FREE tier)
4. Нажмите "Connect" → "Connect your application"
5. Скопируйте connection string

### 3. Настройка .env файла

Откройте файл `backend/.env` и замените:

```env
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/habittracker?retryWrites=true&w=majority

JWT_SECRET=замените-это-на-случайную-строку-минимум-32-символа

PORT=5002
NODE_ENV=development
CLIENT_URL=http://localhost:5002
```

**ВАЖНО:** Замените `YOUR_USERNAME` и `YOUR_PASSWORD` на ваши данные из MongoDB Atlas!

### 4. Запуск сервера

```bash
cd backend
npm start
```

Вы должны увидеть:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
📊 Database: habittracker
🚀 Server is running on port 5002
🌍 Environment: development
📡 API URL: http://localhost:5002/api
🌐 Frontend: http://localhost:5002
```

### 5. Откройте браузер

```
http://localhost:5002
```

---

## 📝 Подробная инструкция

### Шаг 1: Установка Node.js

Если у вас еще нет Node.js:

1. Скачайте с [nodejs.org](https://nodejs.org/)
2. Установите версию LTS (рекомендуется)
3. Проверьте установку:
```bash
node --version  # должно показать v18.x.x или выше
npm --version   # должно показать 9.x.x или выше
```

### Шаг 2: Создание MongoDB Atlas аккаунта

#### 2.1 Регистрация
1. Перейдите на https://www.mongodb.com/cloud/atlas/register
2. Зарегистрируйтесь через Google/GitHub или email
3. Выберите "Build a Database"

#### 2.2 Создание кластера
1. Выберите **FREE** tier (M0 Sandbox)
2. Выберите регион ближайший к вам (например, Frankfurt для Европы)
3. Нажмите "Create Cluster"
4. Подождите 3-5 минут пока кластер создастся

#### 2.3 Настройка доступа
1. **Database Access:**
   - Нажмите "Database Access" в левом меню
   - Нажмите "Add New Database User"
   - Выберите "Password" authentication
   - Придумайте username и password (запомните их!)
   - Выберите роль "Read and write to any database"
   - Нажмите "Add User"

2. **Network Access:**
   - Нажмите "Network Access" в левом меню
   - Нажмите "Add IP Address"
   - Выберите "Allow Access from Anywhere" (0.0.0.0/0)
   - Нажмите "Confirm"

#### 2.4 Получение Connection String
1. Нажмите "Databases" в левом меню
2. Нажмите "Connect" на вашем кластере
3. Выберите "Connect your application"
4. Выберите Driver: **Node.js**, Version: **4.1 or later**
5. Скопируйте connection string

Он будет выглядеть так:
```
mongodb+srv://myuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

6. Замените `<password>` на ваш реальный пароль
7. Добавьте название базы данных после `.net/`:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/habittracker?retryWrites=true&w=majority
```

### Шаг 3: Настройка проекта

#### 3.1 Клонирование/Распаковка проекта
```bash
cd habit-tracker
```

#### 3.2 Установка зависимостей
```bash
cd backend
npm install
```

Это установит:
- express (веб-фреймворк)
- mongoose (MongoDB ODM)
- bcryptjs (хеширование паролей)
- jsonwebtoken (JWT токены)
- joi (валидация)
- cors (CORS policy)
- dotenv (environment variables)

#### 3.3 Настройка .env
Откройте `backend/.env` в текстовом редакторе:

```env
# Вставьте ваш connection string из MongoDB Atlas
MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/habittracker?retryWrites=true&w=majority

# Сгенерируйте случайную строку (минимум 32 символа)
# Можно использовать: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6

# Оставьте как есть
PORT=5002
NODE_ENV=development
CLIENT_URL=http://localhost:5002
```

**Генерация JWT_SECRET:**
В терминале выполните:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Скопируйте результат и вставьте в `.env`

### Шаг 4: Запуск и тестирование

#### 4.1 Запуск сервера
```bash
cd backend
npm start
```

**Если увидели ошибку подключения к MongoDB:**
```
❌ Error connecting to MongoDB: ...
```

Проверьте:
1. Правильно ли скопирован connection string
2. Заменили ли `<password>` на реальный пароль
3. Добавлен ли IP адрес в Network Access (0.0.0.0/0)
4. Создан ли database user с правами

#### 4.2 Тестирование API
В новом терминале:
```bash
cd backend
npm run test
```

Или протестируйте вручную:
```bash
curl http://localhost:5002/api
```

Должен вернуть:
```json
{
  "success": true,
  "message": "Habit Tracker API is running 🚀",
  "version": "1.0.0"
}
```

#### 4.3 Тестирование Frontend
Откройте браузер:
```
http://localhost:5002
```

Вы должны увидеть страницу редиректа → Login

### Шаг 5: Создание первого пользователя

1. Перейдите на `http://localhost:5002/register.html`
2. Заполните форму:
   - Username: testuser
   - Email: test@example.com
   - Password: password123
3. Нажмите "Register"
4. Должен произойти редирект на страницу Habits

### Шаг 6: Создание первой привычки

1. Нажмите "+ Add habit"
2. Заполните форму:
   - Title: Morning Exercise
   - Description: 30 min workout
   - Area: Fitness
   - Time of day: Morning
   - Target per day: 1
3. Нажмите "Create habit"

---

## 🐛 Решение проблем

### Проблема 1: "Cannot find module 'express'"
**Решение:**
```bash
cd backend
rm -rf node_modules
npm install
```

### Проблема 2: "Error connecting to MongoDB"
**Решение:**
1. Проверьте `.env` файл
2. Убедитесь, что заменили `<password>` на реальный пароль
3. Проверьте Network Access в MongoDB Atlas (должен быть 0.0.0.0/0)
4. Проверьте Database Access (пользователь должен существовать)

### Проблема 3: "Port 5002 is already in use"
**Решение:**
```bash
# Найдите процесс на порту 5002
lsof -ti:5002

# Убейте процесс
kill -9 $(lsof -ti:5002)

# Или измените порт в .env
PORT=5003
```

### Проблема 4: "Load failed" в браузере
**Решение:**
1. Убедитесь, что сервер запущен (`npm start` в backend/)
2. Откройте http://localhost:5002 (НЕ file://)
3. Проверьте консоль браузера (F12) на ошибки

### Проблема 5: "Invalid token" после логина
**Решение:**
1. Очистите localStorage в браузере:
   - F12 → Application → Local Storage → Clear All
2. Перезапустите сервер
3. Попробуйте зарегистрироваться заново

---

## 🎯 Проверка работоспособности

### ✅ Чеклист успешного запуска:

- [ ] Node.js установлен (node --version работает)
- [ ] MongoDB Atlas кластер создан
- [ ] Database User создан с правами read/write
- [ ] Network Access настроен (0.0.0.0/0)
- [ ] Connection string скопирован в .env
- [ ] JWT_SECRET сгенерирован и вставлен в .env
- [ ] npm install выполнен успешно
- [ ] npm start запускает сервер без ошибок
- [ ] http://localhost:5002 открывается в браузере
- [ ] Регистрация работает
- [ ] Логин работает
- [ ] Создание привычки работает
- [ ] Редактирование привычки работает
- [ ] Удаление привычки работает

---

## 🚀 Следующие шаги

1. **Деплой на Render/Railway** - см. README.md
2. **Добавление SMTP email** - для отправки писем при регистрации
3. **Добавление фич** - напоминания, графики, статистика
4. **Улучшение UI** - анимации, transitions

---

## 💡 Полезные команды

```bash
# Запуск в режиме разработки (с auto-reload)
npm run dev

# Запуск тестов
npm run test

# Проверка версий
node --version
npm --version

# Генерация JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Очистка и переустановка зависимостей
rm -rf node_modules package-lock.json
npm install

# Просмотр логов MongoDB
# (в MongoDB Atlas → Metrics → View Monitoring)
```

---

## 📞 Помощь

Если что-то не работает:

1. Проверьте все шаги выше
2. Посмотрите логи в терминале
3. Проверьте консоль браузера (F12)
4. Сравните свой .env с примером выше
5. Убедитесь, что MongoDB Atlas настроен правильно

---

**Удачи! 🎉**
