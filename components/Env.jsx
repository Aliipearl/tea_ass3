'use client';
import { useState, useEffect } from 'react';
import { TRACKS, ANIMALS, QUIZ, TASKS, LINKS, TN, BL, dotsOf, speak, log, COLORS } from '../lib/data';

const GameLinks = ({ onClick }) => (
  <div className="mt-4 space-y-2">
    {LINKS.games.map(([name, url]) => (
      <a key={url} href={url} target="_blank" rel="noopener" onClick={onClick}
        className="btn block !bg-green-500 text-center">{name}</a>
    ))}
  </div>
);

function Braille() {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-black">⠃⠗⠁⠊⠇ أساسيات برايل</h3>
      <ol className="my-2 list-decimal space-y-1 pr-6">
        <li>برايل طريقة كتابة بالنقاط البارزة نقرؤها بأطراف الأصابع.</li>
        <li>كل حرف يُكتب في «خلية» فيها 6 نقاط في عمودين. العمود الأول نقاطه 1 و2 و3 من أعلى إلى أسفل، والعمود الثاني 4 و5 و6.</li>
        <li>لكل حرف شكل خاص من النقاط البارزة، مثل: الألف = النقطة 1 فقط.</li>
        <li>نقرأ بإصبع السبابة من اليسار إلى اليمين.</li>
        <li>اضغط على أي حرف لتسمع اسمه ونقاطه.</li>
      </ol>
      <div className="grid grid-cols-4 gap-2">
        {BL.map(([l, g]) => (
          <button key={l} onClick={() => speak(`حرف ${l}. النقاط: ${dotsOf(g).join('، ')}`)}
            aria-label={`حرف ${l}، النقاط ${dotsOf(g).join(' و ')}`}
            className="btn !bg-violet-500 !rounded-2xl text-xl">
            {l}<br /><span className="text-3xl">{g}</span>
          </button>
        ))}
      </div>
      <p className="note mt-3">🏠 في الواجب المنزلي ستكتب كلمة «باب»: ب {dotsOf('⠃').join('-')}، ا {dotsOf('⠁').join('-')}، ب {dotsOf('⠃').join('-')}.</p>
    </div>
  );
}

function Lesson({ t }) {
  const [i, setI] = useState(0);
  const text = 'درس اليوم: الحيوانات. ' + ANIMALS.map((a) => a[1]).join('، ') + '. كل حيوان له شكل وصوت ومكان يعيش فيه.';
  if (t.lesson === 'cards')
    return (<div><h3 className="text-xl font-black">درس: الحيوانات حولنا 🐾</h3><p>اضغط على كل بطاقة لتسمع اسمها. ننظر، نسمع، ثم نكرر.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">{ANIMALS.map(([e, n]) => <button key={n} className="tile" onClick={() => speak(n)}>{e}<small>{n}</small></button>)}</div>
      <p className="note mt-3">💡 الشرح مقسّم إلى أجزاء صغيرة، وكل جزء بصورة كبيرة وكلمة واحدة لتسهيل التذكّر.</p></div>);
  if (t.lesson === 'visual')
    return (<div><h3 className="text-xl font-black">درس: الحيوانات حولنا 🐾</h3><p>كل حيوان له صورة وكلمة مكتوبة وإشارة.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">{ANIMALS.map(([e, n]) => <div key={n} className="tile text-center">{e}<small>{n}</small><small>🤟 إشارة: {n}</small></div>)}</div>
      <p className="note mt-3">📌 مكان مخصص لإضافة فيديو لغة الإشارة لكل كلمة. كل الشرح مكتوب ومصوّر، بلا اعتماد على الصوت.</p></div>);
  if (t.lesson === 'autism')
    return (<div><h3 className="text-xl font-black">جدول الدرس 🗓️</h3>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">{[['1️⃣👀', 'أنظر للصورة'], ['2️⃣👂', 'أسمع الاسم'], ['3️⃣🗣️', 'أكرر الكلمة'], ['4️⃣🧘', 'استراحة']].map(([e, n]) => <div key={n} className="tile text-center">{e}<small>{n}</small></div>)}</div>
      <h3 className="mt-4 text-xl font-black">الآن: الحيوانات 🐾</h3><p>بطاقة واحدة في كل مرة، وبهدوء.</p>
      <div className="tile mx-auto my-3 max-w-xs text-center">{ANIMALS[i][0]}<small>{ANIMALS[i][1]}</small></div>
      <div className="flex gap-2"><button className="btn" onClick={() => setI((i + 1) % ANIMALS.length)}>التالي ➡️</button>
        <button className="btn !bg-green-500" onClick={() => speak(ANIMALS[i][1])}>🔊 اسمع (اختياري)</button></div>
      <p className="note mt-3">📌 الدرس بلا أصوات مفاجئة، ويمكنك تخطي الصوت. لا شيء يتغير من تلقاء نفسه.</p></div>);
  return (<div><h3 className="text-xl font-black">درس مسموع: الحيوانات 🎧</h3><p>{text}</p>
    <div className="my-2 flex gap-2"><button className="btn" onClick={() => speak(text)}>▶️ استمع للشرح</button>
      <button className="btn !bg-red-500" onClick={() => speechSynthesis.cancel()}>⏹️ إيقاف</button></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{ANIMALS.map(([, n]) => <button key={n} className="btn" onClick={() => speak(n)}>اسمع: {n}</button>)}</div>
    <p className="note mt-3">📌 الصوت الحالي صوت آلي من المتصفح. يمكن استبداله بتسجيلات صوتية حقيقية للمعلم.</p>
    <Braille /></div>);
}

