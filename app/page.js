'use client'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { BarChart, Bar, LineChart, Line, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import {
  Activity, ArrowLeft, ArrowRightLeft, ArrowUpDown, AlignJustify, BarChart3, Bell, BellRing,
  Binary, Bookmark, BookmarkCheck, Boxes, ChevronRight, CircleCheck, Combine, Code2, Crown,
  ExternalLink, Eye, Flame, GitBranch, Hash, KeyRound, Layers, Lightbulb, Link as LinkIcon, Lock,
  MoveHorizontal, NotebookPen, Plus, Puzzle, Quote, Repeat, RotateCcw, Search, Settings, Sigma,
  Sparkles, Sword, Swords, Target, Trash2, TrendingUp, Trophy, Type, User, Zap, CheckCircle2, Circle, Clock, BookOpen, X, Globe, Server, Rocket
} from 'lucide-react'

const ICONS = { Sigma, ArrowRightLeft, Combine, Puzzle, Type, Hash, Repeat, ArrowUpDown, MoveHorizontal, Binary, Search, KeyRound, Link: LinkIcon, Layers, AlignJustify, GitBranch, Boxes, Flame, Zap, Target, Trophy, Sword, Swords, Crown, RotateCcw, CheckCircle2 }
const TIER = { bronze: 'from-amber-700 to-orange-600', silver: 'from-slate-400 to-slate-300', gold: 'from-yellow-400 to-amber-500' }

const api = async (p, o = {}) => {
  const r = await fetch(`/api${p}`, { headers: { 'Content-Type': 'application/json' }, ...o });
  if (!r.ok) {
    if (r.status === 401) window.dispatchEvent(new Event('auth_error'));
    throw new Error((await r.json().catch(() => ({}))).error || 'request failed');
  }
  return r.json();
}

const Card = ({ className = '', children, ...rest }) => <div className={`glass glass-hover rounded-2xl p-5 transition-all duration-300 ${className}`} {...rest}>{children}</div>
const Stat = ({ icon: Icon, label, value, sub, accent = 'text-sky-400' }) => (
  <Card className="flex flex-col gap-2">
    <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-wider text-slate-400 font-medium">{label}</span><div className={accent}><Icon size={18} /></div></div>
    <div className="text-3xl font-bold font-mono tabular-nums">{value}</div>
    {sub && <div className="text-xs text-slate-500">{sub}</div>}
  </Card>
)
const ProgressBar = ({ pct, color = 'from-sky-500 to-cyan-400' }) => <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden"><div className={`h-full bg-gradient-to-r ${color} transition-all duration-700`} style={{ width: `${Math.min(100, pct)}%` }} /></div>
const DiffPill = ({ d }) => { const m = { Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20', Hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20' }; return <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${m[d]}`}>{d}</span> }
const Btn = ({ children, primary, danger, className = '', ...rest }) => <button {...rest} className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${primary ? 'bg-sky-500 hover:bg-sky-400 text-white' : danger ? 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-300' : 'bg-white/5 hover:bg-white/10 text-slate-200'} ${className}`}>{children}</button>
const Input = (p) => <input {...p} className={`w-full bg-black/30 border border-white/5 rounded-md px-2.5 py-2 text-sm focus:outline-none focus:border-sky-500/40 ${p.className || ''}`} />
const TextArea = (p) => <textarea {...p} className={`w-full bg-black/30 border border-white/5 rounded-md px-2.5 py-2 text-sm focus:outline-none focus:border-sky-500/40 ${p.className || ''}`} />
const Select = (p) => <select {...p} className={`bg-black/30 border border-white/5 rounded-md px-2.5 py-2 text-sm focus:outline-none focus:border-sky-500/40 ${p.className || ''}`} />

const Sidebar = ({ view, setView }) => {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'dsa', label: 'DSA Tracker', icon: Code2 },
    { id: 'revision', label: 'Revision', icon: RotateCcw },
    { id: 'backend', label: 'Backend', icon: Server },
    { id: 'contests', label: 'Contests', icon: Trophy },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'notes', label: 'Notes', icon: NotebookPen },
    { id: 'achievements', label: 'Achievements', icon: Crown },
    { id: 'master', label: 'Master Key', icon: Sparkles },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]
  return (
    <aside className="w-60 shrink-0 border-r border-white/5 bg-black/30 backdrop-blur-xl flex flex-col h-screen sticky top-0 p-4 gap-1">
      <div className="flex items-center gap-2.5 px-2 py-3 mb-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-purple-600 flex items-center justify-center glow"><Zap size={18} className="text-white" /></div>
        <div><div className="font-bold text-sm leading-tight">DSA OS</div><div className="text-[10px] text-slate-500 font-mono">v0.2 · Fajan</div></div>
      </div>
      {items.map(it => {
        const active = view === it.id || (view === 'topic' && it.id === 'dsa')
        return (
          <button key={it.id} onClick={() => setView(it.id)} className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
            <it.icon size={16} /><span className="flex-1 text-left font-medium">{it.label}</span>
          </button>
        )
      })}
      <div className="mt-auto pt-4 border-t border-white/5">
        <button onClick={async () => { await api('/auth/logout', {method: 'POST'}); window.dispatchEvent(new Event('auth_error')) }} className="flex items-center gap-3 px-3 py-2.5 w-full text-left text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-all"><Lock size={16}/> Logout</button>
      </div>
    </aside>
  )
}

const Heatmap = ({ data }) => {
  const weeks = []; for (let w = 0; w < 15; w++) weeks.push(data.slice(w * 7, (w + 1) * 7))
  const lvl = c => c === 0 ? 'bg-white/[0.04]' : c < 2 ? 'bg-emerald-900/60' : c < 4 ? 'bg-emerald-700/70' : c < 7 ? 'bg-emerald-500/80' : 'bg-emerald-400'
  return <div className="flex gap-[3px] overflow-x-auto no-scrollbar">{weeks.map((w, wi) => <div key={wi} className="flex flex-col gap-[3px]">{w.map((d, di) => <div key={di} title={`${d.date}: ${d.count} activity`} className={`w-3 h-3 rounded-[3px] ${lvl(d.count)}`} />)}</div>)}</div>
}

const Countdown = ({ to }) => {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const ms = new Date(to).getTime() - now; if (ms <= 0) return <span className="text-rose-400">Live now</span>
  const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60
  return <span className="font-mono">{d}d {String(h).padStart(2, '0')}h {String(m).padStart(2, '0')}m {String(s).padStart(2, '0')}s</span>
}

