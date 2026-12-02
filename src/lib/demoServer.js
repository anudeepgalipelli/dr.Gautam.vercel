import { uploadCache } from './contentContext';

const FIRST_NAMES = [
  'Ramesh', 'Lakshmi', 'Srinivas', 'Padma', 'Raju', 'Anjali', 'Venkatesh', 'Sravani', 'Mahesh', 'Swapna',
  'Naresh', 'Kavitha', 'Suresh', 'Bhavani', 'Ravi', 'Sunitha', 'Prakash', 'Renuka', 'Krishna', 'Manasa',
];
const LAST_NAMES = ['Goud', 'Reddy', 'Rao', 'Yadav', 'Naidu', 'Sharma', 'Chary', 'Kumar', 'Devi', 'Patel'];
const AREAS = ['Kanchanbagh', 'Santosh Nagar', 'Champapet', 'Saidabad', 'Chandrayangutta', 'Barkas', 'Malakpet', 'Dilsukhnagar'];
const CONCERNS = ['Diabetes', 'Thyroid', 'Blood pressure', 'Asthma / COPD', 'Fever', 'Anemia', 'Elderly care', 'Joint pain'];

const DB_KEY = 'ggp_demo_db_v1';
const TZ = 'Asia/Kolkata';
const DEFAULT_PASSWORD = 'admin123';