function Memory({ k, onWin }) {
  const [cards] = useState(() => [...ANIMALS.slice(0, 4), ...ANIMALS.slice(0, 4)].sort(() => Math.random() - 0.5));
  const [open, setOpen] = useState([]), [done, setDone] = useState([]), [lock, setLock] = useState(false);
  const flip = (i) => {
    if (lock || open.includes(i) || done.includes(i)) return;
    if (k === 'blind') speak(cards[i][1]);
    const o = [...open, i]; setOpen(o);
    if (o.length < 2) return;
    if (cards[o[0]][0] === cards[o[1]][0]) {
      const d = [...done, ...o]; setDone(d); setOpen([]);
      if (d.length === 8) { onWin(); if (k === 'blind') speak('أحسنت'); }
    } else { setLock(true); setTimeout(() => { setOpen([]); setLock(false); }, 900); }
  };
  return (<div><h3 className="text-xl font-black">لعبة الذاكرة 🧠</h3><p>اقلب بطاقتين متشابهتين.</p>
    <div className="mx-auto my-3 grid max-w-md grid-cols-4 gap-2">
      {cards.map((c, i) => { const shown = open.includes(i) || done.includes(i);
        return <button key={i} aria-label={`بطاقة ${i + 1}`} onClick={() => flip(i)}
          className={`btn !rounded-2xl !py-4 text-3xl ${shown ? '!bg-yellow-300' : '!bg-violet-500'}`}>{shown ? c[0] : '❓'}</button>; })}
    </div>
    {done.length === 8 && <p className="text-center font-bold">🎉 أحسنت! أنهيت اللعبة</p>}</div>);
}

function Homework({ k, onLog, setStars }) {
  const list = TASKS[k];
  const [files, setFiles] = useState({}), [err, setErr] = useState({});
  const pick = (i, f) => {
    if (!f) return;
    if (f.size > 25 * 1024 * 1024) { setErr({ ...err, [i]: '⚠️ الملف كبير، اختر ملفًا أقل من 25 ميجابايت.' }); return; }
    setErr({ ...err, [i]: '' });
    setFiles({ ...files, [i]: { name: f.name, type: f.type, url: URL.createObjectURL(f) } });
    onLog('upload', f.name);
    if (k === 'blind') speak('تم رفع الواجب');
  };
  return (<div className="text-right"><h3 className="text-xl font-black">واجباتي المنزلية 🏠</h3>
    <p>اعمل الواجب في البيت، ثم ارفع صورته أو ملفه تحت الواجب.</p>
    {list.map((x, i) => (
      <div key={i} className="my-3 rounded-2xl bg-white p-4 shadow dark:bg-[#2a2745]">
        <label className="flex items-center gap-3 font-bold">
          <input type="checkbox" className="h-7 w-7" onChange={(e) => { setStars((s) => s + (e.target.checked ? 1 : -1)); if (e.target.checked) onLog('task', i); if (k === 'blind' && e.target.checked) speak('أحسنت! نجمة جديدة'); }} />
          <span>{x}</span></label>
        <div className="mt-3">📤 ارفع صورة أو ملف الواجب:
          <input type="file" className="inp" accept="image/*,video/*,audio/*,.pdf,.doc,.docx" aria-label={`ارفع صورة أو ملف الواجب ${i + 1}`} onChange={(e) => pick(i, e.target.files[0])} />
          {err[i] && <p className="font-bold text-red-600">{err[i]}</p>}
          {files[i] && (<div>{files[i].type.startsWith('image/') && <img src={files[i].url} alt="صورة الواجب" className="mt-2 max-h-56 rounded-2xl" />}
            <p>✅ تم رفع: {files[i].name}</p></div>)}</div>
      </div>))}
    <p>كل واجب تنجزه = نجمة ⭐</p>
    <p className="note">📌 الملف يظهر هنا على جهازك، ويُسجَّل اسمه في متابعة تقدمك.</p></div>);
}