// ---------------- Dashboard ----------------
const Dashboard = ({ goTopic, setView }) => {
  const [d, setD] = useState(null)
  const [perm, setPerm] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'default')
  useEffect(() => { api('/dashboard').then(setD).catch(e => toast.error(e.message)) }, [])
  const requestNotif = async () => { if (typeof Notification === 'undefined') return toast.error('Notifications not supported'); const r = await Notification.requestPermission(); setPerm(r); if (r === 'granted') { new Notification('DSA OS', { body: 'Notifications enabled. We’ll remind you about streaks and revisions.' }); toast.success('Notifications enabled') } }
  useEffect(() => { if (perm !== 'granted' || !d) return; if (d.revisionOverdue > 0) try { new Notification('Revisions overdue', { body: `${d.revisionOverdue} revisions waiting. Open Revision Center.` }) } catch (e) {} }, [perm, d?.revisionOverdue])
  if (!d) return <div className="p-8 text-slate-500">Loading…</div>
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Welcome back</div>
          <h1 className="text-4xl font-bold tracking-tight">Hey <span className="gradient-text">{d.name}</span>, ready to ship?</h1>
          <p className="text-slate-500 mt-1 text-sm">Consistency over motivation. Compounding daily.</p>
        </div>
        <div className="flex items-center gap-3">
          {perm !== 'granted' && <Btn onClick={requestNotif} className="flex items-center gap-1.5"><Bell size={12} /> Enable notifications</Btn>}
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        </div>
      </div>

      {/* Daily Quote */}
      <Card className="border-l-4 border-l-sky-400/60 bg-gradient-to-br from-sky-500/5 via-transparent to-purple-500/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-purple-500 flex items-center justify-center shrink-0"><Quote size={18} className="text-white" /></div>
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Quote of the day</div>
            <p className="text-lg text-slate-100 font-medium leading-snug">{d.quote.q}</p>
            <p className="text-xs text-slate-500 mt-1 font-mono">— {d.quote.a}</p>
          </div>
        </div>
      </Card>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat icon={Flame} label="Current Streak" value={`${d.currentStreak}d`} sub={`Longest: ${d.longestStreak}d`} accent="text-orange-400" />
        <Stat icon={Target} label="Problems" value={`${d.totalSolved}/${d.totalProblems}`} sub={`${d.dsaPct}% complete`} accent="text-sky-400" />
        <Stat icon={Clock} label="Today" value={`${d.todayMinutes + d.todayBackend}m`} sub={`${d.todayProblems} solved · ${d.todayBackend}m backend`} accent="text-violet-400" />
        <Stat icon={RotateCcw} label="Revisions" value={d.revisionPending} sub={`${d.revisionOverdue} overdue`} accent="text-rose-400" />
      </div>

      {/* Progress + Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1">
          <div className="flex items-center justify-between mb-4"><div><div className="text-xs uppercase tracking-wider text-slate-400">DSA Progress</div><div className="text-4xl font-bold mt-1 font-mono">{d.dsaPct}<span className="text-2xl text-slate-500">%</span></div></div><TrendingUp className="text-emerald-400" size={20} /></div>
          <ProgressBar pct={d.dsaPct} color="from-sky-500 via-cyan-400 to-emerald-400" />
          <div className="mt-4 flex justify-between text-xs text-slate-500"><span>{d.totalSolved}/{d.totalProblems} problems</span><span className="font-mono">17 topics</span></div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <div className="flex justify-between mb-2"><span className="text-xs uppercase tracking-wider text-slate-400">Backend (1h/day)</span><span className="text-xs font-mono text-slate-500">{d.backendPct}%</span></div>
            <ProgressBar pct={d.backendPct} color="from-purple-500 to-fuchsia-400" />
            <div className="mt-1 text-[10px] text-slate-500">{d.backendLecturesDone}/{d.backendLecturesTotal} lectures · {d.todayBackend}m today</div>
          </div>
        </Card>
        <Card className="lg:col-span-2">
          <div className="flex justify-between mb-4"><div><div className="text-xs uppercase tracking-wider text-slate-400">Activity</div><div className="text-sm text-slate-300">Last 15 weeks</div></div><div className="flex items-center gap-1.5 text-[10px] text-slate-500">less<div className="w-2.5 h-2.5 rounded-sm bg-white/[0.04]"/><div className="w-2.5 h-2.5 rounded-sm bg-emerald-900/60"/><div className="w-2.5 h-2.5 rounded-sm bg-emerald-700/70"/><div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/80"/><div className="w-2.5 h-2.5 rounded-sm bg-emerald-400"/>more</div></div>
          <Heatmap data={d.heatmap} />
          <div className="mt-6 grid grid-cols-7 gap-2">{d.weekly.map((w, i) => (<div key={i} className="flex flex-col items-center gap-1"><div className="w-full h-16 bg-white/5 rounded-md relative overflow-hidden"><div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-500 to-fuchsia-400" style={{ height: `${Math.min(100, (w.backend / 60) * 100)}%`, opacity: 0.6 }} /><div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-500 to-cyan-400" style={{ height: `${Math.min(100, (w.minutes / 120) * 100)}%` }} /></div><div className="text-[10px] text-slate-500 font-mono">{w.day}</div></div>))}</div>
        </Card>
      </div>

      {/* Next contest */}
      {d.nextContest && <Card className="flex items-center gap-4 bg-gradient-to-r from-amber-500/5 to-rose-500/5 border-amber-500/20">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center"><Trophy size={20} className="text-white" /></div>
        <div className="flex-1"><div className="text-[10px] uppercase tracking-wider text-slate-500">Next contest</div><div className="font-semibold">{d.nextContest.name}</div><div className="text-xs text-slate-500">{new Date(d.nextContest.date).toLocaleString()}</div></div>
        <div className="text-right"><div className="text-[10px] uppercase tracking-wider text-slate-500">starts in</div><div className="text-lg font-bold text-amber-300"><Countdown to={d.nextContest.date} /></div></div>
        <a href={d.nextContest.url} target="_blank" rel="noreferrer"><Btn primary className="flex items-center gap-1.5"><ExternalLink size={12} /> Open</Btn></a>
      </Card>}

      {/* Topic Mastery */}
      <Card>
        <div className="flex justify-between mb-4"><div><div className="text-xs uppercase tracking-wider text-slate-400">Topic Mastery</div><div className="text-lg font-semibold">17 Core DSA Topics</div></div><button onClick={() => setView('dsa')} className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1">View all <ChevronRight size={14} /></button></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">{d.mastery.slice(0, 10).map(t => (
          <button key={t.slug} onClick={() => goTopic(t.slug)} className="text-left p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 transition-all"><div className="flex justify-between mb-2"><span className="text-sm font-semibold">{t.name}</span><span className="text-[10px] text-slate-500 font-mono">{t.solved}/{t.total}</span></div><ProgressBar pct={t.pct} color={t.color.replace('from-','from-').replace('to-','to-')} /><div className="mt-2 text-[10px] text-slate-500 font-mono">{t.pct}% mastery</div></button>
        ))}</div>
      </Card>

      {/* Today's Mission */}
      <Card>
        <div className="flex justify-between mb-3"><div className="flex items-center gap-2"><Target size={16} className="text-sky-400" /><span className="text-sm font-semibold">Today's Mission</span></div><span className="text-[10px] uppercase tracking-wider text-slate-500">Auto-generated</span></div>
        <div className="space-y-2">{[
          { label: 'Solve 2 Easy problems', done: d.todayProblems >= 2 },
          { label: 'Solve 1 Medium problem', done: d.todayProblems >= 3 },
          { label: 'Study 60 minutes total (DSA)', done: d.todayMinutes >= 60 },
          { label: 'Backend study — 1 hour', done: d.todayBackend >= 60 },
          { label: 'Complete pending revisions', done: d.revisionPending === 0 || d.revisionOverdue === 0 },
        ].map((m, i) => <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">{m.done ? <CheckCircle2 size={16} className="text-emerald-400" /> : <Circle size={16} className="text-slate-600" />}<span className={`text-sm ${m.done ? 'text-slate-400 line-through' : 'text-slate-200'}`}>{m.label}</span></div>)}</div>
      </Card>
    </div>
  )
}