const todayIst = () => new Date().toLocaleDateString('en-CA', { timeZone: TZ });
const nowIst = () => new Date().toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
const addDays = (dateStr, days) => new Date(Date.parse(`${dateStr}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);

function createSeedDb() {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];

  const today = todayIst();
  const month = today.slice(0, 7);
  const ids = {};
  const tables = {
    media: [],
    inventory_items: [],
    stock_moves: [],
    staff: [],
    expenses: [],
    visits: [],
  };

  const insert = (table, row) => {
    const rec = {
      id: (ids[table] = (ids[table] || 0) + 1),
      created_at: new Date().toISOString(),
      ...row,
    };
    tables[table].push(rec);
    return rec;
  };

  const patients = Array.from({ length: 40 }, (_, i) => ({
    name: `${FIRST_NAMES[i % FIRST_NAMES.length]} ${pick(LAST_NAMES)}`,
    phone: `9${String(8e8 + Math.floor(rand() * 199999999)).slice(0, 9)}`,
    age: String(22 + Math.floor(rand() * 60)),
    gender: i % 2 ? 'Female' : 'Male',
    place: pick(AREAS),
  }));

  const seenPhones = new Set();
  for (let offset = 30; offset >= 0; offset--) {
    const date = addDays(today, -offset);
    if (new Date(`${date}T00:00:00Z`).getUTCDay() === 0 && offset) continue;
    const count = offset === 0 ? 7 : 6 + Math.floor(rand() * 9);
    for (let token = 1; token <= count; token++) {
      const patient = pick(patients);
      const isFollowUp = seenPhones.has(patient.phone);
      seenPhones.add(patient.phone);
      const status = offset > 0 || token <= 4 ? 'Done' : token === 5 ? 'With doctor' : 'Waiting';
      insert('visits', {
        date,
        time: `${String(9 + Math.floor((token * 8) / count)).padStart(2, '0')}:${String(Math.floor(rand() * 6) * 10).padStart(2, '0')}`,
        token,
        ...patient,
        concern: isFollowUp ? 'Review' : pick(CONCERNS),
        visit_type: isFollowUp ? 'Follow-up' : 'New',
        fee: isFollowUp ? 300 : 600,
        payment_mode: rand() < 0.55 ? 'UPI' : 'Cash',
        status,
        notes: '',
        source: rand() < 0.15 ? 'Website' : 'Walk-in',
      });
    }
  }

  insert('visits', {
    date: today,
    time: '',
    token: 0,
    name: 'Shirisha Reddy',
    phone: '9849012345',
    age: '',
    gender: '',
    place: '',
    concern: 'Diabetes',
    visit_type: 'New',
    fee: 0,
    payment_mode: 'Cash',
    status: 'Requested',
    notes: `Requested online ${today} 08:12`,
    source: 'Website',
  });
  insert('visits', {
    date: addDays(today, 1),
    time: '',
    token: 0,
    name: 'Anil Kumar',
    phone: '9701234567',
    age: '',
    gender: '',
    place: '',
    concern: 'Thyroid',
    visit_type: 'New',
    fee: 0,
    payment_mode: 'Cash',
    status: 'Requested',
    notes: `Requested online ${today} 07:45`,
    source: 'Website',
  });

  const stockItems = [
    ['Glucometer test strips (50)', 'Consumable', 'box', 14, 6, 650, 0, 'Sri Sai Pharma', 'GS2291', addDays(today, 210)],
    ['Lancets (100)', 'Consumable', 'box', 5, 6, 180, 0, 'Sri Sai Pharma', 'LN114', addDays(today, 600)],
    ['Insulin pen needles 4 mm', 'Consumable', 'box', 8, 4, 520, 0, 'Sri Sai Pharma', 'PN876', addDays(today, 40)],
    ['Inhaler spacer device', 'Device', 'pcs', 6, 3, 210, 300, 'MedLine Surgicals', '', ''],
    ['Disposable syringes 2 ml', 'Consumable', 'box', 3, 4, 320, 0, 'MedLine Surgicals', '', ''],
    ['Examination gloves (M)', 'Consumable', 'box', 9, 3, 410, 0, 'MedLine Surgicals', 'GL55', addDays(today, 500)],
    ['Pulse oximeter', 'Device', 'pcs', 2, 1, 900, 0, 'MedLine Surgicals', '', ''],
    ['BP monitor cuff (adult)', 'Device', 'pcs', 1, 1, 650, 0, 'MedLine Surgicals', '', ''],
  ];
  for (const [name, category, unit, quantity, reorder_level, cost_price, sale_price, supplier, batch, expiry_date] of stockItems) {
    const item = insert('inventory_items', {
      name,
      category,
      unit,
      quantity,
      reorder_level,
      cost_price,
      sale_price,
      supplier,
      batch,
      expiry_date,
      notes: '',
    });
    insert('stock_moves', { item_id: item.id, date: addDays(today, -20), change: quantity + 5, reason: 'Opening stock', note: '' });
    insert('stock_moves', { item_id: item.id, date: addDays(today, -3), change: -5, reason: 'Used', note: '' });
  }

  const staffRows = [
    ['Swathi', 'Nurse', '9866001122', 15000, '2023-06-01'],
    ['Ramu', 'Receptionist', '9866003344', 12000, '2024-01-15'],
    ['Divya', 'Diabetes educator', '9866005566', 22000, '2024-08-01'],
  ].map(([name, role, phone, salary, joined_on]) =>
    insert('staff', { name, role, phone, salary, joined_on, active: 1, notes: '' })
  );

  const monthDay = (d) => {
    const candidate = `${month}-${String(d).padStart(2, '0')}`;
    return candidate <= today ? candidate : today;
  };
  const expenses = [
    [monthDay(1), 'Rent', 'Clinic rent', 25000, 'Bank transfer', null],
    [monthDay(3), 'Electricity', 'Power bill', 4200, 'UPI', null],
    [monthDay(3), 'Internet & phone', 'Broadband', 799, 'UPI', null],
    [monthDay(5), 'Medicines & supplies', 'Sri Sai Pharma – monthly order', 8600, 'Bank transfer', null],
    [monthDay(7), 'Tea & refreshments', 'Tea, biscuits', 650, 'Cash', null],
    [monthDay(1), 'Salary', 'Salary – Swathi', 15000, 'Bank transfer', staffRows[0].id],
    [monthDay(1), 'Salary', 'Salary – Ramu', 12000, 'Bank transfer', staffRows[1].id],
    [today, 'Cleaning', 'Cleaning supplies', 480, 'Cash', null],
  ];
  for (const [date, category, description, amount, payment_mode, staff_id] of expenses) {
    insert('expenses', { date, category, description, amount, payment_mode, staff_id });
  }

  return {
    tables,
    ids,
    content: {},
    settings: {
      password: DEFAULT_PASSWORD,
      secret: crypto.randomUUID(),
    },
  };
}

let db;

function loadDb() {
  try {
    db = JSON.parse(localStorage.getItem(DB_KEY));
  } catch {
    db = null;
  }
  if (!db?.tables) {
    db = createSeedDb();
  }
}

function saveDb() {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    throw new HttpError(507, 'This browser’s storage is full. Use Settings → Reset demo data.');
  }
}

const getTable = (name) => db.tables[name];
const findById = (table, id) => getTable(table).find((r) => r.id === Number(id));
const insertRow = (table, row) => {
  const rec = {
    id: (db.ids[table] = (db.ids[table] || 0) + 1),
    created_at: new Date().toISOString(),
    ...row,
  };
  getTable(table).push(rec);
  return rec;
};

const openUploadsDb = () =>
  new Promise((resolve, reject) => {
    const req = indexedDB.open('ggp_demo_uploads', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

async function withStore(mode, fn) {
  const idb = await openUploadsDb();
  return new Promise((resolve, reject) => {
    const tx = idb.transaction('files', mode);
    const req = fn(tx.objectStore('files'));
    tx.oncomplete = () => resolve(req?.result ?? req);
    tx.onerror = () => reject(tx.error);
  });
}

async function preloadUploads() {
  try {
    const idb = await openUploadsDb();
    await new Promise((resolve) => {
      const cursorReq = idb.transaction('files').objectStore('files').openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (!cursor) return resolve();
        uploadCache.set(`/uploads/${cursor.key}`, URL.createObjectURL(cursor.value));
        cursor.continue();
      };
      cursorReq.onerror = () => resolve();
    });
  } catch {
    // Ignore IndexedDB unavailability
  }
}

export async function resetDemo() {
  localStorage.removeItem(DB_KEY);
  localStorage.removeItem('ggp_content_v1');
  await withStore('readwrite', (store) => store.clear()).catch(() => {});
}

class HttpError extends Error {
  constructor(status, message, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

const badRequest = (msg) => new HttpError(400, msg);

function validateFields(input = {}, spec, { partial = false } = {}) {
  const out = {};
  for (const [key, def] of Object.entries(spec)) {
    const { type, required } = typeof def === 'string' ? { type: def } : def;
    if (!(key in input)) {
      if (required && !partial) throw badRequest(`${key} is required.`);
      continue;
    }
    let val = input[key];
    if (type === 'number' || type === 'int') {
      val = val === '' || val == null ? 0 : Number(val);
      if (!Number.isFinite(val)) throw badRequest(`${key} must be a number.`);
      if (type === 'int') val = Math.trunc(val);
    } else if (type === 'bool') {
      val = +!!val;
    } else if (type === 'date') {
      val = val == null ? '' : String(val);
      if (val && !/^\d{4}-\d{2}-\d{2}$/.test(val)) throw badRequest(`${key} must be a date (YYYY-MM-DD).`);
      if (required && !val) throw badRequest(`${key} is required.`);
    } else if (type === 'ref') {
      val = val === '' || val == null ? null : Number(val);
    } else {
      val = val == null ? '' : String(val).trim().slice(0, 2000);
      if (required && !val) throw badRequest(`${key} is required.`);
    }
    out[key] = val;
  }
  return out;
}

const cmpStr = (a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' });
const chainCmp =
  (...fns) =>
  (a, b) => {
    for (const fn of fns) {
      const d = fn(a, b);
      if (d) return d;
    }
    return 0;
  };
const asc = (k) => (a, b) => (a[k] < b[k] ? -1 : +(a[k] > b[k]));
const desc = (k) => (a, b) => -asc(k)(a, b);
const nextToken = (date) => Math.max(0, ...getTable('visits').filter((v) => v.date === date).map((v) => v.token)) + 1;

const RESOURCES = {
  inventory_items: {
    defaults: {
      category: 'Medicine',
      unit: 'pcs',
      quantity: 0,
      reorder_level: 0,
      cost_price: 0,
      sale_price: 0,
      supplier: '',
      batch: '',
      expiry_date: '',
      notes: '',
    },
    spec: {
      name: { type: 'text', required: true },
      category: 'text',
      unit: 'text',
      reorder_level: 'number',
      cost_price: 'number',
      sale_price: 'number',
      supplier: 'text',
      batch: 'text',
      expiry_date: 'date',
      notes: 'text',
    },
    sort: (a, b) => cmpStr(a.name, b.name),
  },
  staff: {
    defaults: { role: '', phone: '', salary: 0, joined_on: '', active: 1, notes: '' },
    spec: {
      name: { type: 'text', required: true },
      role: 'text',
      phone: 'text',
      salary: 'number',
      joined_on: 'date',
      active: 'bool',
      notes: 'text',
    },
    sort: chainCmp(desc('active'), (a, b) => cmpStr(a.name, b.name)),
  },
  expenses: {
    defaults: { category: 'Other', description: '', amount: 0, payment_mode: 'Cash', staff_id: null },
    spec: {
      date: { type: 'date', required: true },
      category: { type: 'text', required: true },
      description: 'text',
      amount: { type: 'number', required: true },
      payment_mode: 'text',
      staff_id: 'ref',
    },
    sort: chainCmp(desc('date'), desc('id')),
    filter: (q) => (row) =>
      (!q.from || row.date >= q.from) &&
      (!q.to || row.date <= q.to) &&
      (!q.category || row.category === q.category) &&
      (!q.staff_id || row.staff_id === Number(q.staff_id)),
  },
  visits: {
    defaults: {
      time: '',
      token: 0,
      phone: '',
      age: '',
      gender: '',
      place: '',
      concern: '',
      visit_type: 'New',
      fee: 0,
      payment_mode: 'Cash',
      status: 'Waiting',
      notes: '',
      source: 'Walk-in',
    },
    spec: {
      date: 'date',
      time: 'text',
      token: 'int',
      name: { type: 'text', required: true },
      phone: 'text',
      age: 'text',
      gender: 'text',
      place: 'text',
      concern: 'text',
      visit_type: 'text',
      fee: 'number',
      payment_mode: 'text',
      status: 'text',
      notes: 'text',
      source: 'text',
    },
    sort: chainCmp(desc('date'), asc('token'), asc('id')),
    filter: (q) => {
      const term = (q.q || '').toLowerCase();
      return (row) =>
        (!q.from || row.date >= q.from) &&
        (!q.to || row.date <= q.to) &&
        (!q.date || row.date === q.date) &&
        (!term || row.name.toLowerCase().includes(term) || row.phone.includes(term)) &&
        (!q.phone || row.phone === q.phone) &&
        (!q.status || row.status === q.status);
    },
    beforeCreate: (row) => {
      row.date ||= todayIst();
      row.time ||= nowIst();
      row.token ||= nextToken(row.date);
      if (!row.visit_type && row.phone) {
        row.visit_type = getTable('visits').some((v) => v.phone === row.phone) ? 'Follow-up' : 'New';
      }
    },
  },
};

function handleResource(table, method, id, body, query) {
  const { spec, defaults, sort, filter, beforeCreate } = RESOURCES[table];
  if (method === 'GET' && !id) {
    const rows = getTable(table).filter(filter ? filter(query) : () => true);
    if (table === 'visits' && query.status) {
      rows.sort(chainCmp(asc('date'), asc('id')));
    } else {
      rows.sort(sort);
    }
    return rows.slice(0, table === 'visits' && query.q ? 200 : 2000);
  }
  if (method === 'POST' && !id) {
    const data = validateFields(body, spec);
    beforeCreate?.(data);
    const created = insertRow(table, { ...defaults, ...data });
    if (table === 'inventory_items') {
      const qty = Number(body?.quantity) || 0;
      if (qty > 0) {
        created.quantity = qty;
        insertRow('stock_moves', { item_id: created.id, date: todayIst(), change: qty, reason: 'Opening stock', note: '' });
      }
    }
    return [201, created];
  }
  const existing = findById(table, id);
  if (method === 'PUT') {
    if (!existing) throw new HttpError(404, 'Not found.');
    return Object.assign(existing, validateFields(body, spec, { partial: true }));
  }
  if (method === 'DELETE') {
    db.tables[table] = getTable(table).filter((r) => r.id !== Number(id));
    if (table === 'inventory_items') {
      db.tables.stock_moves = getTable('stock_moves').filter((m) => m.item_id !== Number(id));
    }
    if (table === 'staff') {
      for (const exp of getTable('expenses')) {
        if (exp.staff_id === Number(id)) exp.staff_id = null;
      }
    }
    return { ok: true };
  }
  throw new HttpError(404, 'Not found.');
}

const findMediaUsage = (url) =>
  Object.entries(db.content)
    .filter(([, val]) => JSON.stringify(val).includes(url))
    .map(([k]) => k);

const MIME_EXT = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

const isCompletedVisit = (v) => v.status !== 'Requested' && v.status !== 'Cancelled';
const sumField = (rows, key) => rows.reduce((acc, r) => acc + (Number(r[key]) || 0), 0);

async function routeRequest(method, path, query, body, token) {
  if (path === '/health') return { ok: true, demo: true };
  if (path === '/content' && method === 'GET') return { sections: db.content };

  if (path === '/login' && method === 'POST') {
    if (String(body?.password || '') !== db.settings.password) {
      throw new HttpError(401, 'Wrong password.');
    }
    return { token: db.settings.secret, defaultPassword: db.settings.password === DEFAULT_PASSWORD };
  }

  if (path === '/appointments' && method === 'POST') {
    if (body?.website) return [201, { ok: true }];
    const name = String(body?.name || '').trim().slice(0, 100);
    const phone = String(body?.phone || '').replace(/[^\d+]/g, '').slice(-10);
    const concern = String(body?.concern || '').trim().slice(0, 100);
    let date = String(body?.date || '');
    if (!name) throw badRequest('Please enter the patient’s name.');
    if (!/^[6-9]\d{9}$/.test(phone)) throw badRequest('Please enter a valid 10-digit mobile number.');

    const today = todayIst();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) date = today;
    if (date > addDays(today, 90)) throw badRequest('Please choose a date within the next three months.');

    const existing = getTable('visits').find((v) => v.phone === phone && v.date === date && v.status === 'Requested');
    if (existing) {
      Object.assign(existing, { name, concern });
    } else {
      const prior = getTable('visits').some((v) => v.phone === phone && v.status !== 'Requested');
      insertRow('visits', {
        ...RESOURCES.visits.defaults,
        date,
        name,
        phone,
        concern,
        visit_type: prior ? 'Follow-up' : 'New',
        status: 'Requested',
        source: 'Website',
        notes: `Requested online ${today} ${nowIst()}`,
      });
    }
    return [201, { ok: true, date }];
  }

  if (token !== db.settings.secret) throw new HttpError(401, 'Please sign in again.');
  if (path === '/me') return { ok: true, defaultPassword: db.settings.password === DEFAULT_PASSWORD };

  if (path === '/password' && method === 'POST') {
    if (String(body?.current || '') !== db.settings.password) throw badRequest('Current password is wrong.');
    if (String(body?.next || '').length < 8) throw badRequest('New password must be at least 8 characters.');
    db.settings.password = String(body.next);
    db.settings.secret = crypto.randomUUID();
    return { token: db.settings.secret };
  }

  if (path === '/media' && method === 'POST') {
    const ext = MIME_EXT[body?.type];
    if (!ext || !body.size) throw badRequest('Upload a JPG, PNG, WebP, GIF or AVIF image.');
    const filename = `${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 12)}.${ext}`;
    await withStore('readwrite', (s) => s.put(body, filename));
    uploadCache.set(`/uploads/${filename}`, URL.createObjectURL(body));
    return [
      201,
      {
        ...insertRow('media', {
          filename,
          original_name: String(query.name || '').slice(0, 200),
          mime: body.type,
          size: body.size,
        }),
        url: `/uploads/${filename}`,
      },
    ];
  }

  if (path === '/media' && method === 'GET') {
    return [...getTable('media')].reverse().map((m) => {
      const url = `/uploads/${m.filename}`;
      return { ...m, url, usedIn: findMediaUsage(url) };
    });
  }

  let match = path.match(/^\/media\/(\d+)$/);
  if (match && method === 'DELETE') {
    const item = findById('media', match[1]);
    if (!item) throw new HttpError(404, 'Not found.');
    const url = `/uploads/${item.filename}`;
    const usedIn = findMediaUsage(url);
    if (usedIn.length && query.force !== '1') {
      throw new HttpError(409, `This image is used in: ${usedIn.join(', ')}.`, { usedIn });
    }
    db.tables.media = getTable('media').filter((m) => m.id !== item.id);
    await withStore('readwrite', (s) => s.delete(item.filename)).catch(() => {});
    URL.revokeObjectURL(uploadCache.get(url));
    uploadCache.delete(url);
    return { ok: true };
  }

  match = path.match(/^\/content\/([a-zA-Z][a-zA-Z0-9]{0,40})$/);
  if (match && method === 'PUT') {
    if (body?.value === undefined) throw badRequest('value is required.');
    db.content[match[1]] = body.value;
    return { ok: true };
  }
  if (match && method === 'DELETE') {
    delete db.content[match[1]];
    return { ok: true };
  }

  match = path.match(/^\/inventory\/(\d+)\/moves$/);
  if (match && method === 'GET') {
    return getTable('stock_moves')
      .filter((m) => m.item_id === Number(match[1]))
      .sort(chainCmp(desc('date'), desc('id')))
      .slice(0, 500);
  }
  if (match && method === 'POST') {
    const data = validateFields(body, {
      date: 'date',
      change: { type: 'number', required: true },
      reason: 'text',
      note: 'text',
    });
    if (!data.change) throw badRequest('Enter a quantity other than zero.');
    const item = findById('inventory_items', match[1]);
    if (!item) throw badRequest('Item not found.');
    if (item.quantity + data.change < 0) throw badRequest(`Only ${item.quantity} ${item.unit} in stock.`);
    insertRow('stock_moves', {
      item_id: item.id,
      date: data.date || todayIst(),
      change: data.change,
      reason: data.reason || (data.change > 0 ? 'Stock in' : 'Stock out'),
      note: data.note || '',
    });
    item.quantity += data.change;
    return [201, item];
  }

  match = path.match(/^\/staff\/(\d+)\/pay$/);
  if (match && method === 'POST') {
    const staff = findById('staff', match[1]);
    if (!staff) throw new HttpError(404, 'Not found.');
    const data = validateFields(body, { date: 'date', amount: 'number', month: 'text', payment_mode: 'text' });
    const amount = data.amount || staff.salary;
    if (amount <= 0) throw badRequest('Enter the amount paid.');
    return [
      201,
      insertRow('expenses', {
        date: data.date || todayIst(),
        category: 'Salary',
        description: `Salary – ${staff.name}${data.month ? ` (${data.month})` : ''}`,
        amount,
        payment_mode: data.payment_mode || 'Cash',
        staff_id: staff.id,
      }),
    ];
  }

  match = path.match(/^\/visits\/(\d+)\/arrive$/);
  if (match && method === 'POST') {
    const visit = findById('visits', match[1]);
    if (!visit) throw badRequest('Visit not found.');
    const today = todayIst();
    return Object.assign(visit, { date: today, time: nowIst(), token: nextToken(today), status: 'Waiting' });
  }

  match = path.match(/^\/(inventory|staff|expenses|visits)(?:\/(\d+))?$/);
  if (match) {
    return handleResource(match[1] === 'inventory' ? 'inventory_items' : match[1], method, match[2], body, query);
  }

  if (path === '/dashboard') {
    const today = todayIst();
    const month = today.slice(0, 7);
    const visits = getTable('visits');
    const inventory = getTable('inventory_items');
    const expenses = getTable('expenses');

    const todayVisits = visits.filter((v) => v.date === today && isCompletedVisit(v));
    const monthVisits = visits.filter((v) => v.date.startsWith(month) && isCompletedVisit(v));
    const monthExpenses = expenses.filter((e) => e.date.startsWith(month));

    const dailyMap = new Map();
    for (const v of visits) {
      if (v.date > addDays(today, -14) && v.date <= today && isCompletedVisit(v)) {
        const entry = dailyMap.get(v.date) || { date: v.date, n: 0, fees: 0 };
        entry.n += 1;
        entry.fees += Number(v.fee) || 0;
        dailyMap.set(v.date, entry);
      }
    }

    const categoryMap = new Map();
    for (const exp of monthExpenses) {
      categoryMap.set(exp.category, (categoryMap.get(exp.category) || 0) + exp.amount);
    }

    const pickItem = ({ id, name, quantity, unit, reorder_level, expiry_date }) => ({
      id,
      name,
      quantity,
      unit,
      reorder_level,
      expiry_date,
    });

    return {
      today,
      visitsToday: { n: todayVisits.length, fees: sumField(todayVisits, 'fee') },
      requests: visits.filter((v) => v.status === 'Requested').length,
      waiting: visits.filter((v) => v.date === today && v.status === 'Waiting').length,
      visitsMonth: { n: monthVisits.length, fees: sumField(monthVisits, 'fee') },
      expensesMonth: sumField(monthExpenses, 'amount'),
      expensesToday: sumField(expenses.filter((e) => e.date === today), 'amount'),
      lowStock: inventory.filter((i) => i.quantity <= i.reorder_level).sort(asc('quantity')).slice(0, 20).map(pickItem),
      expiring: inventory
        .filter((i) => i.expiry_date && i.expiry_date <= addDays(today, 60) && i.quantity > 0)
        .sort(asc('expiry_date'))
        .slice(0, 20)
        .map(pickItem),
      last14: [...dailyMap.values()].sort(asc('date')),
      expenseByCategory: [...categoryMap].map(([category, total]) => ({ category, total })).sort(desc('total')),
      defaultPassword: db.settings.password === DEFAULT_PASSWORD,
    };
  }

  if (path === '/backup') {
    const out = { exportedAt: new Date().toISOString(), demo: true, content: db.content };
    for (const [k, v] of Object.entries(db.tables)) out[k] = v;
    return out;
  }

  throw new HttpError(404, 'Not found.');
}

const jsonResponse = (status, data) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function install() {
  loadDb();
  saveDb();
  await Promise.race([preloadUploads(), new Promise((resolve) => setTimeout(resolve, 1500))]);

  const origFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith('/api/')) {
      return origFetch(input, init);
    }
    const method = (init.method || 'GET').toUpperCase();
    const token = (new Headers(init.headers).get('Authorization') || '').replace(/^Bearer\s+/i, '');
    let body = init.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return jsonResponse(400, { error: 'Bad request.' });
      }
    }
    const query = Object.fromEntries(url.searchParams);
    try {
      loadDb();
      const result = await routeRequest(method, url.pathname.slice(4).replace(/\/$/, ''), query, body, token);
      saveDb();
      const [status, payload] = Array.isArray(result) && typeof result[0] === 'number' ? result : [200, result];
      return jsonResponse(status, payload);
    } catch (err) {
      return err instanceof HttpError
        ? jsonResponse(err.status, { error: err.message, ...err.data })
        : (console.error(err), jsonResponse(500, { error: 'Something went wrong.' }));
    }
  };
}
