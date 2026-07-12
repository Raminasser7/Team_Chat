# 💬 Team Chat — Real-time Chat & Notifications

مشروع Team Chat بسيط: تسجيل دخول، رومات، شات لايف (Socket.io)، وإشعارات realtime لما حد يعمل mention لحد بـ `@`.

---

## 🧱 الـ Stack

| الجزء | التقنية |
|---|---|
| Backend | Node.js + Express |
| Real-time | Socket.io + `@socket.io/redis-adapter` |
| Database | PostgreSQL |
| Cache / Pub-Sub | Redis |
| Frontend | React + Vite + Tailwind CSS |
| Auth | JWT |

---

## 📂 هيكل المشروع

```
project/
├── backend/
│   ├── src/
│   │   ├── config/         # اتصال DB و Redis
│   │   ├── middleware/     # auth middleware (JWT)
│   │   ├── controllers/    # منطق auth / rooms / messages / notifications
│   │   ├── routes/         # REST endpoints
│   │   ├── sockets/        # منطق Socket.io (شات + notifications)
│   │   └── server.js       # نقطة تشغيل السيرفر
│   ├── sql/schema.sql      # الـ schema بتاع Postgres
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── api/            # axios + socket.io-client setup
    │   ├── context/        # Auth + Theme (dark/light) contexts
    │   ├── components/     # RoomList, ChatWindow, NotificationBell...
    │   └── pages/          # Login, Register, Chat
    ├── package.json
    └── .env.example
```

---

## ⚙️ متغيرات البيئة (Environment Variables)

### Backend (`backend/.env`)
```
PORT=5000
NODE_ENV=production
JWT_SECRET=<غيّرها لقيمة عشوائية طويلة>
JWT_EXPIRES_IN=7d
DATABASE_URL=postgresql://user:password@postgres_host:5432/team_chat
REDIS_URL=redis://redis_host:6379
CLIENT_ORIGIN=https://your-frontend-domain.com
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=https://your-backend-domain.com/api
VITE_SOCKET_URL=https://your-backend-domain.com
```

---

## 🐘 قاعدة البيانات

الـ schema موجود في `backend/sql/schema.sql`. شغّله مرة واحدة على الـ Postgres instance بتاعك:

```bash
psql "$DATABASE_URL" -f backend/sql/schema.sql
```

الجداول: `users`, `rooms`, `room_members`, `messages`, `notifications`.

---

## 🚀 التشغيل يدويًا (للتجربة المحلية قبل الـ containerize)

### Backend
```bash
cd backend
npm install
cp .env.example .env   # وعدّل القيم
npm run dev
```
السيرفر هيشتغل على `http://localhost:5000`، وفيه `/health` endpoint لعمل healthcheck.

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
هيشتغل على `http://localhost:5173`.

**⚠️ لازم Postgres و Redis يكونوا شغالين قبل ما تشغل الـ backend.**

---

## 🔌 ملاحظات مهمة للـ DevOps

1. **الـ Backend محتاج اتصال بـ Redis من قبل ما يبدأ يستقبل requests** (بيعمل `connectRedis()` الأول). لو عايز healthcheck دقيق في Docker، استخدم `/health` بعد ما تتأكد إن الـ Redis والـ Postgres جاهزين (depends_on + healthcheck في الـ compose).

2. **Socket.io + Redis Adapter**: لو عملت scale لأكتر من backend instance (replica)، لازم كلهم يتصلوا بنفس الـ Redis instance، عشان الرسائل تتوزع صح بين كل الـ instances. من غيره، اليوزر المتصل بـ instance A مش هيستقبل رسالة من يوزر متصل بـ instance B.

3. **Sticky Sessions**: لو حطيت الـ backend خلف load balancer (Nginx/HAProxy) مع أكتر من replica، هتحتاج تفعّل `sticky sessions` (session affinity) عشان الـ WebSocket handshake يفضل متصل بنفس الـ instance.

4. **Frontend build**: `npm run build` بيطلع static files في `frontend/dist` — تقدر تسيبهم خلف Nginx أو أي static hosting.

5. **CORS**: تأكد إن `CLIENT_ORIGIN` في الـ backend مطابق لدومين الفرونت اند فعليًا (مش `*` في production).

6. مفيش Dockerfile أو docker-compose في المشروع ده بالتصميم — الجزء ده سيبته ليك تعمله بطريقتك 🙂

---

## 🔔 إزاي الـ Notification شغالة

لما مستخدم يكتب `@اسم` في رسالة داخل روم، السيرفر بيدور على عضو في نفس الروم اسمه يطابق (case-insensitive)، ويحفظله notification في الداتابيز، وبعدين يبعتها realtime عن طريق socket لو كان متصل.

## 🌗 Dark/Light Mode

متحكم فيه عن طريق `ThemeContext` (كلاس `dark` على الـ `<html>`) ومحفوظ في `localStorage`، فمفيش وميض (flash) لما تعمل refresh.
