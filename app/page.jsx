'use client';
import { useState, useEffect } from 'react';
import Home from '../components/Home';
import Env from '../components/Env';
import { ParentView, TeacherView } from '../components/Dash';
import { speak } from '../lib/data';

export default function Page() {
  const [view, setView] = useState('home'), [user, setUser] = useState(null), [env, setEnv] = useState(null);
  const [fs, setFs] = useState(18), [dark, setDark] = useState(false);
  useEffect(() => { setDark(window.matchMedia('(prefers-color-scheme: dark)').matches); }, []);
  useEffect(() => { document.documentElement.style.fontSize = fs + 'px'; }, [fs]);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  const home = () => { setView('home'); setUser(null); setEnv(null); try { speechSynthesis.cancel(); } catch (e) {} };
  const enter = (k) => { setEnv(k); setView('env'); };
  return (
    <>
      <header className="rounded-b-[36px] bg-gradient-to-br from-violet-500 to-sky-500 px-3 py-4 text-center text-white">
        <h1 className="text-3xl font-black">🌈 تعلم</h1><p>نتعلم ونلعب ونكبر معًا</p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button className="btn !bg-white/25" aria-label="تكبير الخط" onClick={() => setFs(Math.min(28, fs + 2))}>A+</button>
          <button className="btn !bg-white/25" aria-label="تصغير الخط" onClick={() => setFs(Math.max(14, fs - 2))}>A-</button>
          <button className="btn !bg-white/25" onClick={() => setDark(!dark)}>🌗 الألوان</button>
          <button className="btn !bg-white/25" onClick={() => speak(document.querySelector('main').innerText.slice(0, 600))}>🔊 اقرأ لي</button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl p-4" aria-live="polite">
        {view === 'home' && <Home
          onStudent={(n, k) => { setUser({ role: 'student', name: n }); enter(k); }}
          onParent={(n, c, k) => { setUser({ role: 'parent', name: n, child: c, k }); setView('parent'); }}
          onTeacher={(n) => { setUser({ role: 'teacher', name: n }); setView('teacher'); }} />}
        {view === 'env' && <Env key={env} user={user} k={env} onHome={home} />}
        {view === 'parent' && <ParentView user={user} onHome={home} onEnter={enter} />}
        {view === 'teacher' && <TeacherView user={user} onHome={home} onEnter={enter} />}
      </main>
      <footer className="p-5 text-center opacity-80">تعلم • مصادر التعلم لذوي الاحتياجات الخاصة 💛</footer>
    </>
  );
}
