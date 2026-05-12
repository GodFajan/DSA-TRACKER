import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { TOPICS, buildProblems, buildLectures, buildMasterProblems, LECTURE_PLAN } from '@/lib/seed-data'
import { dailyQuote } from '@/lib/quotes'

let client, db, seeded = false

async function connectToMongo() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME)
  }
  if (!seeded) { await seedIfNeeded(db); seeded = true }
  return db
}

async function seedIfNeeded(db) {
  if (await db.collection('topics').countDocuments() === 0) {
    await db.collection('topics').insertMany(TOPICS.map(t => ({ ...t })))
  }
  if (await db.collection('problems').countDocuments() === 0) {
    const problems = buildProblems().map(p => ({ ...p, solved: false, bookmarked: false, notes: '', tags: [], timeTaken: 0, solvedAlone: false, hintUsed: false, editorialNeeded: false, revisionCount: 0, solvedAt: null }))
    await db.collection('problems').insertMany(problems)
  }
  if (await db.collection('profile').countDocuments() === 0) {
    await db.collection('profile').insertOne({ userId: 'default-user', name: 'Fajan', createdAt: new Date() })
  }
  if (await db.collection('topic_lectures').countDocuments() === 0) {
    const lecs = buildLectures()
    if (lecs.length) await db.collection('topic_lectures').insertMany(lecs)
  } else {
    const oopsLecs = await db.collection('topic_lectures').countDocuments({ topicSlug: 'oops' })
    if (oopsLecs === 0) {
      const lecs = buildLectures().filter(l => l.topicSlug === 'oops')
      if (lecs.length) await db.collection('topic_lectures').insertMany(lecs)
    }
  }
  if (await db.collection('master_problems').countDocuments() === 0) {
    await db.collection('master_problems').insertMany(buildMasterProblems())
  }
  // Seed upcoming ABC contests (weekly Saturdays)
  if (await db.collection('contests').countDocuments() === 0) {
    const list = []
    const base = new Date()
    const dayOfWeek = base.getDay()
    const daysToSat = (6 - dayOfWeek + 7) % 7 || 7
    let abcNum = 410
    for (let i = 0; i < 6; i++) {
      const d = new Date(base); d.setDate(base.getDate() + daysToSat + i * 7); d.setHours(17, 30, 0, 0)
      list.push({ id: uuidv4(), userId: 'default-user', name: `AtCoder Beginner Contest ${abcNum + i}`, shortName: `ABC ${abcNum + i}`, date: d, url: `https://atcoder.jp/contests/abc${abcNum + i}`, participated: false, rank: null, solvedCount: 0, totalProblems: 7, penalty: 0, notes: '', upsolved: 0, createdAt: new Date() })
    }
    await db.collection('contests').insertMany(list)
  }
}

function cors(r) {
  r.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  r.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH')
  r.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return r
}
export async function OPTIONS() { return cors(new NextResponse(null, { status: 200 })) }

const hashPassword = p => require('crypto').createHash('sha256').update(p).digest('hex');
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

async function logActivity(db, userId, { problemsDelta = 0, studyMinutes = 0, lecturesDelta = 0, backendMinutes = 0, backendLecturesDelta = 0 } = {}) {
  const key = todayKey()
  await db.collection('activity').updateOne(
    { userId: userId, date: key },
    { $inc: { problemsSolved: problemsDelta, studyMinutes, lecturesCompleted: lecturesDelta, backendMinutes, backendLecturesCompleted: backendLecturesDelta }, $setOnInsert: { userId: userId, date: key, createdAt: new Date() }, $set: { updatedAt: new Date() } },
    { upsert: true }
  )
}
const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
const diffDays = (a, b) => Math.round((parseDate(a) - parseDate(b)) / 86400000)

async function computeStreaks(db, userId) {
  const acts = await db.collection('activity').find({ userId: userId }).sort({ date: -1 }).toArray()
  const set = new Set(acts.filter(a => (a.problemsSolved || 0) > 0 || (a.studyMinutes || 0) >= 20 || (a.lecturesCompleted || 0) > 0 || (a.backendMinutes || 0) >= 20).map(a => a.date))
  let current = 0
  const today = todayKey()
  const yest = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d) })()
  let cursor = set.has(today) ? today : (set.has(yest) ? yest : null)
  if (cursor) {
    current = 1
    while (true) { const d = new Date(parseDate(cursor)); d.setDate(d.getDate() - 1); const k = dayKey(d); if (set.has(k)) { current++; cursor = k } else break }
  }
  let longest = 0, run = 0, prev = null
  for (const d of [...set].sort()) { if (!prev || diffDays(d, prev) === 1) run++; else run = 1; if (run > longest) longest = run; prev = d }
  return { current, longest }
}