function Quiz({ k, onDone }) {
  const [i, setI] = useState(0), [score, setScore] = useState(0), [pick, setPick] = useState(null);
  useEffect(() => { if (k === 'blind' && i < QUIZ.length) speak(QUIZ[i].q + '. الاختيارات: ' + QUIZ[i].o.join('، أو ')); }, [i, k]);
  if (i >= QUIZ.length) {
    const m = `أنهيت الامتحان! نتيجتك ${score} من ${QUIZ.length}`;
    return (<div><h3 className="text-xl font-black">🎉 {m}</h3><button className="btn mt-3" onClick={() => { setI(0); setScore(0); }}>🔁 أعد المحاولة</button></div>);
  }
  const q = QUIZ[i];
  const choose = (j) => {
    if (pick !== null) return;
    setPick(j); const ok = j === q.a; const sc = score + (ok ? 1 : 0); setScore(sc);
    if (k === 'blind') speak(ok ? 'إجابة صحيحة' : 'حاول مرة أخرى في السؤال التالي');
    setTimeout(() => { if (i + 1 >= QUIZ.length) { onDone(sc); if (k === 'blind') speak(`أنهيت الامتحان! نتيجتك ${sc} من ${QUIZ.length}`); } setPick(null); setI(i + 1); }, 900);
  };
  return (<div><h3 className="text-xl font-black">سؤال {i + 1} من {QUIZ.length}</h3><p>{q.q}</p>
    {q.o.map((o, j) => <button key={j} onClick={() => choose(j)}
      className={`btn my-2 block w-full !text-right ${pick === j ? (j === q.a ? '!bg-green-500' : '!bg-red-500') : ''}`}>{o}</button>)}</div>);
}

export default function Env({ user, k, onHome }) {
  const t = TRACKS[k];
  const [tab, setTab] = useState('lesson'), [stars, setStars] = useState(0);
  const L = (ty, d) => log(user, k, ty, d);
  useEffect(() => { log(user, k, 'tab', tab); }, [tab]); // eslint-disable-line
  useEffect(() => { if (k === 'blind') speak('مرحبًا بك في بيئة المكفوفين. ' + t.intro); return () => { try { speechSynthesis.cancel(); } catch (e) {} }; }, [k]); // eslint-disable-line
  return (
    <div>
      <button className="btn !bg-yellow-300 !text-[#2b2d42]" onClick={onHome}>🏠 الرئيسية</button>
      <div className={`card mt-3 border-[5px] ${COLORS[k]}`}>
        <div className="text-6xl">{t.icon}</div>
        <h2 className="text-2xl font-black">{t.name}{user?.role === 'student' ? ' — ' + user.name : ''}</h2>
        <p>{t.intro}</p><div className="text-3xl" aria-label="نجومك">{'⭐'.repeat(stars) || '☆'}</div>
      </div>
      <div className="my-4 flex flex-wrap justify-center gap-2" role="tablist">
        {Object.entries(TN).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`btn ${tab === id ? '!bg-red-400 scale-105' : '!bg-violet-500'}`}>{label}</button>))}
      </div>
      <div className="card !text-right">
        {tab === 'lesson' && <Lesson t={t} />}
        {tab === 'games' && (t.games === 'links'
          ? <div><h3 className="text-xl font-black">ألعاب ممتعة 🎮</h3><p>اضغط على لعبة لتفتح في صفحة جديدة.</p><GameLinks onClick={() => L('game', 'external')} /></div>
          : <div><Memory k={k} onWin={() => L('game', 'memory')} /><GameLinks onClick={() => L('game', 'external')} /></div>)}
        {tab === 'tasks' && <Homework k={k} onLog={L} setStars={setStars} />}
        {tab === 'exam' && (t.exam === 'form'
          ? <div><h3 className="text-xl font-black">امتحان صعوبات التعلم ✅</h3><p>بعد أن انتهيت من الشرح، افتح الامتحان وأجب بهدوء. ليس هناك وقت محدد.</p>
              <a className="btn mt-3 block !bg-red-500 text-center" href={LINKS.form} target="_blank" rel="noopener" onClick={() => L('exam', 'external')}>📝 ابدأ الامتحان</a></div>
          : <Quiz k={k} onDone={(s) => L('quiz', s)} />)}
      </div>
    </div>
  );
}
