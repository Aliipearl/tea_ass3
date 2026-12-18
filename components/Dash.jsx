'use client';
import { useState } from 'react';
import { TRACKS, KN, TN, QUIZ, GEN, TIPS, getLog, clearLog } from '../lib/data';

const desc = (r) => r.t === 'tab' ? 'زار قسم ' + TN[r.d] : r.t === 'game' ? 'لعب لعبة' : r.t === 'task' ? 'أنجز واجبًا'
  : r.t === 'quiz' ? `نتيجة الامتحان ${r.d} من ${QUIZ.length}` : r.t === 'upload' ? 'رفع ملف الواجب: ' + r.d : 'فتح الامتحان';

export function Progress({ rows }) {
  const tabs = new Set(rows.filter((r) => r.t === 'tab').map((r) => r.d));
  const q = rows.filter((r) => r.t === 'quiz').map((r) => +r.d);
  const pct = Math.round((tabs.size / 4) * 100);
  const n = (t) => rows.filter((r) => r.t === t).length;
  return (
    <div className="card my-3 !text-right">
      <h3 className="text-xl font-black">📈 خط سير التقدم</h3>
      <div className="h-5 overflow-hidden rounded-full bg-gray-300"><div className="h-full bg-green-500" style={{ width: pct + '%' }} /></div>
      <p>زار {tabs.size} من 4 أقسام ({pct}%)</p>
      <p>🎮 ألعاب: {n('game')} • 🏠 واجبات منجزة: {n('task')} • 📤 ملفات مرفوعة: {n('upload')} • ✅ أفضل نتيجة: {q.length ? `${Math.max(...q)} من ${QUIZ.length}` : 'لم يختبر بعد'}</p>
      {rows.length ? <ul className="list-disc pr-6">{rows.slice(-8).reverse().map((r, i) => <li key={i}>{new Date(r.ts).toLocaleDateString('ar-EG')} — {desc(r)}</li>)}</ul> : <p>لا يوجد نشاط مسجل بعد.</p>}
    </div>
  );
}

export function ParentView({ user, onHome, onEnter }) {
  const t = TRACKS[user.k];
  const [rows] = useState(() => getLog().filter((r) => r.n.toLowerCase() === user.child.toLowerCase() && r.k === user.k));
  return (
    <div>
      <button className="btn !bg-yellow-300 !text-[#2b2d42]" onClick={onHome}>🏠 الرئيسية</button>
      <div className="card my-3"><div className="text-6xl">{t.icon}</div><h2 className="text-2xl font-black">مرحبًا {user.name}</h2>
        <p>متابعة: <b>{user.child}</b> • {KN[user.k]}</p></div>
      <Progress rows={rows} />
      <div className="card my-3 !text-right"><h3 className="text-xl font-black">🎯 أنشطة مناسبة لابنك</h3>
        {t.activity.map((x) => <div key={x} className="my-2 rounded-2xl bg-yellow-50 p-3 dark:bg-[#1d1b2e]">{x}</div>)}</div>
      <div className="card my-3 !text-right"><h3 className="text-xl font-black">📋 إرشادات لولي الأمر</h3>
        <ol className="list-decimal space-y-1 pr-6">{[...GEN, ...TIPS[user.k]].map((x) => <li key={x}>{x}</li>)}</ol></div>
      <p className="text-center"><button className="btn" onClick={() => onEnter(user.k)}>ادخل البيئة التعليمية مع ابنك ←</button></p>
    </div>
  );
}

export function TeacherView({ user, onHome, onEnter }) {
  const [rows, setRows] = useState(() => getLog());
  const g = {}; rows.forEach((r) => { (g[r.n + '|' + r.k] = g[r.n + '|' + r.k] || []).push(r); });
  return (
    <div>
      <button className="btn !bg-yellow-300 !text-[#2b2d42]" onClick={onHome}>🏠 الرئيسية</button>
      <h2 className="mt-3 text-2xl font-black">👩‍🏫 {user.name}</h2><h3 className="text-xl font-black">تطور الطلاب</h3>
      {Object.keys(g).length ? Object.entries(g).map(([key, rs]) => { const [n, k] = key.split('|');
        return <div key={key}><h3 className="mt-3 text-lg font-black">🎓 {n} — {KN[k]}</h3><Progress rows={rs} /></div>; })
        : <div className="card my-3">لم يسجّل أي طالب نشاطًا بعد.</div>}
      <h3 className="text-xl font-black">البيئات التعليمية</h3>
      <div className="my-3 flex flex-wrap gap-2">{Object.entries(KN).map(([k, v]) => <button key={k} className="btn" onClick={() => onEnter(k)}>{TRACKS[k].icon} {v}</button>)}</div>
      <button className="btn !bg-red-500" onClick={() => { clearLog(); setRows([]); }}>🗑️ مسح السجل</button>
    </div>
  );
}
