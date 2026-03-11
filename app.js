const COLORS = ['#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#C77DFF','#FF9A3C'];

let todos = [
  { id: uid(), text: 'Kofe sotib olish ☕', color: '#FFD93D', done: false },
  { id: uid(), text: 'Onaga qo\'ng\'iroq qilish 📞', color: '#6BCB77', done: false },
];

function uid() {
  return Math.random().toString(36).substr(2, 9);
}

function randomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

function render() {
  const list = document.getElementById('todoList');
  const footer = document.getElementById('footer');
  const doneCount = document.getElementById('doneCount');
  const totalCount = document.getElementById('totalCount');

  list.innerHTML = '';

  if (todos.length === 0) {
    list.innerHTML = '<p class="text-center text-zinc-700 text-xs tracking-widest py-8 font-mono">bo\'sh / empty</p>';
    footer.classList.add('hidden');
    return;
  }

  todos.forEach(todo => {
    const item = document.createElement('div');
    item.className = 'animate-slideIn flex items-center gap-3 bg-zinc-900 rounded-xl px-4 py-3';
    item.style.borderLeft = `4px solid ${todo.done ? '#3f3f46' : todo.color}`;
    item.style.border = `2px solid ${todo.done ? '#27272a' : todo.color + '44'}`;
    item.style.borderLeft = `4px solid ${todo.done ? '#3f3f46' : todo.color}`;
    item.dataset.id = todo.id;

    const checkbox = document.createElement('div');
    checkbox.className = 'shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center cursor-pointer transition-all duration-200 text-xs font-bold';
    checkbox.style.borderColor = todo.done ? todo.color : '#52525b';
    checkbox.style.background = todo.done ? todo.color : 'transparent';
    checkbox.style.color = '#0f0f0f';
    checkbox.textContent = todo.done ? '✓' : '';
    checkbox.onclick = () => toggleDone(todo.id);

    const textWrap = document.createElement('span');
    textWrap.className = 'flex-1 text-sm text-zinc-300 cursor-text select-none transition-colors duration-200';
    if (todo.done) {
      textWrap.style.textDecoration = 'line-through';
      textWrap.style.color = '#52525b';
    }
    textWrap.textContent = todo.text;
    textWrap.ondblclick = () => startEdit(todo.id, textWrap, todo.color);

    const editBtn = document.createElement('button');
    editBtn.className = 'text-zinc-600 hover:text-white text-sm px-2 py-1 rounded-md transition-colors duration-150';
    editBtn.textContent = '✎';
    editBtn.onclick = () => startEdit(todo.id, textWrap, todo.color);

    const delBtn = document.createElement('button');
    delBtn.className = 'text-zinc-600 hover:text-red-500 text-base px-2 py-1 rounded-md transition-colors duration-150';
    delBtn.textContent = '✕';
    delBtn.onclick = () => removeTodo(todo.id);

    item.appendChild(checkbox);
    item.appendChild(textWrap);
    item.appendChild(editBtn);
    item.appendChild(delBtn);
    list.appendChild(item);
  });

  const done = todos.filter(t => t.done).length;
  doneCount.textContent = done;
  totalCount.textContent = todos.length;
  footer.classList.remove('hidden');
}

function addTodo() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: uid(), text, color: randomColor(), done: false });
  input.value = '';
  render();
  input.focus();
}

function removeTodo(id) {
  const item = document.querySelector(`[data-id="${id}"]`);
  if (item) {
    item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    item.style.opacity = '0';
    item.style.transform = 'translateX(40px)';
    setTimeout(() => {
      todos = todos.filter(t => t.id !== id);
      render();
    }, 250);
  }
}

function toggleDone(id) {
  todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
  render();
}

function startEdit(id, el, color) {
  const current = el.textContent;
  const input = document.createElement('input');
  input.className = 'flex-1 text-sm outline-none';
  input.style.cssText = `background:transparent; border:none; border-bottom:1px solid ${color}; color:#e4e4e7; font-family:'DM Mono',monospace; font-size:14px; width:100%; padding:2px 0;`;
  input.value = current;
  el.replaceWith(input);
  input.focus();

  const save = () => {
    const val = input.value.trim() || current;
    todos = todos.map(t => t.id === id ? { ...t, text: val } : t);
    render();
  };

  input.onblur = save;
  input.onkeydown = (e) => {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') render();
  };
}

document.getElementById('addBtn').onclick = addTodo;
document.getElementById('todoInput').onkeydown = (e) => {
  if (e.key === 'Enter') addTodo();
};

render();