// ---------------- DSA Tracker ----------------
const DSATracker = ({ goTopic }) => {
  const [topics, setTopics] = useState([])
  useEffect(() => { api('/topics').then(setTopics).catch(e => toast.error(e.message)) }, [])
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">DSA Tracker</div><h1 className="text-4xl font-bold tracking-tight">Master <span className="gradient-text">17 core topics</span></h1><p className="text-slate-500 mt-1 text-sm">10 hand-picked Codeforces problems per topic · 3 Easy · 4 Medium · 3 Hard</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{topics.map(t => { const Icon = ICONS[t.icon] || Code2; const pct = t.stats?.total ? Math.round((t.stats.solved / t.stats.total) * 100) : 0; return (
        <button key={t.slug} onClick={() => goTopic(t.slug)} className="text-left"><Card className="h-full hover:-translate-y-0.5 cursor-pointer"><div className="flex justify-between mb-3"><div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center shadow-lg`}><Icon size={20} className="text-white" /></div><span className="text-[10px] text-slate-500 font-mono">#{String(t.order).padStart(2, '0')}</span></div><h3 className="font-semibold text-base mb-1">{t.name}</h3><div className="flex gap-2 text-xs text-slate-500 mb-3"><span>{t.stats.solved}/{t.stats.total}</span><span>·</span><span className="font-mono">{pct}%</span></div><ProgressBar pct={pct} color={t.color} /><div className="mt-3 flex gap-2 text-[10px]"><span className="text-emerald-400">E {t.stats.easy||0}/{t.stats.easyTotal||0}</span><span className="text-amber-400">M {t.stats.med||0}/{t.stats.medTotal||0}</span><span className="text-rose-400">H {t.stats.hard||0}/{t.stats.hardTotal||0}</span></div></Card></button>
      ) })}</div>
    </div>
  )
}

// ---------------- Problem Row ----------------
const ProblemRow = ({ p, onUpdate }) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState({ notes: p.notes, timeTaken: p.timeTaken, hintUsed: p.hintUsed, editorialNeeded: p.editorialNeeded, solvedAlone: p.solvedAlone })
  const toggleSolved = async () => { try { const next = !p.solved; const u = await api(`/problems/${p.id}`, { method: 'PATCH', body: JSON.stringify({ solved: next, timeTaken: next ? (draft.timeTaken || 0) : p.timeTaken }) }); onUpdate(u); if (next) toast.success(`Solved: ${p.name}`, { description: 'Revisions scheduled at +1, +3, +7, +15 days' }) } catch (e) { toast.error(e.message) } }
  const toggleBookmark = async () => { try { onUpdate(await api(`/problems/${p.id}`, { method: 'PATCH', body: JSON.stringify({ bookmarked: !p.bookmarked }) })) } catch (e) { toast.error(e.message) } }
  const save = async () => { try { onUpdate(await api(`/problems/${p.id}`, { method: 'PATCH', body: JSON.stringify(draft) })); toast.success('Saved'); setOpen(false) } catch (e) { toast.error(e.message) } }
  return (
    <div className={`glass rounded-xl overflow-hidden transition-all ${p.solved ? 'border-emerald-500/30 bg-emerald-500/[0.03]' : ''}`}>
      <div className="flex items-center gap-3 p-3">
        <button onClick={toggleSolved} className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${p.solved ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-white/10 hover:border-emerald-400 hover:bg-emerald-500/10'}`}>{p.solved && <CheckCircle2 size={16} />}</button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5"><span className={`text-sm font-medium truncate ${p.solved ? 'text-slate-400' : 'text-slate-100'}`}>{p.name}</span></div>
          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono"><span>CF {p.contest}{p.letter}</span><DiffPill d={p.difficulty} /><span>★ {p.rating}</span>{p.timeTaken > 0 && <span>⏱ {p.timeTaken}m</span>}{p.revisionCount > 0 && <span className="text-violet-400">🔁 {p.revisionCount}</span>}</div>
        </div>
        <a href={p.url} target="_blank" rel="noreferrer" className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[11px] font-semibold transition"><Globe size={12} /> Solve on CF <ExternalLink size={10} /></a>
        <button onClick={toggleBookmark} className={`shrink-0 p-1.5 rounded hover:bg-white/5 transition ${p.bookmarked ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'}`}>{p.bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}</button>
        <button onClick={() => setOpen(o => !o)} className={`shrink-0 px-2.5 py-1 rounded text-[10px] uppercase tracking-wider transition ${open ? 'bg-sky-500/20 text-sky-300' : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'}`}>{open ? 'Close' : 'Details'}</button>
      </div>
      {open && (
        <div className="px-3 pb-3 pt-1 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div><label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Notes</label><TextArea value={draft.notes || ''} onChange={e => setDraft(d => ({ ...d, notes: e.target.value }))} rows={3} placeholder="Approach, gotchas, key insight…" /></div>
          <div className="space-y-2">
            <div><label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Time Taken (min)</label><Input type="number" value={draft.timeTaken || ''} onChange={e => setDraft(d => ({ ...d, timeTaken: parseInt(e.target.value) || 0 }))} className="font-mono" /></div>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => setDraft(d => ({ ...d, solvedAlone: !d.solvedAlone }))} className={`flex flex-col items-center gap-1 p-2 rounded-md border text-[10px] ${draft.solvedAlone ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'border-white/5 text-slate-500'}`}><Target size={14} /> Alone</button>
              <button onClick={() => setDraft(d => ({ ...d, hintUsed: !d.hintUsed }))} className={`flex flex-col items-center gap-1 p-2 rounded-md border text-[10px] ${draft.hintUsed ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' : 'border-white/5 text-slate-500'}`}><Lightbulb size={14} /> Hint</button>
              <button onClick={() => setDraft(d => ({ ...d, editorialNeeded: !d.editorialNeeded }))} className={`flex flex-col items-center gap-1 p-2 rounded-md border text-[10px] ${draft.editorialNeeded ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' : 'border-white/5 text-slate-500'}`}><BookOpen size={14} /> Editorial</button>
            </div>
            <Btn primary onClick={save} className="w-full">Save Details</Btn>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------- Lecture Card ----------------
const LectureCard = ({ l, onRefresh }) => {
  const [open, setOpen] = useState(false)
  const markDone = async () => { try { const r = await fetch(`/api/topic-lectures/${l.id}/done`, { method: 'POST' }); const data = await r.json(); if (!r.ok) return toast.error(data.error || 'Failed', { duration: 5000 }); toast.success(`${l.title} marked complete`); onRefresh() } catch (e) { toast.error(e.message) } }
  const toggleProblem = async (n) => { try { await api(`/topic-lectures/${l.id}/problem/${n}`, { method: 'POST' }); onRefresh() } catch (e) { toast.error(e.message) } }
  const solved = l.problems.filter(p => p.solved).length
  const pct = l.problems.length ? Math.round((solved / l.problems.length) * 100) : 0
  const done = l.status === 'Completed'
  return (
    <Card className={done ? '!border-violet-500/40 bg-violet-500/[0.04]' : ''}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2"><BookOpen size={14} className={done ? 'text-violet-300' : 'text-slate-400'} /><span className="font-semibold text-sm">{l.title}</span>{done && <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300">Completed</span>}</div>
        <div className="flex items-center gap-2"><span className="text-[10px] text-slate-500 font-mono">{solved}/{l.problems.length} probs</span>{!done && <Btn primary onClick={markDone} className="!py-1">Mark Done</Btn>}<button onClick={() => setOpen(o => !o)} className="text-[10px] uppercase tracking-wider text-slate-500 hover:text-slate-200 px-2">{open ? 'Hide' : 'Show'}</button></div>
      </div>
      <ProgressBar pct={pct} color={done ? 'from-violet-400 to-fuchsia-400' : 'from-sky-500 to-cyan-400'} />
      {open && (
        <div className="mt-3 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
          {l.problems.map(p => (
            <button key={p.n} onClick={() => toggleProblem(p.n)} className={`px-2.5 py-2 rounded-md text-xs font-mono border transition ${p.solved ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'border-white/10 text-slate-400 hover:border-sky-500/40 hover:text-sky-300'}`}>{p.solved && <CheckCircle2 size={10} className="inline mr-1\" />}Q{p.n}</button>
          ))}
        </div>
      )}
    </Card>
  )
}

// ---------------- Topic Page ----------------
const TopicPage = ({ slug, back }) => {
  const [data, setData] = useState(null); const [filter, setFilter] = useState('all')
  useEffect(() => { api(`/topics/${slug}`).then(setData).catch(e => toast.error(e.message)) }, [slug])
  if (!data) return <div className="p-8 text-slate-500">Loading…</div>
  const { topic, problems, lecture } = data; const Icon = ICONS[topic.icon] || Code2
  const solved = problems.filter(p => p.solved).length; const pct = problems.length ? Math.round((solved / problems.length) * 100) : 0
  const easy = problems.filter(p => p.difficulty === 'Easy'); const med = problems.filter(p => p.difficulty === 'Medium'); const hard = problems.filter(p => p.difficulty === 'Hard')
  const filtered = filter === 'all' ? problems : filter === 'bookmarked' ? problems.filter(p => p.bookmarked) : filter === 'unsolved' ? problems.filter(p => !p.solved) : problems.filter(p => p.solved)
  const onUpdate = u => setData(d => ({ ...d, problems: d.problems.map(p => p.id === u.id ? u : p) }))
  const refreshLecs = () => api(`/topics/${slug}`).then(setData)
  const saveLecture = async patch => { try { const u = await api(`/lectures/${slug}`, { method: 'PUT', body: JSON.stringify({ ...lecture, ...patch }) }); setData(d => ({ ...d, lecture: u })); toast.success('Lecture updated') } catch (e) { toast.error(e.message) } }
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <button onClick={back} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={14} /> Back to topics</button>
      <div className="flex items-start gap-5"><div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center shadow-xl glow`}><Icon size={28} className="text-white" /></div><div className="flex-1"><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Topic #{String(topic.order).padStart(2, '0')}</div><h1 className="text-4xl font-bold tracking-tight">{topic.name}</h1><p className="text-slate-500 mt-1 text-sm font-mono">{solved}/{problems.length} problems · {pct}% mastery</p></div><div className="text-right"><div className="text-5xl font-bold font-mono gradient-text">{pct}%</div><div className="text-[10px] uppercase tracking-wider text-slate-500">mastery</div></div></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card><div className="text-[10px] uppercase tracking-wider text-slate-500">Easy</div><div className="text-2xl font-mono mt-1">{easy.filter(p => p.solved).length}<span className="text-slate-600">/{easy.length}</span></div><div className="mt-2"><ProgressBar pct={easy.length ? (easy.filter(p => p.solved).length / easy.length) * 100 : 0} color="from-emerald-500 to-emerald-400" /></div></Card>
        <Card><div className="text-[10px] uppercase tracking-wider text-slate-500">Medium</div><div className="text-2xl font-mono mt-1">{med.filter(p => p.solved).length}<span className="text-slate-600">/{med.length}</span></div><div className="mt-2"><ProgressBar pct={med.length ? (med.filter(p => p.solved).length / med.length) * 100 : 0} color="from-amber-500 to-amber-400" /></div></Card>
        <Card><div className="text-[10px] uppercase tracking-wider text-slate-500">Hard</div><div className="text-2xl font-mono mt-1">{hard.filter(p => p.solved).length}<span className="text-slate-600">/{hard.length}</span></div><div className="mt-2"><ProgressBar pct={hard.length ? (hard.filter(p => p.solved).length / hard.length) * 100 : 0} color="from-rose-500 to-rose-400" /></div></Card>
        <Card><div className="text-[10px] uppercase tracking-wider text-slate-500">Confidence</div><div className="flex gap-1 mt-1">{[1,2,3,4,5].map(n => <button key={n} onClick={() => saveLecture({ confidence: n })} className={`w-7 h-7 rounded-md text-xs font-mono ${(lecture.confidence||0)>=n?'bg-violet-500 text-white':'bg-white/5 text-slate-600 hover:bg-white/10'}`}>{n}</button>)}</div><div className="text-[10px] text-slate-500 mt-2">Self-rated</div></Card>
      </div>
      <Card>
        <div className="flex justify-between mb-3"><div className="flex items-center gap-2"><BookOpen size={16} className="text-violet-400" /><span className="text-sm font-semibold">Lectures · {data.lectures?.length || 0}</span></div><span className="text-[10px] uppercase tracking-wider text-slate-500">Max 2 lectures/day</span></div>
        <div className="space-y-2">{(data.lectures || []).map(l => <LectureCard key={l.id} l={l} onRefresh={refreshLecs} />)}{(!data.lectures || data.lectures.length === 0) && <div className="text-xs text-slate-600 py-4 text-center">No lectures for this topic.</div>}</div>
      </Card>
      <Card><div className="flex justify-between mb-3"><div className="flex items-center gap-2"><BookOpen size={16} className="text-sky-400" /><span className="text-sm font-semibold">Topic Notes & Status</span></div><div className="flex gap-1">{['Not Started','In Progress','Completed','Revised'].map(s => <button key={s} onClick={() => saveLecture({ status: s })} className={`px-2.5 py-1 rounded text-[10px] uppercase tracking-wider ${(lecture.status||'Not Started')===s?'bg-sky-500/20 text-sky-300 border border-sky-500/30':'text-slate-500 hover:text-slate-300'}`}>{s}</button>)}</div></div>
        <TextArea value={lecture.notes || ''} onChange={e => setData(d => ({ ...d, lecture: { ...d.lecture, notes: e.target.value } }))} onBlur={e => saveLecture({ notes: e.target.value })} rows={4} placeholder="Key concepts, tricks, mistakes, summary…" className="font-mono" />
        <div className="flex items-center gap-2 mt-2"><span className="text-[10px] uppercase tracking-wider text-slate-500">Watch time:</span><Input type="number" value={lecture.watchMinutes || 0} onChange={e => setData(d => ({ ...d, lecture: { ...d.lecture, watchMinutes: parseInt(e.target.value) || 0 } }))} onBlur={e => saveLecture({ watchMinutes: parseInt(e.target.value) || 0 })} className="w-20 font-mono" /><span className="text-xs text-slate-500">min</span></div>
      </Card>
      <Card>
        <div className="flex justify-between mb-4"><div className="flex items-center gap-2"><Code2 size={16} className="text-sky-400" /><span className="text-sm font-semibold">Problems · {problems.length}</span></div><div className="flex gap-1">{['all','unsolved','solved','bookmarked'].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-2.5 py-1 rounded text-[10px] uppercase tracking-wider ${filter===f?'bg-white/10 text-white':'text-slate-500 hover:text-slate-300'}`}>{f}</button>)}</div></div>
        <div className="space-y-2">{filtered.map(p => <ProblemRow key={p.id} p={p} onUpdate={onUpdate} />)}{filtered.length === 0 && <div className="text-center text-sm text-slate-600 py-8">No problems.</div>}</div>
      </Card>
    </div>
  )
}

