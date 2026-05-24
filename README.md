# Validation Server 🚀

سيرفر بسيط للـ validation يرجع رد JSON زي:
```json
{"valid":true,"reason":"ok","expires":"2099-12-31T23:59:59Z","sig":"..."}
```

## الـ Endpoints

| الرابط | الوصف |
|--------|--------|
| `/` | الصفحة الرئيسية |
| `/validate` | دايماً يرجع valid: true |
| `/check?key=KEY` | تحقق من مفتاح معين |

## طريقة الرفع على Railway (مجاناً)

### 1. ارفع الملفات على GitHub
- اعمل repo جديد على GitHub
- ارفع كل الملفات هاي فيه

### 2. افتح Railway
- روح على https://railway.app
- سجل بحسابك (مجاني)
- اضغط **New Project** ← **Deploy from GitHub repo**
- اختار الـ repo اللي رفعته

### 3. أضف Environment Variables (اختياري)
في Railway Dashboard → Variables:
```
SECRET_KEY=أي-كلمة-سر-خاصة-فيك
VALID_KEYS=key1,key2,key3
```

### 4. خذ الرابط
بعد الـ deploy، Railway بيعطيك رابط مجاني زي:
`https://your-project.up.railway.app`

## أمثلة

```
GET /validate
→ {"valid":true,"reason":"ok","expires":"2099-12-31T23:59:59Z","sig":"abc123..."}

GET /check?key=key123
→ {"valid":true,"reason":"ok","expires":"2099-12-31T23:59:59Z","sig":"xyz..."}

GET /check?key=wrongkey
→ {"valid":false,"reason":"invalid_key","expires":null,"sig":"..."}
```