async function computeAchievements(db, userId) {
  const problems = await db.collection('problems').find({}).toArray()
  const solved = problems.filter(p => p.solved)
  const lectures = await db.collection('lectures').find({ userId: userId }).toArray()
  const lecturesDone = lectures.filter(l => l.status === 'Completed').length
  const contests = await db.collection('contests').find({ userId: userId }).toArray()
  const participated = contests.filter(c => c.participated).length
  const revs = await db.collection('revisions').find({ userId: userId, status: 'completed' }).toArray()
  const streaks = await computeStreaks(db, userId)
  const backendLectures = await db.collection('backend_lectures').find({ userId: userId }).toArray()
  const backendDone = backendLectures.filter(l => l.status === 'Completed').length
  const topicsCompleted = TOPICS.filter(t => { const tp = problems.filter(p => p.topicSlug === t.slug); return tp.length > 0 && tp.every(p => p.solved) }).length

  return [
    { id: 'first-solve', name: 'First Blood', desc: 'Solve your first problem', icon: 'Flame', tier: 'bronze', unlocked: solved.length >= 1, progress: Math.min(1, solved.length), goal: 1 },
    { id: 'solve-10', name: 'Getting Warm', desc: 'Solve 10 problems', icon: 'Zap', tier: 'bronze', unlocked: solved.length >= 10, progress: Math.min(10, solved.length), goal: 10 },
    { id: 'solve-50', name: 'Half Century', desc: 'Solve 50 problems', icon: 'Target', tier: 'silver', unlocked: solved.length >= 50, progress: Math.min(50, solved.length), goal: 50 },
    { id: 'solve-100', name: 'Centurion', desc: 'Solve 100 problems', icon: 'Trophy', tier: 'gold', unlocked: solved.length >= 100, progress: Math.min(100, solved.length), goal: 100 },
    { id: 'first-hard', name: 'Hard Mode', desc: 'Solve your first Hard problem', icon: 'Sword', tier: 'silver', unlocked: solved.some(p => p.difficulty === 'Hard'), progress: solved.some(p => p.difficulty === 'Hard') ? 1 : 0, goal: 1 },
    { id: 'streak-7', name: 'Week Warrior', desc: 'Maintain a 7-day streak', icon: 'Flame', tier: 'silver', unlocked: streaks.longest >= 7, progress: Math.min(7, streaks.longest), goal: 7 },
    { id: 'streak-30', name: 'Month of Mastery', desc: 'Maintain a 30-day streak', icon: 'Crown', tier: 'gold', unlocked: streaks.longest >= 30, progress: Math.min(30, streaks.longest), goal: 30 },
    { id: 'rev-master', name: 'Revision Master', desc: 'Complete 25 revisions', icon: 'RotateCcw', tier: 'silver', unlocked: revs.length >= 25, progress: Math.min(25, revs.length), goal: 25 },
    { id: 'first-contest', name: 'Arena Entered', desc: 'Participate in your first contest', icon: 'Swords', tier: 'bronze', unlocked: participated >= 1, progress: Math.min(1, participated), goal: 1 },
    { id: 'contests-5', name: 'Contest Veteran', desc: 'Participate in 5 contests', icon: 'Trophy', tier: 'gold', unlocked: participated >= 5, progress: Math.min(5, participated), goal: 5 },
    { id: 'backend-7', name: 'Backend Apprentice', desc: 'Complete 7 backend lectures', icon: 'Layers', tier: 'silver', unlocked: backendDone >= 7, progress: Math.min(7, backendDone), goal: 7 },
    { id: 'topic-1', name: 'Topic Crusher', desc: 'Complete all problems in a topic', icon: 'CheckCircle2', tier: 'gold', unlocked: topicsCompleted >= 1, progress: Math.min(1, topicsCompleted), goal: 1 },
  ]
}