// ---------------- Revision ----------------
const RevisionCenter = () => {
  const [revs, setRevs] = useState([])
  const refresh = () => api('/revisions').then(setRevs).catch(e => toast.error(e.message))
  useEffect(() => { refresh() }, [])
  const now = new Date()
  const overdue = revs.filter(r => new Date(r.dueDate) < now && new Date(r.dueDate).toDateString() !== now.toDateString())
  const today = revs.filter(r => new Date(r.dueDate).toDateString() === now.toDateString())
  const upcoming = revs.filter(r => new Date(r.dueDate) > now && new Date(r.dueDate).toDateString() !== now.toDateString())
  const complete = async id => { try { await api(`/revisions/${id}/complete`, { method: 'POST' }); toast.success('Revision done'); refresh() } catch (e) { toast.error(e.message) } }
  const Section = ({ title, items, accent }) => (
    <Card><div className="flex justify-between mb-3"><div className="flex items-center gap-2"><RotateCcw size={14} className={accent} /><span className="text-sm font-semibold">{title}</span></div><span className="text-[10px] text-slate-500 font-mono">{items.length}</span></div><div className="space-y-2">{items.length === 0 && <div className="text-xs text-slate-600 py-4 text-center">Nothing here.</div>}{items.map(r => <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5"><span className="text-[10px] text-slate-500 font-mono w-8">+{r.intervalDays}d</span><div className="flex-1 min-w-0"><a href={r.problem?.url} target="_blank" rel="noreferrer" className="text-sm hover:text-sky-400 truncate block">{r.problem?.name}</a><div className="text-[10px] text-slate-500 font-mono">due {new Date(r.dueDate).toLocaleDateString()}</div></div>{r.problem && <DiffPill d={r.problem.difficulty} />}<Btn onClick={() => complete(r.id)} className="bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300">Done</Btn></div>)}</div></Card>
  )
  return <div className="p-8 space-y-6 max-w-[1400px] mx-auto"><div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Revision Center</div><h1 className="text-4xl font-bold tracking-tight">Spaced <span className="gradient-text">repetition</span></h1><p className="text-slate-500 mt-1 text-sm">Auto-scheduled at +1, +3, +7, +15 days after every solve.</p></div><div className="grid grid-cols-1 lg:grid-cols-3 gap-4"><Section title="Overdue" items={overdue} accent="text-rose-400" /><Section title="Today" items={today} accent="text-amber-400" /><Section title="Upcoming" items={upcoming.slice(0, 20)} accent="text-sky-400" /></div></div>
}

// ---------------- Backend Tracker ----------------
const BackendTracker = () => {
  const [d, setD] = useState(null); const [newLec, setNewLec] = useState({ title: '', topic: '', duration: 30, url: '' }); const [newProj, setNewProj] = useState({ name: '', description: '' }); const [studyMin, setStudyMin] = useState(60)
  const refresh = () => api('/backend').then(setD).catch(e => toast.error(e.message))
  useEffect(() => { refresh() }, [])
  const addLec = async () => { if (!newLec.title) return; try { await api('/backend/lectures', { method: 'POST', body: JSON.stringify(newLec) }); setNewLec({ title: '', topic: '', duration: 30, url: '' }); toast.success('Lecture added'); refresh() } catch (e) { toast.error(e.message) } }
  const updLec = async (id, patch) => { try { await api(`/backend/lectures/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }); refresh() } catch (e) { toast.error(e.message) } }
  const delLec = async id => { try { await api(`/backend/lectures/${id}`, { method: 'DELETE' }); refresh() } catch (e) { toast.error(e.message) } }
  const addProj = async () => { if (!newProj.name) return; try { await api('/backend/projects', { method: 'POST', body: JSON.stringify(newProj) }); setNewProj({ name: '', description: '' }); toast.success('Project added'); refresh() } catch (e) { toast.error(e.message) } }
  const logStudy = async () => { try { await api('/backend/study', { method: 'POST', body: JSON.stringify({ minutes: studyMin }) }); toast.success(`Logged ${studyMin}m backend study`); refresh() } catch (e) { toast.error(e.message) } }
  if (!d) return <div className="p-8 text-slate-500">Loading…</div>
  const pct = Math.min(100, (d.todayMinutes / 60) * 100)
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Backend Tracker</div><h1 className="text-4xl font-bold tracking-tight">Slow & steady. <span className="gradient-text">1 hour a day.</span></h1><p className="text-slate-500 mt-1 text-sm">Compound your backend skills alongside DSA.</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1 bg-gradient-to-br from-purple-500/10 via-transparent to-fuchsia-500/5 border-purple-500/20">
          <div className="text-xs uppercase tracking-wider text-slate-400">Today's backend</div>
          <div className="text-5xl font-bold font-mono mt-1">{d.todayMinutes}<span className="text-2xl text-slate-500">m / 60m</span></div>
          <div className="mt-3"><ProgressBar pct={pct} color="from-purple-500 to-fuchsia-400" /></div>
          <div className="mt-4 flex items-end gap-2"><Input type="number" value={studyMin} onChange={e => setStudyMin(parseInt(e.target.value) || 0)} className="w-20 font-mono" /><Btn primary onClick={logStudy}>+ Log study</Btn></div>
        </Card>
        <Card className="lg:col-span-2">
          <div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Backend consistency · last 7 days</div>
          <ResponsiveContainer width="100%" height={180}><BarChart data={d.weeklyBackend}><CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" /><XAxis dataKey="day" stroke="#64748b" fontSize={10} /><YAxis stroke="#64748b" fontSize={10} /><Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #ffffff10', borderRadius: 8 }} /><Bar dataKey="minutes" fill="url(#g1)" radius={[6, 6, 0, 0]} /><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a855f7" /><stop offset="100%" stopColor="#d946ef" /></linearGradient></defs></BarChart></ResponsiveContainer>
          <div className="grid grid-cols-4 gap-3 mt-2"><Stat icon={BookOpen} label="Lectures" value={`${d.completedLectures}/${d.totalLectures}`} accent="text-violet-400" /><Stat icon={Rocket} label="Projects" value={d.totalProjects} accent="text-fuchsia-400" /><Stat icon={Server} label="APIs" value={d.totalApis} accent="text-pink-400" /><Stat icon={Clock} label="Today" value={`${d.todayMinutes}m`} accent="text-purple-400" /></div>
        </Card>
      </div>
      <Card>
        <div className="flex justify-between items-center mb-3"><div className="flex items-center gap-2"><BookOpen size={16} className="text-violet-400" /><span className="text-sm font-semibold">Lectures</span></div></div>
        <div className="flex gap-2 mb-3"><Input placeholder="Lecture title" value={newLec.title} onChange={e => setNewLec(l => ({ ...l, title: e.target.value }))} /><Input placeholder="Topic" value={newLec.topic} onChange={e => setNewLec(l => ({ ...l, topic: e.target.value }))} className="w-40" /><Input type="number" placeholder="min" value={newLec.duration} onChange={e => setNewLec(l => ({ ...l, duration: parseInt(e.target.value) || 0 }))} className="w-20 font-mono" /><Btn primary onClick={addLec}>+ Add</Btn></div>
        <div className="space-y-2">{d.lectures.map(l => <div key={l.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5"><button onClick={() => updLec(l.id, { status: l.status === 'Completed' ? 'In Progress' : 'Completed', watchMinutes: l.duration })} className={`w-7 h-7 rounded-lg flex items-center justify-center border ${l.status === 'Completed' ? 'bg-violet-500 border-violet-500 text-white' : 'border-white/10 hover:border-violet-400'}`}>{l.status === 'Completed' && <CheckCircle2 size={16} />}</button><div className="flex-1 min-w-0"><div className={`text-sm ${l.status === 'Completed' ? 'text-slate-500 line-through' : ''}`}>{l.title}</div><div className="text-[10px] text-slate-500 font-mono">{l.topic} · {l.duration}m · {l.status}</div></div><Select value={l.status} onChange={e => updLec(l.id, { status: e.target.value })}><option>Not Started</option><option>In Progress</option><option>Completed</option><option>Revised</option></Select><button onClick={() => delLec(l.id)} className="text-slate-600 hover:text-rose-400"><Trash2 size={14} /></button></div>)}{d.lectures.length === 0 && <div className="text-center py-6 text-sm text-slate-600">No lectures yet. Add your first.</div>}</div>
      </Card>
      <Card>
        <div className="flex justify-between items-center mb-3"><div className="flex items-center gap-2"><Rocket size={16} className="text-fuchsia-400" /><span className="text-sm font-semibold">Projects</span></div></div>
        <div className="flex gap-2 mb-3"><Input placeholder="Project name" value={newProj.name} onChange={e => setNewProj(p => ({ ...p, name: e.target.value }))} /><Input placeholder="Description" value={newProj.description} onChange={e => setNewProj(p => ({ ...p, description: e.target.value }))} /><Btn primary onClick={addProj}>+ Add</Btn></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">{d.projects.map(p => <div key={p.id} className="p-3 rounded-lg bg-white/[0.02] border border-white/5"><div className="flex justify-between items-start"><div className="font-semibold text-sm">{p.name}</div><span className="text-[10px] uppercase tracking-wider text-fuchsia-300">{p.status}</span></div><div className="text-xs text-slate-500 mt-1">{p.description}</div></div>)}{d.projects.length === 0 && <div className="col-span-full text-center py-6 text-sm text-slate-600">No projects yet.</div>}</div>
      </Card>
    </div>
  )
}

// ---------------- Contests ----------------
const Contests = () => {
  const [list, setList] = useState([]); const [editing, setEditing] = useState(null); const [newC, setNewC] = useState({ name: '', shortName: '', date: '', url: '', totalProblems: 7 })
  const refresh = () => api('/contests').then(setList).catch(e => toast.error(e.message))
  useEffect(() => { refresh() }, [])
  const now = new Date()
  const upcoming = list.filter(c => new Date(c.date) >= now); const past = list.filter(c => new Date(c.date) < now)
  const add = async () => { if (!newC.name || !newC.date) return toast.error('Name & date required'); try { await api('/contests', { method: 'POST', body: JSON.stringify(newC) }); setNewC({ name: '', shortName: '', date: '', url: '', totalProblems: 7 }); refresh() } catch (e) { toast.error(e.message) } }
  const save = async () => { try { await api(`/contests/${editing.id}`, { method: 'PATCH', body: JSON.stringify(editing) }); toast.success('Saved'); setEditing(null); refresh() } catch (e) { toast.error(e.message) } }
  const del = async id => { try { await api(`/contests/${id}`, { method: 'DELETE' }); refresh() } catch (e) { toast.error(e.message) } }
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Contest Section</div><h1 className="text-4xl font-bold tracking-tight">AtCoder <span className="gradient-text">ABC arena</span></h1><p className="text-slate-500 mt-1 text-sm">Track participation, rank, accuracy, penalty and upsolving.</p></div>
      <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Add contest</div><div className="grid grid-cols-2 md:grid-cols-5 gap-2"><Input placeholder="Name (ABC 411)" value={newC.name} onChange={e => setNewC(c => ({ ...c, name: e.target.value, shortName: e.target.value }))} /><Input type="datetime-local" value={newC.date} onChange={e => setNewC(c => ({ ...c, date: e.target.value }))} /><Input placeholder="URL" value={newC.url} onChange={e => setNewC(c => ({ ...c, url: e.target.value }))} /><Input type="number" placeholder="# problems" value={newC.totalProblems} onChange={e => setNewC(c => ({ ...c, totalProblems: parseInt(e.target.value) || 7 }))} className="font-mono" /><Btn primary onClick={add}>+ Add</Btn></div></Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card><div className="flex items-center gap-2 mb-3"><Clock size={14} className="text-amber-400" /><span className="text-sm font-semibold">Upcoming</span></div><div className="space-y-2">{upcoming.length === 0 && <div className="text-xs text-slate-600 py-4 text-center">Nothing upcoming.</div>}{upcoming.map(c => <div key={c.id} className="p-3 rounded-lg bg-white/[0.02] border border-white/5"><div className="flex justify-between items-start"><div><div className="font-semibold text-sm">{c.name}</div><div className="text-[10px] text-slate-500 font-mono">{new Date(c.date).toLocaleString()}</div></div><div className="text-right"><div className="text-amber-300 font-mono text-sm"><Countdown to={c.date} /></div>{c.url && <a href={c.url} target="_blank" rel="noreferrer" className="text-[10px] text-sky-400 hover:text-sky-300 inline-flex items-center gap-1">Open <ExternalLink size={9} /></a>}</div></div></div>)}</div></Card>
        <Card><div className="flex items-center gap-2 mb-3"><Trophy size={14} className="text-amber-400" /><span className="text-sm font-semibold">Past Contests</span></div><div className="space-y-2">{past.length === 0 && <div className="text-xs text-slate-600 py-4 text-center">No past contests yet.</div>}{past.slice().reverse().map(c => <div key={c.id} className="p-3 rounded-lg bg-white/[0.02] border border-white/5"><div className="flex justify-between"><div className="flex-1"><div className="font-semibold text-sm flex items-center gap-2">{c.name}{c.participated && <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">Participated</span>}</div><div className="text-[10px] text-slate-500 font-mono">{new Date(c.date).toLocaleDateString()}{c.participated && ` · Rank ${c.rank || '?'} · ${c.solvedCount}/${c.totalProblems} solved · ${c.penalty} pen · +${c.upsolved} upsolved`}</div></div><div className="flex gap-1"><Btn onClick={() => setEditing(c)}>Log</Btn><button onClick={() => del(c.id)} className="text-slate-600 hover:text-rose-400 px-1"><Trash2 size={14} /></button></div></div></div>)}</div></Card>
      </div>
      {editing && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setEditing(null)}><div onClick={e => e.stopPropagation()} className="glass rounded-2xl p-6 w-full max-w-md"><div className="flex justify-between items-center mb-4"><h3 className="font-semibold">Log: {editing.name}</h3><button onClick={() => setEditing(null)}><X size={16} /></button></div><div className="space-y-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.participated} onChange={e => setEditing({ ...editing, participated: e.target.checked })} /> Participated</label><div><label className="text-[10px] uppercase tracking-wider text-slate-500">Rank</label><Input type="number" value={editing.rank || ''} onChange={e => setEditing({ ...editing, rank: parseInt(e.target.value) || null })} /></div><div className="grid grid-cols-2 gap-2"><div><label className="text-[10px] uppercase tracking-wider text-slate-500">Solved</label><Input type="number" value={editing.solvedCount} onChange={e => setEditing({ ...editing, solvedCount: parseInt(e.target.value) || 0 })} /></div><div><label className="text-[10px] uppercase tracking-wider text-slate-500">Total</label><Input type="number" value={editing.totalProblems} onChange={e => setEditing({ ...editing, totalProblems: parseInt(e.target.value) || 7 })} /></div></div><div className="grid grid-cols-2 gap-2"><div><label className="text-[10px] uppercase tracking-wider text-slate-500">Penalty</label><Input type="number" value={editing.penalty} onChange={e => setEditing({ ...editing, penalty: parseInt(e.target.value) || 0 })} /></div><div><label className="text-[10px] uppercase tracking-wider text-slate-500">Upsolved</label><Input type="number" value={editing.upsolved} onChange={e => setEditing({ ...editing, upsolved: parseInt(e.target.value) || 0 })} /></div></div><div><label className="text-[10px] uppercase tracking-wider text-slate-500">Notes</label><TextArea rows={3} value={editing.notes} onChange={e => setEditing({ ...editing, notes: e.target.value })} /></div><Btn primary className="w-full" onClick={save}>Save</Btn></div></div></div>}
    </div>
  )
}

// ---------------- Analytics ----------------
const Analytics = () => {
  const [a, setA] = useState(null)
  useEffect(() => { api('/analytics').then(setA).catch(e => toast.error(e.message)) }, [])
  if (!a) return <div className="p-8 text-slate-500">Loading…</div>
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Analytics</div><h1 className="text-4xl font-bold tracking-tight">Your <span className="gradient-text">growth, visualized</span></h1></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Stat icon={Clock} label="Avg Solve Time" value={`${a.avgSolveTime}m`} accent="text-sky-400" /><Stat icon={Target} label="Solo Accuracy" value={`${a.accuracy}%`} sub="solved alone" accent="text-emerald-400" /><Stat icon={RotateCcw} label="Revision Rate" value={`${a.revisionCompletionRate}%"`} accent="text-violet-400" /><Stat icon={Clock} label="Total Study" value={`${Math.round(a.totalStudyMinutes / 60)}h`} sub={`${a.totalStudyMinutes}m`} accent="text-amber-400" /></div>
      <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Study time · last 30 days</div><ResponsiveContainer width="100%" height={240}><AreaChart data={a.last30}><CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" /><XAxis dataKey="date" stroke="#64748b" fontSize={10} /><YAxis stroke="#64748b" fontSize={10} /><Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #ffffff10', borderRadius: 8 }} /><defs><linearGradient id="dsa" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} /><stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} /></linearGradient><linearGradient id="be" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#a855f7" stopOpacity={0.8} /><stop offset="95%" stopColor="#a855f7" stopOpacity={0} /></linearGradient></defs><Area type="monotone" dataKey="dsa" stroke="#0ea5e9" fill="url(#dsa)" /><Area type="monotone" dataKey="backend" stroke="#a855f7" fill="url(#be)" /><Legend /></AreaChart></ResponsiveContainer></Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Topic mastery radar</div><ResponsiveContainer width="100%" height={300}><RadarChart data={a.radar}><PolarGrid stroke="#ffffff10" /><PolarAngleAxis dataKey="topic" stroke="#64748b" fontSize={9} /><PolarRadiusAxis stroke="#64748b" fontSize={9} /><Radar dataKey="value" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} /></RadarChart></ResponsiveContainer></Card>
        <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Difficulty distribution</div><ResponsiveContainer width="100%" height={300}><PieChart><Pie data={a.diffDist} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={4}>{a.diffDist.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #ffffff10', borderRadius: 8 }} /><Legend /></PieChart></ResponsiveContainer></Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-3">Strongest topics</div>{a.strongest.map((t, i) => <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/[0.02] border border-white/5 mb-2"><span className="w-6 h-6 rounded bg-emerald-500/20 text-emerald-300 text-xs flex items-center justify-center font-mono">{i+1}</span><span className="flex-1 text-sm">{t.topic}</span><span className="text-emerald-400 font-mono text-sm">{t.value}%</span></div>)}</Card>
        <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-3">Weakest topics</div>{a.weakest.length === 0 ? <div className="text-xs text-slate-600">No weak topics. Solid!</div> : a.weakest.map((t, i) => <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/[0.02] border border-white/5 mb-2"><span className="w-6 h-6 rounded bg-rose-500/20 text-rose-300 text-xs flex items-center justify-center font-mono">{i+1}</span><span className="flex-1 text-sm">{t.topic}</span><span className="text-rose-400 font-mono text-sm">{t.value}%</span></div>)}</Card>
      </div>
      {a.contestPerf.length > 0 && <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Contest performance</div><ResponsiveContainer width="100%" height={240}><LineChart data={a.contestPerf}><CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" /><XAxis dataKey="name" stroke="#64748b" fontSize={10} /><YAxis stroke="#64748b" fontSize={10} /><Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #ffffff10', borderRadius: 8 }} /><Line type="monotone" dataKey="solved" stroke="#10b981" strokeWidth={2} /><Line type="monotone" dataKey="rank" stroke="#f59e0b" strokeWidth={2} /><Legend /></LineChart></ResponsiveContainer></Card>}
    </div>
  )
}

// ---------------- Notes ----------------
const Notes = () => {
  const [notes, setNotes] = useState([]); const [filter, setFilter] = useState('all'); const [edit, setEdit] = useState(null); const [draft, setDraft] = useState({ title: '', content: '', type: 'note', topicSlug: '', tags: [] })
  const refresh = () => api('/notes').then(setNotes).catch(e => toast.error(e.message))
  useEffect(() => { refresh() }, [])
  const save = async () => { try { if (edit?.id) await api(`/notes/${edit.id}`, { method: 'PATCH', body: JSON.stringify(edit) }); else await api('/notes', { method: 'POST', body: JSON.stringify(draft) }); toast.success('Saved'); setEdit(null); setDraft({ title: '', content: '', type: 'note', topicSlug: '', tags: [] }); refresh() } catch (e) { toast.error(e.message) } }
  const del = async id => { try { await api(`/notes/${id}`, { method: 'DELETE' }); refresh() } catch (e) { toast.error(e.message) } }
  const typeColor = { note: 'bg-sky-500/15 text-sky-300', mistake: 'bg-rose-500/15 text-rose-300', tip: 'bg-amber-500/15 text-amber-300', insight: 'bg-violet-500/15 text-violet-300' }
  const filtered = filter === 'all' ? notes : notes.filter(n => n.type === filter)
  const target = edit || draft
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Notes & Mistakes</div><h1 className="text-4xl font-bold tracking-tight">Your <span className="gradient-text">second brain</span></h1><p className="text-slate-500 mt-1 text-sm">Capture tricks, mistakes, insights. Identify patterns over time.</p></div>
      <div className="flex gap-2">{['all', 'note', 'mistake', 'tip', 'insight'].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-md text-xs uppercase tracking-wider ${filter === f ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-slate-300'}`}>{f}</button>)}</div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1">
          <div className="text-xs uppercase tracking-wider text-slate-400 mb-3">{edit ? 'Edit note' : 'New note'}</div>
          <div className="space-y-2">
            <Input placeholder="Title" value={target.title} onChange={e => edit ? setEdit({ ...edit, title: e.target.value }) : setDraft({ ...draft, title: e.target.value })} />
            <Select value={target.type} onChange={e => edit ? setEdit({ ...edit, type: e.target.value }) : setDraft({ ...draft, type: e.target.value })} className="w-full"><option value="note">Note</option><option value="mistake">Mistake</option><option value="tip">Tip / Trick</option><option value="insight">Insight</option></Select>
            <Input placeholder="Topic (optional)" value={target.topicSlug || ''} onChange={e => edit ? setEdit({ ...edit, topicSlug: e.target.value }) : setDraft({ ...draft, topicSlug: e.target.value })} />
            <TextArea rows={8} placeholder="Markdown / plain text…" value={target.content} onChange={e => edit ? setEdit({ ...edit, content: e.target.value }) : setDraft({ ...draft, content: e.target.value })} className="font-mono" />
            <div className="flex gap-2"><Btn primary onClick={save} className="flex-1">{edit ? 'Update' : 'Save'}</Btn>{edit && <Btn onClick={() => setEdit(null)}>Cancel</Btn>}</div>
          </div>
        </Card>
        <div className="lg:col-span-2 space-y-3">
          {filtered.length === 0 && <Card className="text-center text-sm text-slate-600 py-12">No notes yet. Capture your first.</Card>}
          {filtered.map(n => <Card key={n.id} className="!p-4"><div className="flex justify-between items-start mb-2"><div><div className="font-semibold">{n.title}</div><div className="flex gap-2 mt-1 text-[10px] text-slate-500"><span className={`px-1.5 py-0.5 rounded font-medium ${typeColor[n.type]}`}>{n.type}</span>{n.topicSlug && <span className="font-mono">{n.topicSlug}</span>}<span>{new Date(n.createdAt).toLocaleDateString()}</span></div></div><div className="flex gap-1"><Btn onClick={() => setEdit(n)}>Edit</Btn><button onClick={() => del(n.id)} className="text-slate-600 hover:text-rose-400 px-1"><Trash2 size={14} /></button></div></div><div className="text-sm text-slate-300 whitespace-pre-wrap font-mono">{n.content}</div></Card>)}
        </div>
      </div>
    </div>
  )
}

// ---------------- Achievements ----------------
const Achievements = () => {
  const [list, setList] = useState([])
  useEffect(() => { api('/achievements').then(setList).catch(e => toast.error(e.message)) }, [])
  const unlocked = list.filter(a => a.unlocked).length
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Achievements</div><h1 className="text-4xl font-bold tracking-tight">Earn your <span className="gradient-text">badges</span></h1><p className="text-slate-500 mt-1 text-sm">{unlocked}/{list.length} unlocked · Keep grinding.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{list.map(a => { const Icon = ICONS[a.icon] || Trophy; const pct = Math.min(100, (a.progress / a.goal) * 100); return (
        <Card key={a.id} className={a.unlocked ? '!border-amber-500/30 bg-amber-500/[0.03]' : ''}>
          <div className="flex items-start gap-3"><div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.unlocked ? TIER[a.tier] : 'from-slate-700 to-slate-800'} flex items-center justify-center shrink-0 ${a.unlocked ? 'glow' : ''}`}>{a.unlocked ? <Icon size={22} className="text-white" /> : <Lock size={18} className="text-slate-500" />}</div><div className="flex-1 min-w-0"><div className="flex justify-between"><div className="font-semibold text-sm">{a.name}</div><span className={`text-[9px] uppercase tracking-wider ${a.unlocked ? 'text-amber-300' : 'text-slate-600'}`}>{a.tier}</span></div><div className="text-xs text-slate-500 mt-0.5">{a.desc}</div><div className="mt-2"><ProgressBar pct={pct} color={a.unlocked ? 'from-amber-400 to-yellow-300' : 'from-slate-600 to-slate-700'} /></div><div className="text-[10px] text-slate-500 font-mono mt-1">{a.progress}/{a.goal}</div></div></div>
        </Card>
      ) })}</div>
    </div>
  )
}

// ---------------- Settings ----------------
const SettingsPage = () => {
  const [name, setName] = useState(''); const [loaded, setLoaded] = useState(false); const [perm, setPerm] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'default')
  useEffect(() => { api('/profile').then(p => { setName(p.name); setLoaded(true) }) }, [])
  const save = async () => { try { await api('/profile', { method: 'PUT', body: JSON.stringify({ name }) }); toast.success('Profile updated') } catch (e) { toast.error(e.message) } }
  const askNotif = async () => { const r = await Notification.requestPermission(); setPerm(r); if (r === 'granted') toast.success('Notifications enabled') }
  if (!loaded) return <div className="p-8 text-slate-500">Loading…</div>
  return (
    <div className="p-8 space-y-6 max-w-[800px] mx-auto">
      <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Settings</div><h1 className="text-4xl font-bold tracking-tight">Your <span className="gradient-text">profile</span></h1></div>
      <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2"><User size={14} /> Identity</div><label className="text-[10px] uppercase tracking-wider text-slate-500">Display name</label><div className="flex gap-2 mt-1"><Input value={name} onChange={e => setName(e.target.value)} /><Btn primary onClick={save}>Save</Btn></div></Card>
      <Card><div className="text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2"><Bell size={14} /> Notifications</div><div className="flex items-center justify-between"><div><div className="text-sm">Browser notifications</div><div className="text-xs text-slate-500">Get reminded about overdue revisions and contests.</div></div><div>{perm === 'granted' ? <span className="text-xs text-emerald-400 font-mono">✓ Enabled</span> : perm === 'denied' ? <span className="text-xs text-rose-400 font-mono">Blocked</span> : <Btn primary onClick={askNotif}>Enable</Btn>}</div></div></Card>
    </div>
  )
}

// ---------------- Master Key ----------------
const MasterKey = () => {
  const [d, setD] = useState(null)
  const refresh = () => api('/master-key').then(setD).catch(e => toast.error(e.message))
  useEffect(() => { refresh() }, [])
  const toggle = async (p) => { try { await api(`/master-key/problems/${p.id}`, { method: 'PATCH', body: JSON.stringify({ solved: !p.solved }) }); refresh() } catch (e) { toast.error(e.message) } }
  if (!d) return <div className="p-8 text-slate-500">Loading…</div>
  if (!d.unlocked) {
    const up = d.unlockProgress
    return (
      <div className="p-8 space-y-6 max-w-[1000px] mx-auto">
        <div><div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-1">Master Key</div><h1 className="text-4xl font-bold tracking-tight">The <span className="gradient-text">final boss</span></h1><p className="text-slate-500 mt-1 text-sm">100 mixed-difficulty problems unlocked when every topic is mastered.</p></div>
        <Card className="text-center py-12">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-slate-700 to-slate-900 mx-auto flex items-center justify-center mb-4"><Lock size={32} className="text-slate-500" /></div>
          <h2 className="text-xl font-semibold mb-2">Locked</h2>
          <p className="text-sm text-slate-500 mb-6">Complete every lecture problem and lecture across all topics to unlock.</p>
          <div className="max-w-md mx-auto space-y-3">
            <div><div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Codeforces problems</span><span className="font-mono text-slate-300">{up.cf.done}/{up.cf.total}</span></div><ProgressBar pct={up.cf.total ? (up.cf.done / up.cf.total) * 100 : 0} color="from-sky-500 to-cyan-400" /></div>
            <div><div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Lecture problems</span><span className="font-mono text-slate-300">{up.lecProbs.done}/{up.lecProbs.total}</span></div><ProgressBar pct={up.lecProbs.total ? (up.lecProbs.done / up.lecProbs.total) * 100 : 0} color="from-violet-500 to-fuchsia-400" /></div>
            <div><div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Lectures completed</span><span className="font-mono text-slate-300">{up.lectures.done}/{up.lectures.total}</span></div><ProgressBar pct={up.lectures.total ? (up.lectures.done / up.lectures.total) * 100 : 0} color="from-emerald-500 to-teal-400" /></div>
          </div>
        </Card>
      </div>
    )
  }
  const easy = d.problems.filter(p => p.difficulty === 'Easy')
  const med = d.problems.filter(p => p.difficulty === 'Medium')
  const hard = d.problems.filter(p => p.difficulty === 'Hard')
  const Row = ({ p }) => (
    <div className={`flex items-center gap-3 p-2.5 rounded-lg glass ${p.solved ? 'border-emerald-500/30 bg-emerald-500/[0.03]' : ''}`}>
      <button onClick={() => toggle(p)} className={`w-6 h-6 rounded-md flex items-center justify-center border ${p.solved ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-white/10 hover:border-emerald-400'}`}>{p.solved && <CheckCircle2 size={14} />}</button>
      <div className="flex-1 min-w-0"><div className={`text-sm ${p.solved ? 'text-slate-400 line-through' : 'text-slate-100'}`}>{p.name}</div><div className="text-[10px] text-slate-500 font-mono flex gap-2">CF {p.contest}{p.letter} <DiffPill d={p.difficulty} /> ★ {p.rating}</div></div>
      <a href={p.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[10px]"><Globe size={11} /> Solve <ExternalLink size={9} /></a>
    </div>
  )
  return (
    <div className="p-8 space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-end justify-between"><div><div className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-1 flex items-center gap-2"><Crown size={14} /> Master Key — Unlocked</div><h1 className="text-4xl font-bold tracking-tight">The <span className="gradient-text">final 100</span></h1><p className="text-slate-500 mt-1 text-sm">Mixed-difficulty revision across every topic you've mastered.</p></div><div className="text-right"><div className="text-5xl font-bold gradient-text font-mono">{d.solved}/{d.total}</div><div className="text-[10px] uppercase tracking-wider text-slate-500">conquered</div></div></div>
      <Card><ProgressBar pct={d.total ? (d.solved / d.total) * 100 : 0} color="from-amber-400 to-yellow-300" /></Card>
      <Card><div className="flex items-center gap-2 mb-3"><span className="text-emerald-400 text-sm font-semibold">Easy</span><span className="text-[10px] text-slate-500 font-mono">{easy.filter(p=>p.solved).length}/{easy.length}</span></div><div className="space-y-2">{easy.map(p => <Row key={p.id} p={p} />)}</div></Card>
      <Card><div className="flex items-center gap-2 mb-3"><span className="text-amber-400 text-sm font-semibold">Medium</span><span className="text-[10px] text-slate-500 font-mono">{med.filter(p=>p.solved).length}/{med.length}</span></div><div className="space-y-2">{med.map(p => <Row key={p.id} p={p} />)}</div></Card>
      <Card><div className="flex items-center gap-2 mb-3"><span className="text-rose-400 text-sm font-semibold">Hard</span><span className="text-[10px] text-slate-500 font-mono">{hard.filter(p=>p.solved).length}/{hard.length}</span></div><div className="space-y-2">{hard.map(p => <Row key={p.id} p={p} />)}</div></Card>
    </div>
  )
}


// ---------------- Auth ----------------
const AuthScreen = ({ onLogin }) => {
  const [mode, setMode] = useState('login')
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [loading, setLoading] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api(mode === 'login' ? '/auth/login' : '/auth/register', { method: 'POST', body: JSON.stringify({ username: user, password: pass }) })
      toast.success(mode === 'login' ? 'Logged in' : 'Registered')
      onLogin()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md !p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-purple-600 flex items-center justify-center glow"><Zap size={24} className="text-white" /></div>
          <div><h1 className="text-2xl font-bold tracking-tight">DSA OS</h1><p className="text-slate-500 text-sm">Compound daily.</p></div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Username</label><Input required value={user} onChange={e=>setUser(e.target.value)} /></div>
          <div><label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Password</label><Input required type="password" value={pass} onChange={e=>setPass(e.target.value)} /></div>
          <Btn primary className="w-full py-2.5 text-sm mt-2" disabled={loading}>{loading ? 'Wait...' : (mode === 'login' ? 'Sign In' : 'Create Account')}</Btn>
        </form>
        <div className="mt-6 text-center text-sm text-slate-500">
          {mode === 'login' ? 'New here? ' : 'Have an account? '}
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-sky-400 hover:underline">{mode === 'login' ? 'Create an account' : 'Sign in'}</button>
        </div>
      </Card>
    </div>
  )
}

// ---------------- App Shell ----------------
function App() {
  const [view, setView] = useState('dashboard')
  const [topicSlug, setTopicSlug] = useState(null)
  const [auth, setAuth] = useState('loading')
  const goTopic = (slug) => { setTopicSlug(slug); setView('topic') }
  const setV = (v) => { setView(v); setTopicSlug(null) }
  useEffect(() => {
    const handleAuth = () => setAuth('auth')
    window.addEventListener('auth_error', handleAuth)
    api('/profile').then(() => setAuth('app')).catch(() => setAuth('auth'))
    return () => window.removeEventListener('auth_error', handleAuth)
  }, [])
  if (auth === 'loading') return <div className="min-h-screen grid-bg flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-sky-500 border-t-transparent animate-spin"/></div>
  if (auth === 'auth') return <AuthScreen onLogin={() => setAuth('app')} />
  return (
    <div className="flex grid-bg min-h-screen">
      <Sidebar view={view} setView={setV} />
      <main className="flex-1 min-w-0">
        {view === 'dashboard' && <Dashboard goTopic={goTopic} setView={setV} />}
        {view === 'dsa' && <DSATracker goTopic={goTopic} />}
        {view === 'revision' && <RevisionCenter />}
        {view === 'backend' && <BackendTracker />}
        {view === 'contests' && <Contests />}
        {view === 'analytics' && <Analytics />}
        {view === 'notes' && <Notes />}
        {view === 'achievements' && <Achievements />}
        {view === 'master' && <MasterKey />}
        {view === 'settings' && <SettingsPage />}
        {view === 'topic' && topicSlug && <TopicPage slug={topicSlug} back={() => setV('dsa')} />}
      </main>
    </div>
  )
}
export default App
