// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isValidDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

function add(args) {
  const hanIndex = args.indexOf('--han');
  if (hanIndex === -1) {
    const title = args.join(' ').trim();
    if (title === '') fail('Tên việc không được rỗng.');
    const data = load();
    const task = { id: data.nextId, title, done: false };
    data.tasks.push(task);
    data.nextId += 1;
    save(data);
    console.log(`Đã thêm #${task.id}: ${task.title}`);
    return;
  }

  if (args.indexOf('--han', hanIndex + 1) !== -1) {
    fail('Tham số --han bị lặp.');
  }
  if (args.length !== hanIndex + 2) {
    fail('Thiếu hoặc dư giá trị sau --han (cần đúng dạng --han YYYY-MM-DD ở cuối lệnh).');
  }

  const due = args[hanIndex + 1];
  if (!isValidDate(due)) {
    fail(`Ngày không hợp lệ: "${due}". Cần dạng YYYY-MM-DD có thật trên lịch.`);
  }

  const title = args.slice(0, hanIndex).join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');

  const data = load();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title} (hạn ${task.due})`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const duePart = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${duePart}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function todayString() {
  const now = new Date();
  const y = String(now.getFullYear());
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function due(args) {
  if (args.length > 1) {
    fail('Cách dùng: node todo.js due [<YYYY-MM-DD>]');
  }
  const targetDate = args.length === 1 ? args[0] : todayString();
  if (!isValidDate(targetDate)) {
    fail(`Ngày không hợp lệ: "${targetDate}". Cần dạng YYYY-MM-DD có thật trên lịch.`);
  }

  const data = load();
  const items = data.tasks
    .filter(t => !t.done && typeof t.due === 'string' && t.due <= targetDate)
    .sort((a, b) => (a.due !== b.due ? a.due.localeCompare(b.due) : a.id - b.id));

  if (items.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }

  for (const t of items) {
    const overdue = t.due < targetDate ? ', quá hạn' : '';
    console.log(`#${t.id} [ ] ${t.title} (hạn ${t.due}${overdue})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" [--han YYYY-MM-DD] | list | done <số> | due [<YYYY-MM-DD>]');
}
commands[command](args);
