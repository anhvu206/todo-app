const STORAGE_KEY = "todo-app-data";

// Danh sách mặc định
const DEFAULT_TODOS = [
  { id: 1, text: "Học JavaScript", completed: false },
  { id: 2, text: "Làm bài tập", completed: false },
  { id: 3, text: "Đi ăn trưa", completed: false },
  { id: 4, text: "Đọc sách", completed: false },
  { id: 5, text: "Tập thể dục", completed: false },
  { id: 6, text: "Dọn phòng", completed: false },
  { id: 7, text: "Đi ngủ", completed: false },
];

let todos = [
  { id: 1, text: "Học JavaScript", completed: false },
  { id: 2, text: "Làm bài tập", completed: false },
  { id: 3, text: "Đi ăn trưa", completed: false },
  { id: 4, text: "Đọc sách", completed: false },
  { id: 5, text: "Tập thể dục", completed: false },
  { id: 6, text: "Dọn phòng", completed: false },
  { id: 7, text: "Đi ngủ", completed: false },
];

const getElements = () => ({
  form: document.getElementById("todoForm"),
  input: document.getElementById("todoInput"),
  list: document.getElementById("todos"),
  stats: document.querySelector("footer span"),
  clearBtn: document.querySelector("footer button"),
  resetBtn: document.getElementById("resetBtn"),
});

function createTodoItem(todo) {
  const checked = todo.completed ? "checked" : "";
  const lineThrough = todo.completed
    ? "line-through text-slate-400"
    : "text-slate-800";
  return `<li class="group flex items-center gap-3 p-4 hover:bg-purple-50 transition-colors" data-id="${todo.id}">
      <input type="checkbox" ${checked} class="w-5 h-5 rounded border-purple-300 bg-purple-50 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer">
      <span class="flex-1 ${lineThrough}">${todo.text}</span>
      <button type="button" class="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:text-red-600 hover:bg-red-100 rounded-lg transition-all delete-btn">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
      </button>
    </li>`;
}
// hiển thị danh sách
function renderTodos() {
  const { list } = getElements();
  list.innerHTML = todos.map(createTodoItem).join("");
}
// cập nhập số công việc còn lại
function updateStats() {
  const { stats } = getElements();
  const remaining = todos.filter((t) => !t.completed).length;
  stats.textContent = `${remaining} công việc còn lại`;
}
// chức năng chính
// thêm todo
function addTodo(text) {
  if (!text.trim()) return;
  const todo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  };
  todos.push(todo);

  renderTodos();
  updateStats();
  saveToStorage();
}
// tick hoàn thành
function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    renderTodos();
    updateStats();
    saveToStorage();
  }
}
// xoá todo
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  renderTodos();
  updateStats();
  saveToStorage();
}
// xoá tất cả đã hoàn thành
function clearCompleted() {
  todos = todos.filter((t) => !t.completed);

  renderTodos();
  updateStats();
  saveToStorage();
}
// Reset - quay lại danh sách mặc định
function resetTodos() {
  if (confirm("Bạn chắc chắn muốn reset tất cả công việc về danh sách gốc?")) {
    todos = JSON.parse(JSON.stringify(DEFAULT_TODOS));
    renderTodos();
    updateStats();
    saveToStorage();
  }
}
// viết sử lý sự kiện submit form
function handleSubmit(e) {
  e.preventDefault();
  const { input } = getElements();
  addTodo(input.value);
  input.value = "";
}
// click trong danh sách
function handleListClick(e) {
  const li = e.target.closest("li");
  if (!li) return;

  const id = parseInt(li.dataset.id);

  if (e.target.type === "checkbox") {
    toggleTodo(id);
  } else if (e.target.closest(".delete-btn")) {
    deleteTodo(id);
  }
}
// click nut clear
function handleClearCompleted() {
  clearCompleted();
}
// click nut reset
function handleReset() {
  resetTodos();
}
// gắn các sự kiện
function bindEvents() {
  const { form, list, clearBtn, resetBtn } = getElements();

  form.addEventListener("submit", handleSubmit);
  list.addEventListener("click", handleListClick);
  clearBtn.addEventListener("click", handleClearCompleted);
  resetBtn.addEventListener("click", handleReset);
}
//lưu và đọc localStorage
// lưu
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
// đọc
function loadFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (data) {
    try {
      todos = JSON.parse(data);
      // Nếu danh sách rỗng sau load, dùng danh sách mặc định
      if (todos.length === 0) {
        todos = JSON.parse(JSON.stringify(DEFAULT_TODOS));
      }
    } catch (e) {
      console.error("Lỗi parse dữ liệu:", e);
      todos = JSON.parse(JSON.stringify(DEFAULT_TODOS));
    }
  } else {
    // Nếu không có dữ liệu trong localStorage, dùng danh sách mặc định
    todos = JSON.parse(JSON.stringify(DEFAULT_TODOS));
  }
}
// khởi động ứng dụng
function initTodoApp() {
  loadFromStorage(); // lấy dữ liệu cũ
  renderTodos(); // hiển thị danh sạch
  updateStats(); // cập nhập số việc còn lại
  bindEvents(); //gắn sự kiện click
}
//khi mở trang web dòng này chạy
document.addEventListener("DOMContentLoaded", initTodoApp);
