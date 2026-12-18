'use client';
import { useState } from 'react';
import { KN, TEACHERS, TPH } from '../lib/data';

const clean = (s) => s.replace(/[|]/g, '').trim();
const Field = ({ label, children }) => <label className="mt-2 block text-right font-bold">{label}{children}</label>;
const Select = ({ value, onChange }) => (
  <select required className="inp" value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="">اختر...</option>{Object.entries(KN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
  </select>);

export default function Home({ onStudent, onParent, onTeacher }) {
  const [s, setS] = useState({ n: '', k: '' }), [p, setP] = useState({ n: '', c: '', k: '' }), [t, setT] = useState({ n: '', pw: '' });
  const [err, setErr] = useState('');
  const teacher = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t.pw));
      const h = [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
      if (h !== TPH) { setErr('كلمة المرور غير صحيحة، حاول مرة أخرى.'); setT({ ...t, pw: '' }); return; }
    } catch (x) { setErr('تعذّر التحقق من كلمة المرور في هذا المتصفح.'); return; }
    onTeacher(t.n);
  };
  return (
    <div>
      <h2 className="mb-4 text-center text-2xl font-black">أهلًا بك! اختر بوابتك 👇</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <form className="card border-[5px] border-green-400" onSubmit={(e) => { e.preventDefault(); onStudent(clean(s.n), s.k); }}>
          <div className="text-6xl">🎓</div><h3 className="text-xl font-black">الطالب</h3>
          <Field label="اسم الطالب"><input required className="inp" value={s.n} onChange={(e) => setS({ ...s, n: e.target.value })} /></Field>
          <Field label="الإعاقة"><Select value={s.k} onChange={(k) => setS({ ...s, k })} /></Field>
          <button className="btn mt-3 w-full">ادخل للتعلم ←</button></form>
        <form className="card border-[5px] border-red-400" onSubmit={(e) => { e.preventDefault(); onParent(clean(p.n), clean(p.c), p.k); }}>
          <div className="text-6xl">👨‍👩‍👧</div><h3 className="text-xl font-black">ولي الأمر</h3>
          <Field label="اسم ولي الأمر"><input required className="inp" value={p.n} onChange={(e) => setP({ ...p, n: e.target.value })} /></Field>
          <Field label="اسم الطالب"><input required className="inp" value={p.c} onChange={(e) => setP({ ...p, c: e.target.value })} /></Field>
          <Field label="إعاقة الطالب"><Select value={p.k} onChange={(k) => setP({ ...p, k })} /></Field>
          <button className="btn mt-3 w-full">افتح متابعة ابني ←</button></form>
        <form className="card border-[5px] border-sky-400" onSubmit={teacher}>
          <div className="text-6xl">👩‍🏫</div><h3 className="text-xl font-black">المعلمون</h3>
          <Field label="اختر حسابك">
            <select required className="inp" value={t.n} onChange={(e) => setT({ ...t, n: e.target.value })}>
              <option value="">اختر...</option>{TEACHERS.map((x) => <option key={x}>{x}</option>)}</select></Field>
          <Field label="كلمة المرور"><input required type="password" autoComplete="off" className="inp" value={t.pw} onChange={(e) => setT({ ...t, pw: e.target.value })} /></Field>
          <p role="alert" className="my-1 font-bold text-red-600">{err}</p>
          <button className="btn mt-2 w-full">دخول لوحة المتابعة ←</button></form>
      </div>
    </div>
  );
}
