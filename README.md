# MVP Inventory App

## Stack
- Backend: FastAPI + SQLAlchemy async + SQLite
- Frontend: Next.js 15 + Tailwind + Zustand

## Chạy local

### Backend
```
cd backend
pip install -e .
uvicorn app.main:app --reload --port 8000
# → http://localhost:8000/docs
```

### Frontend
```
cd frontend
npm install && npm run dev
# → http://localhost:3000
```

## Tài khoản mặc định (auto-seed)
- admin@example.com / admin123  (role: admin)
- user@example.com  / user123   (role: user)

## Lỗi cố tình (7 bugs)
| # | File | Lỗi |
|---|------|-----|
| 1 | api/deps.py | JWT alg:none bypass |
| 2 | schemas/item.py + repositories/item_repository.py | Mass Assignment — cost_price |
| 3 | repositories/item_repository.py | Business Logic — tồn kho âm |
| 4 | schemas/item.py | Excessive Data Exposure — cost_price lộ ra ngoài |
| 5 | core/security.py | Insecure Randomness — math/rand |
| 6 | api/auth.py | Open Redirect sau login |
| 7 | api/reports.py | Missing Admin Access Control |

> ⚠️ Repo này chứa lỗi **cố tình**. Không dùng production.