async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method
  const cookieStore = cookies()
  const userId = cookieStore.get('session_token')?.value
  if (!userId && route !== '/auth/login' && route !== '/auth/register' && route !== '/' && method !== 'OPTIONS') return cors(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
  try {
    const db = await connectToMongo()
    if (route === '/' && method === 'GET') return cors(NextResponse.json({ message: 'DSA Tracker API' }))

    // Auth
    if (route === '/auth/register' && method === 'POST') {
      const { username, password } = await request.json()
      if (!username || !password) return cors(NextResponse.json({ error: 'Username and password required' }, { status: 400 }))
      const existing = await db.collection('users').findOne({ username })
      if (existing) return cors(NextResponse.json({ error: 'Username taken' }, { status: 400 }))
      const id = uuidv4()
      await db.collection('users').insertOne({ id, username, password: hashPassword(password), createdAt: new Date() })
      await db.collection('profile').insertOne({ userId: id, name: username, createdAt: new Date() })
      
      const clist = []
      const base = new Date()
      const dayOfWeek = base.getDay()
      const daysToSat = (6 - dayOfWeek + 7) % 7 || 7
      let abcNum = 410
      for (let i = 0; i < 6; i++) {
        const d = new Date(base); d.setDate(base.getDate() + daysToSat + i * 7); d.setHours(17, 30, 0, 0)
        clist.push({ id: uuidv4(), userId: id, name: `AtCoder Beginner Contest ${abcNum + i}`, shortName: `ABC ${abcNum + i}`, date: d, url: `https://atcoder.jp/contests/abc${abcNum + i}`, participated: false, rank: null, solvedCount: 0, totalProblems: 7, penalty: 0, notes: '', upsolved: 0, createdAt: new Date() })
      }
      await db.collection('contests').insertMany(clist)

      const res = cors(NextResponse.json({ ok: true, userId: id }))
      res.cookies.set('session_token', id, { httpOnly: true, path: '/' })
      return res
    }
    if (route === '/auth/login' && method === 'POST') {
      const { username, password } = await request.json()
      const user = await db.collection('users').findOne({ username, password: hashPassword(password) })
      if (!user) return cors(NextResponse.json({ error: 'Invalid credentials' }, { status: 401 }))
      const res = cors(NextResponse.json({ ok: true, userId: user.id }))
      res.cookies.set('session_token', user.id, { httpOnly: true, path: '/' })
      return res
    }
    if (route === '/auth/logout' && method === 'POST') {
      const res = cors(NextResponse.json({ ok: true }))
      res.cookies.set('session_token', '', { maxAge: 0, path: '/' })
      return res
    }


    // Profile
    if (route === '/profile' && method === 'GET') {
      const p = await db.collection('profile').findOne({ userId: userId }) || { name: 'Fajan' }
      return cors(NextResponse.json({ name: p.name }))
    }
    if (route === '/profile' && method === 'PUT') {
      const body = await request.json()
      await db.collection('profile').updateOne({ userId: userId }, { $set: { name: body.name } }, { upsert: true })
      return cors(NextResponse.json({ name: body.name }))
    }

    // Daily quote
    if (route === '/quote' && method === 'GET') return cors(NextResponse.json(dailyQuote()))

    // Topics
    if (route === '/topics' && method === 'GET') {
      const topics = await db.collection('topics').find({}).sort({ order: 1 }).toArray()
      const problems = await db.collection('problems').find({}).toArray()
      const lecs = await db.collection('topic_lectures').find({}).toArray()
      const byTopic = {}
      for (const p of problems) {
        const b = byTopic[p.topicSlug] = byTopic[p.topicSlug] || { total: 0, solved: 0, easy: 0, easyTotal: 0, med: 0, medTotal: 0, hard: 0, hardTotal: 0, lecTotal: 0, lecDone: 0, lecProbTotal: 0, lecProbDone: 0 }
        b.total++; if (p.solved) b.solved++
        if (p.difficulty === 'Easy') { b.easyTotal++; if (p.solved) b.easy++ }
        if (p.difficulty === 'Medium') { b.medTotal++; if (p.solved) b.med++ }
        if (p.difficulty === 'Hard') { b.hardTotal++; if (p.solved) b.hard++ }
      }
      for (const l of lecs) {
        const b = byTopic[l.topicSlug] = byTopic[l.topicSlug] || { total: 0, solved: 0, easy: 0, easyTotal: 0, med: 0, medTotal: 0, hard: 0, hardTotal: 0, lecTotal: 0, lecDone: 0, lecProbTotal: 0, lecProbDone: 0 }
        b.lecTotal++; if (l.status === 'Completed') b.lecDone++
        b.lecProbTotal += l.problems.length
        b.lecProbDone += l.problems.filter(p => p.solved).length
      }
      return cors(NextResponse.json(topics.map(({ _id, ...t }) => ({ ...t, stats: byTopic[t.slug] || { total: 0, solved: 0, lecTotal: 0, lecDone: 0, lecProbTotal: 0, lecProbDone: 0 } }))))
    }
    const tm = route.match(/^\/topics\/([^/]+)$/)
    if (tm && method === 'GET') {
      const topic = await db.collection('topics').findOne({ slug: tm[1] })
      if (!topic) return cors(NextResponse.json({ error: 'not found' }, { status: 404 }))
      const problems = await db.collection('problems').find({ topicSlug: tm[1] }).sort({ order: 1 }).toArray()
      const lecture = await db.collection('lectures').findOne({ topicSlug: tm[1], userId: userId }) || { status: 'Not Started', notes: '', watchMinutes: 0, confidence: 0, content: '' }
      const topicLectures = await db.collection('topic_lectures').find({ topicSlug: tm[1] }).sort({ order: 1 }).toArray()
      const { _id, ...rest } = topic
      return cors(NextResponse.json({ topic: rest, problems: problems.map(({ _id, ...p }) => p), lecture: { ...lecture, _id: undefined }, lectures: topicLectures.map(({ _id, ...l }) => l) }))
    }

    // Topic Lecture: mark done with daily limit
    const tlmDone = route.match(/^\/topic-lectures\/([^/]+)\/done$/)
    if (tlmDone && method === 'POST') {
      const id = tlmDone[1]
      const lec = await db.collection('topic_lectures').findOne({ id })
      if (!lec) return cors(NextResponse.json({ error: 'not found' }, { status: 404 }))
      if (lec.status === 'Completed') return cors(NextResponse.json({ ok: true, already: true }))
      const start = new Date(); start.setHours(0, 0, 0, 0)
      const doneToday = await db.collection('topic_lectures').countDocuments({ status: 'Completed', completedAt: { $gte: start } })
      if (doneToday >= 2) return cors(NextResponse.json({ error: 'Only watching lectures will not help — start solving problems! (max 2 lectures per day)' }, { status: 429 }))
      await db.collection('topic_lectures').updateOne({ id }, { $set: { status: 'Completed', completedAt: new Date() } })
      await logActivity(db, userId, { lecturesDelta: 1, studyMinutes: 30 })
      return cors(NextResponse.json({ ok: true }))
    }
    // Toggle lecture problem solved
    const tlmProb = route.match(/^\/topic-lectures\/([^/]+)\/problem\/(\d+)$/)
    if (tlmProb && method === 'POST') {
      const id = tlmProb[1]; const n = parseInt(tlmProb[2])
      const lec = await db.collection('topic_lectures').findOne({ id })
      if (!lec) return cors(NextResponse.json({ error: 'not found' }, { status: 404 }))
      const idx = lec.problems.findIndex(p => p.n === n)
      if (idx < 0) return cors(NextResponse.json({ error: 'bad n' }, { status: 400 }))
      const nowSolved = !lec.problems[idx].solved
      lec.problems[idx].solved = nowSolved
      lec.problems[idx].solvedAt = nowSolved ? new Date() : null
      await db.collection('topic_lectures').updateOne({ id }, { $set: { problems: lec.problems } })
      if (nowSolved) await logActivity(db, userId, { problemsDelta: 1, studyMinutes: 5 })
      return cors(NextResponse.json({ ok: true, solved: nowSolved }))
    }

    // Master Key
    if (route === '/master-key' && method === 'GET') {
      const problems = await db.collection('problems').find({}).toArray()
      const lecs = await db.collection('topic_lectures').find({}).toArray()
      const allCfSolved = problems.length > 0 && problems.every(p => p.solved)
      const allLecProbsSolved = lecs.length > 0 && lecs.every(l => l.problems.every(p => p.solved))
      const allLecsDone = lecs.length > 0 && lecs.every(l => l.status === 'Completed')
      const unlocked = allLecProbsSolved && allLecsDone // CF problems not required to unlock Master Key
      const mp = await db.collection('master_problems').find({}).sort({ order: 1 }).toArray()
      const solved = mp.filter(p => p.solved).length
      // progress for the lock
      const cfDone = problems.filter(p => p.solved).length
      const lecProbDone = lecs.reduce((s, l) => s + l.problems.filter(p => p.solved).length, 0)
      const lecProbTotal = lecs.reduce((s, l) => s + l.problems.length, 0)
      const lecDone = lecs.filter(l => l.status === 'Completed').length
      return cors(NextResponse.json({
        unlocked, problems: mp.map(({ _id, ...p }) => p), solved, total: mp.length,
        unlockProgress: {
          cf: { done: cfDone, total: problems.length },
          lecProbs: { done: lecProbDone, total: lecProbTotal },
          lectures: { done: lecDone, total: lecs.length },
        }
      }))
    }
    const mkpm = route.match(/^\/master-key\/problems\/([^/]+)$/)
    if (mkpm && method === 'PATCH') {
      const id = mkpm[1]; const b = await request.json()
      const existing = await db.collection('master_problems').findOne({ id })
      if (!existing) return cors(NextResponse.json({ error: 'not found' }, { status: 404 }))
      const upd = { $set: {} }
      for (const k of ['solved', 'bookmarked', 'notes', 'timeTaken']) if (k in b) upd.$set[k] = b[k]
      if ('solved' in b && b.solved && !existing.solved) { upd.$set.solvedAt = new Date(); await logActivity(db, userId, { problemsDelta: 1, studyMinutes: b.timeTaken || 0 }) }
      await db.collection('master_problems').updateOne({ id }, upd)
      const u = await db.collection('master_problems').findOne({ id })
      return cors(NextResponse.json({ ...u, _id: undefined }))
    }

    // Problems
    const pm = route.match(/^\/problems\/([^/]+)$/)
    if (pm && method === 'PATCH') {
      const id = pm[1]; const body = await request.json()
      const existing = await db.collection('problems').findOne({ id })
      if (!existing) return cors(NextResponse.json({ error: 'not found' }, { status: 404 }))
      const update = { $set: {} }
      for (const k of ['solved', 'bookmarked', 'notes', 'tags', 'timeTaken', 'solvedAlone', 'hintUsed', 'editorialNeeded']) if (k in body) update.$set[k] = body[k]
      if ('solved' in body && body.solved && !existing.solved) {
        update.$set.solvedAt = new Date()
        await logActivity(db, userId, { problemsDelta: 1, studyMinutes: body.timeTaken || 0 })
        const revs = [1, 3, 7, 15].map(d => { const due = new Date(); due.setDate(due.getDate() + d); return { id: uuidv4(), userId: userId, problemId: id, topicSlug: existing.topicSlug, intervalDays: d, dueDate: due, status: 'pending', createdAt: new Date() } })
        await db.collection('revisions').insertMany(revs)
      } else if ('timeTaken' in body && body.timeTaken && !body.solved) {
        await logActivity(db, userId, { studyMinutes: body.timeTaken })
      }
      await db.collection('problems').updateOne({ id }, update)
      const updated = await db.collection('problems').findOne({ id })
      const { _id, ...rest } = updated; return cors(NextResponse.json(rest))
    }

    // Lectures (DSA topic lectures)
    const lm = route.match(/^\/lectures\/([^/]+)$/)
    if (lm && method === 'PUT') {
      const slug = lm[1]; const body = await request.json()
      const before = await db.collection('lectures').findOne({ topicSlug: slug, userId: userId })
      await db.collection('lectures').updateOne({ topicSlug: slug, userId: userId }, { $set: { ...body, updatedAt: new Date() }, $setOnInsert: { topicSlug: slug, userId: userId, createdAt: new Date() } }, { upsert: true })
      if (before?.status !== 'Completed' && body.status === 'Completed') await logActivity(db, userId, { lecturesDelta: 1, studyMinutes: body.watchMinutes || 0 })
      else if ((body.watchMinutes || 0) > (before?.watchMinutes || 0)) await logActivity(db, userId, { studyMinutes: (body.watchMinutes || 0) - (before?.watchMinutes || 0) })
      const lecture = await db.collection('lectures').findOne({ topicSlug: slug, userId: userId })
      const { _id, ...rest } = lecture; return cors(NextResponse.json(rest))
    }

    // Dashboard
    if (route === '/dashboard' && method === 'GET') {
      const problems = await db.collection('problems').find({}).toArray()
      const lecs = await db.collection('topic_lectures').find({}).toArray()
      const lecProbDone = lecs.reduce((s, l) => s + l.problems.filter(p => p.solved).length, 0)
      const lecProbTotal = lecs.reduce((s, l) => s + l.problems.length, 0)
      const mps = await db.collection('master_problems').find({}).toArray()
      const mpDone = mps.filter(p => p.solved).length
      const total = problems.length + lecProbTotal + mps.length
      const solved = problems.filter(p => p.solved).length + lecProbDone + mpDone
      const topics = await db.collection('topics').find({}).sort({ order: 1 }).toArray()
      const acts = await db.collection('activity').find({ userId: userId }).toArray()
      const today = acts.find(a => a.date === todayKey()) || {}
      const streaks = await computeStreaks(db, userId)
      const profile = await db.collection('profile').findOne({ userId: userId }) || { name: 'Fajan' }
      // backend stats
      const bLectures = await db.collection('backend_lectures').find({ userId: userId }).toArray()
      const bLecturesDone = bLectures.filter(l => l.status === 'Completed').length
      const backendPct = bLectures.length ? Math.round((bLecturesDone / bLectures.length) * 100) : 0
      const last7 = []
      for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); const a = acts.find(x => x.date === k) || {}; last7.push({ date: k, minutes: a.studyMinutes || 0, problems: a.problemsSolved || 0, backend: a.backendMinutes || 0, day: d.toLocaleDateString('en', { weekday: 'short' }) }) }
      const heatmap = []
      for (let i = 104; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); const a = acts.find(x => x.date === k); heatmap.push({ date: k, count: a ? (a.problemsSolved || 0) + Math.floor((a.studyMinutes || 0) / 30) + Math.floor((a.backendMinutes || 0) / 30) : 0 }) }
      const allRev = await db.collection('revisions').find({ userId: userId, status: 'pending' }).toArray()
      const now = new Date()
      const mastery = topics.map(t => { const tp = problems.filter(p => p.topicSlug === t.slug); const s = tp.filter(p => p.solved).length; return { slug: t.slug, name: t.name, color: t.color, pct: tp.length ? Math.round((s / tp.length) * 100) : 0, solved: s, total: tp.length } })
      const contests = await db.collection('contests').find({ userId: userId, date: { $gte: new Date() } }).sort({ date: 1 }).limit(1).toArray()
      const nextContest = contests[0] ? { ...contests[0], _id: undefined } : null
      return cors(NextResponse.json({
        name: profile.name, quote: dailyQuote(),
        totalSolved: solved, totalProblems: total,
        dsaPct: total ? Math.round((solved / total) * 100) : 0,
        backendPct, backendLecturesDone: bLecturesDone, backendLecturesTotal: bLectures.length,
        currentStreak: streaks.current, longestStreak: streaks.longest,
        todayMinutes: today.studyMinutes || 0, todayProblems: today.problemsSolved || 0, todayBackend: today.backendMinutes || 0,
        weekly: last7, heatmap,
        revisionPending: allRev.length, revisionOverdue: allRev.filter(r => new Date(r.dueDate) < now).length,
        mastery, nextContest,
      }))
    }

    // Revisions
    if (route === '/revisions' && method === 'GET') {
      const revs = await db.collection('revisions').find({ userId: userId, status: 'pending' }).sort({ dueDate: 1 }).toArray()
      const ids = revs.map(r => r.problemId)
      const problems = await db.collection('problems').find({ id: { $in: ids } }).toArray()
      const pmap = Object.fromEntries(problems.map(p => [p.id, p]))
      return cors(NextResponse.json(revs.map(({ _id, ...r }) => ({ ...r, problem: pmap[r.problemId] ? { ...pmap[r.problemId], _id: undefined } : null }))))
    }
    const rcm = route.match(/^\/revisions\/([^/]+)\/complete$/)
    if (rcm && method === 'POST') {
      const id = rcm[1]
      await db.collection('revisions').updateOne({ id }, { $set: { status: 'completed', completedAt: new Date() } })
      const rev = await db.collection('revisions').findOne({ id })
      if (rev) await db.collection('problems').updateOne({ id: rev.problemId }, { $inc: { revisionCount: 1 } })
      await logActivity(db, userId, { studyMinutes: 10 })
      return cors(NextResponse.json({ ok: true }))
    }

    // Notes / Mistakes Journal
    if (route === '/notes' && method === 'GET') {
      const notes = await db.collection('notes').find({ userId: userId }).sort({ createdAt: -1 }).toArray()
      return cors(NextResponse.json(notes.map(({ _id, ...n }) => n)))
    }
    if (route === '/notes' && method === 'POST') {
      const body = await request.json()
      const note = { id: uuidv4(), userId: userId, title: body.title || 'Untitled', content: body.content || '', type: body.type || 'note', topicSlug: body.topicSlug || '', tags: body.tags || [], createdAt: new Date(), updatedAt: new Date() }
      await db.collection('notes').insertOne(note)
      return cors(NextResponse.json({ ...note, _id: undefined }))
    }
    const nm = route.match(/^\/notes\/([^/]+)$/)
    if (nm && method === 'PATCH') {
      await db.collection('notes').updateOne({ id: nm[1] }, { $set: { ...(await request.json()), updatedAt: new Date() } })
      const n = await db.collection('notes').findOne({ id: nm[1] })
      return cors(NextResponse.json({ ...n, _id: undefined }))
    }
    if (nm && method === 'DELETE') {
      await db.collection('notes').deleteOne({ id: nm[1] })
      return cors(NextResponse.json({ ok: true }))
    }

    // Contests
    if (route === '/contests' && method === 'GET') {
      let list = await db.collection('contests').find({ userId: userId }).sort({ date: 1 }).toArray()
      if (list.length === 0) {
        const clist = []
        const base = new Date()
        const dayOfWeek = base.getDay()
        const daysToSat = (6 - dayOfWeek + 7) % 7 || 7
        let abcNum = 410
        for (let i = 0; i < 6; i++) {
          const d = new Date(base); d.setDate(base.getDate() + daysToSat + i * 7); d.setHours(17, 30, 0, 0)
          clist.push({ id: uuidv4(), userId: userId, name: `AtCoder Beginner Contest ${abcNum + i}`, shortName: `ABC ${abcNum + i}`, date: d, url: `https://atcoder.jp/contests/abc${abcNum + i}`, participated: false, rank: null, solvedCount: 0, totalProblems: 7, penalty: 0, notes: '', upsolved: 0, createdAt: new Date() })
        }
        await db.collection('contests').insertMany(clist)
        list = clist
      }
      return cors(NextResponse.json(list.map(({ _id, ...c }) => c)))
    }
    if (route === '/contests' && method === 'POST') {
      const b = await request.json()
      const c = { id: uuidv4(), userId: userId, name: b.name, shortName: b.shortName || b.name, date: new Date(b.date), url: b.url || '', participated: false, rank: null, solvedCount: 0, totalProblems: b.totalProblems || 7, penalty: 0, notes: '', upsolved: 0, createdAt: new Date() }
      await db.collection('contests').insertOne(c)
      return cors(NextResponse.json({ ...c, _id: undefined }))
    }
    const cm = route.match(/^\/contests\/([^/]+)$/)
    if (cm && method === 'PATCH') {
      const b = await request.json()
      if (b.date) b.date = new Date(b.date)
      await db.collection('contests').updateOne({ id: cm[1] }, { $set: { ...b, updatedAt: new Date() } })
      const c = await db.collection('contests').findOne({ id: cm[1] })
      return cors(NextResponse.json({ ...c, _id: undefined }))
    }
    if (cm && method === 'DELETE') { await db.collection('contests').deleteOne({ id: cm[1] }); return cors(NextResponse.json({ ok: true })) }

    // Backend Tracker
    if (route === '/backend' && method === 'GET') {
      const lectures = await db.collection('backend_lectures').find({ userId: userId }).sort({ order: 1, createdAt: 1 }).toArray()
      const projects = await db.collection('backend_projects').find({ userId: userId }).sort({ createdAt: -1 }).toArray()
      const apis = await db.collection('backend_apis').find({ userId: userId }).sort({ createdAt: -1 }).toArray()
      const acts = await db.collection('activity').find({ userId: userId }).toArray()
      const today = acts.find(a => a.date === todayKey()) || {}
      const last7 = []
      for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); const a = acts.find(x => x.date === k) || {}; last7.push({ date: k, minutes: a.backendMinutes || 0, day: d.toLocaleDateString('en', { weekday: 'short' }) }) }
      return cors(NextResponse.json({
        lectures: lectures.map(({ _id, ...x }) => x), projects: projects.map(({ _id, ...x }) => x), apis: apis.map(({ _id, ...x }) => x),
        todayMinutes: today.backendMinutes || 0, weeklyBackend: last7,
        totalApis: apis.length, totalProjects: projects.length,
        completedLectures: lectures.filter(l => l.status === 'Completed').length, totalLectures: lectures.length
      }))
    }
    if (route === '/backend/study' && method === 'POST') {
      const b = await request.json()
      await logActivity(db, userId, { backendMinutes: b.minutes || 0 })
      return cors(NextResponse.json({ ok: true }))
    }
    if (route === '/backend/lectures' && method === 'POST') {
      const b = await request.json()
      const l = { id: uuidv4(), userId: userId, title: b.title || 'Untitled', status: b.status || 'Not Started', duration: b.duration || 0, watchMinutes: 0, notes: b.notes || '', topic: b.topic || '', url: b.url || '', createdAt: new Date() }
      await db.collection('backend_lectures').insertOne(l)
      return cors(NextResponse.json({ ...l, _id: undefined }))
    }
    const blm = route.match(/^\/backend\/lectures\/([^/]+)$/)
    if (blm && method === 'PATCH') {
      const b = await request.json()
      const before = await db.collection('backend_lectures').findOne({ id: blm[1] })
      await db.collection('backend_lectures').updateOne({ id: blm[1] }, { $set: { ...b, updatedAt: new Date() } })
      if (before?.status !== 'Completed' && b.status === 'Completed') await logActivity(db, userId, { backendLecturesDelta: 1, backendMinutes: b.watchMinutes || before?.duration || 0 })
      else if ((b.watchMinutes || 0) > (before?.watchMinutes || 0)) await logActivity(db, userId, { backendMinutes: (b.watchMinutes || 0) - (before?.watchMinutes || 0) })
      const l = await db.collection('backend_lectures').findOne({ id: blm[1] })
      return cors(NextResponse.json({ ...l, _id: undefined }))
    }
    if (blm && method === 'DELETE') { await db.collection('backend_lectures').deleteOne({ id: blm[1] }); return cors(NextResponse.json({ ok: true })) }
    if (route === '/backend/projects' && method === 'POST') {
      const b = await request.json()
      const p = { id: uuidv4(), userId: userId, name: b.name, description: b.description || '', status: b.status || 'Planning', url: b.url || '', repoUrl: b.repoUrl || '', deployed: !!b.deployed, createdAt: new Date() }
      await db.collection('backend_projects').insertOne(p)
      return cors(NextResponse.json({ ...p, _id: undefined }))
    }
    const bpm = route.match(/^\/backend\/projects\/([^/]+)$/)
    if (bpm && method === 'PATCH') { await db.collection('backend_projects').updateOne({ id: bpm[1] }, { $set: { ...(await request.json()) } }); const p = await db.collection('backend_projects').findOne({ id: bpm[1] }); return cors(NextResponse.json({ ...p, _id: undefined })) }
    if (bpm && method === 'DELETE') { await db.collection('backend_projects').deleteOne({ id: bpm[1] }); return cors(NextResponse.json({ ok: true })) }
    if (route === '/backend/apis' && method === 'POST') {
      const b = await request.json()
      const a = { id: uuidv4(), userId: userId, name: b.name, method: b.method || 'GET', path: b.path || '/', description: b.description || '', projectId: b.projectId || '', createdAt: new Date() }
      await db.collection('backend_apis').insertOne(a)
      return cors(NextResponse.json({ ...a, _id: undefined }))
    }
    const bam = route.match(/^\/backend\/apis\/([^/]+)$/)
    if (bam && method === 'DELETE') { await db.collection('backend_apis').deleteOne({ id: bam[1] }); return cors(NextResponse.json({ ok: true })) }

    // Analytics
    if (route === '/analytics' && method === 'GET') {
      const problems = await db.collection('problems').find({}).toArray()
      const topics = await db.collection('topics').find({}).sort({ order: 1 }).toArray()
      const acts = await db.collection('activity').find({ userId: userId }).sort({ date: 1 }).toArray()
      const contests = await db.collection('contests').find({ userId: userId, participated: true }).sort({ date: 1 }).toArray()
      const revsAll = await db.collection('revisions').find({ userId: userId }).toArray()
      const revsDone = revsAll.filter(r => r.status === 'completed').length
      const solvedProblems = problems.filter(p => p.solved)
      const avgSolveTime = solvedProblems.length ? Math.round(solvedProblems.reduce((s, p) => s + (p.timeTaken || 0), 0) / solvedProblems.length) : 0
      const aloneCount = solvedProblems.filter(p => p.solvedAlone).length
      const accuracy = solvedProblems.length ? Math.round((aloneCount / solvedProblems.length) * 100) : 0
      const last30 = []
      for (let i = 29; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); const a = acts.find(x => x.date === k) || {}; last30.push({ date: k.slice(5), dsa: a.studyMinutes || 0, backend: a.backendMinutes || 0, problems: a.problemsSolved || 0 }) }
      const radar = topics.map(t => { const tp = problems.filter(p => p.topicSlug === t.slug); const s = tp.filter(p => p.solved).length; return { topic: t.name.length > 10 ? t.name.slice(0, 9) + '…' : t.name, value: tp.length ? Math.round((s / tp.length) * 100) : 0 } })
      const diffDist = [
        { name: 'Easy', value: solvedProblems.filter(p => p.difficulty === 'Easy').length, total: problems.filter(p => p.difficulty === 'Easy').length, color: '#10b981' },
        { name: 'Medium', value: solvedProblems.filter(p => p.difficulty === 'Medium').length, total: problems.filter(p => p.difficulty === 'Medium').length, color: '#f59e0b' },
        { name: 'Hard', value: solvedProblems.filter(p => p.difficulty === 'Hard').length, total: problems.filter(p => p.difficulty === 'Hard').length, color: '#f43f5e' },
      ]
      const sortedByPct = [...radar].sort((a, b) => b.value - a.value)
      const contestPerf = contests.map(c => ({ name: c.shortName, rank: c.rank || 0, solved: c.solvedCount || 0 }))
      return cors(NextResponse.json({
        last30, radar, diffDist, contestPerf,
        avgSolveTime, accuracy, revisionCompletionRate: revsAll.length ? Math.round((revsDone / revsAll.length) * 100) : 0,
        strongest: sortedByPct.slice(0, 3), weakest: sortedByPct.slice().reverse().slice(0, 3).filter(t => t.value < 100),
        totalStudyMinutes: acts.reduce((s, a) => s + (a.studyMinutes || 0) + (a.backendMinutes || 0), 0)
      }))
    }

    // Achievements
    if (route === '/achievements' && method === 'GET') return cors(NextResponse.json(await computeAchievements(db, userId)))

    return cors(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))
  } catch (error) {
    console.error('API Error:', error)
    return cors(NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 }))
  }
}
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
