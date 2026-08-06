"use client";
import { useState } from "react";
import { authService } from "@/services/authService";
import { useAuthStore } from "@/stores/authStore";

export default function AuthPage() {
  const [tab, setTab] = useState<"login"|"register">("login");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [username, setUsername] = useState(""); const [msg, setMsg] = useState("");
  const { setAuth } = useAuthStore();

  const login = async () => {
    try {
      const data = await authService.login(email, password);
      setAuth(data.access_token, data.role); setMsg(`Xin chào! Role: ${data.role}`);
    } catch { setMsg("Sai thông tin đăng nhập"); }
  };
  const register = async () => {
    try { await authService.register(username, email, password); setMsg("Đăng ký OK!"); setTab("login"); }
    catch { setMsg("Đăng ký thất bại"); }
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      <div className="text-sm text-gray-400 bg-gray-800 rounded p-3">
        Tài khoản mặc định: <b>admin@example.com / admin123</b> (admin) | <b>user@example.com / user123</b> (user)
      </div>
      <div className="flex gap-2">
        {(["login","register"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded text-sm ${tab===t?"bg-blue-600 text-white":"bg-gray-700 text-gray-300"}`}>
            {t==="login"?"Đăng nhập":"Đăng ký"}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {tab === "register" && <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2"/>}
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2"/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mật khẩu" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2"/>
        <button onClick={tab==="login"?login:register} className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded text-white">
          {tab==="login"?"Đăng nhập":"Đăng ký"}
        </button>
      </div>
      {msg && <p className="text-yellow-400 text-sm">{msg}</p>}
    </div>
  );
}
