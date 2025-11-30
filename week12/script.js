const todoList = document.getElementById('todo-list');
const addBtn = document.getElementById('add-btn');
const todoInput = document.getElementById('todo-input');

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// ==========================================
// 🧠 Exercise 1: Init & Display (GET)
// ==========================================
// โจทย์: เขียนฟังก์ชัน `fetchTodos` เพื่อดึงข้อมูลมาแสดง 5 รายการแรก
// Hint:
// 1. fetch(API_URL) -> .json() -> .slice(0, 5)
// 2. เรียกใช้ฟังก์ชัน `addTodoToDOM(item)` (ที่จะสร้างในข้อถัดไป) เพื่อลดการเขียนโค้ดซ้ำ
// 3. เรียกฟังก์ชันนี้ทันทีที่เปิดเว็บ

async function fetchTodos() {
    try {
        const res = await fetch(API_URL);

        if(!res.ok) {
            throw new Error(res.status);
        }

        const allList = await res.json();
        const toDoList = allList.slice(0,5);

        toDoList.forEach(todo => {
            addTodoToDOM(todo)
        })
    } catch (error) {
        console.error('Error fetching todolist:', error);
    }

}

function addTodoToDOM(todo) {
    const li = document.createElement('li');
    li.dataset.id = todo.id; 
    
    // Check completed status
    const statusClass = todo.completed ? 'completed' : '';

    li.innerHTML = `
        <span class="todo-text ${statusClass}">${todo.title}</span>
        <button class="del-btn">Delete</button>
    `;
    
    todoList.appendChild(li);
}


fetchTodos();


// ==========================================
// 🧠 Exercise 2: Create New Todo (POST)
// ==========================================
// โจทย์: เมื่อกดปุ่ม Add ให้ส่งข้อมูลไปบันทึกที่ Server และแสดงผลหน้าเว็บ
// Hint:
// 1. รับค่าจาก input (ถ้าว่างให้ alert)
// 2. สร้าง object ใหม่: { title: value, completed: false }
// 3. ส่ง fetch ด้วย method: 'POST' 
//    - อย่าลืม headers: { 'Content-Type': 'application/json' }
//    - อย่าลืม body: JSON.stringify(newTodo)
// 4. รอ Server ตอบกลับ (await response.json()) จะได้ item ที่มี id กลับมา
// 5. ส่ง item ที่ได้จาก server ไปให้ addTodoToDOM() เพื่อแสดงผล

addBtn.addEventListener('click', async () => {
    const text = todoInput.value;

    if (!text) {
        alert('write to do list in new task box')
        return;
    }

    const newTodo = {
        title:text,
        completed:false
    }

    try {
        const res = await fetch(API_URL, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(newTodo) 
        });

        if(!res.ok) {
            throw new Error(res.status)
        }

        const savedItem = await res.json();
        addTodoToDOM(savedItem);

        todoInput.value = '';
    } catch (error) {
        console.error('Add Task Error:', error);
    }
});


// ==========================================
// 🧠 Exercise 3: Delete Todo (DELETE & Delegation)
// ==========================================
// โจทย์: กดปุ่ม Delete แล้วลบรายการนั้นทิ้ง
// ความยาก: ปุ่ม Delete ถูกสร้างขึ้นทีหลัง (Dynamic Elements) เราจึงควรใช้ "Event Delegation"
// Hint:
// 1. ติด Event Listener ที่ 'todoList' (Parent) แทนที่จะติดที่ปุ่ม [cite: 1146-1150]
// 2. เช็ค e.target.classList.contains('del-btn') ว่ากดโดนปุ่มไหม
// 3. ถ้าใช่ ให้หา <li> ที่เป็นพ่อของปุ่ม (closest('li')) เพื่อดึง dataset.id
// 4. สั่ง fetch(`${API_URL}/${id}`, { method: 'DELETE' })
// 5. ถ้า Server ตอบ ok ให้ลบ <li> ออกจากหน้าจอ (li.remove())

todoList.addEventListener('click', async (e) => {
    if (!e.target.classList.contains('del-btn')) { 
        return; 
    }

    const li = e.target.closest('li');
    const id = li.dataset.id;

    const confirmDelete = confirm(`Do you to delete this item (ID: ${id})`);
    if (!confirmDelete) return;

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE' 
        });

        if (!res.ok) {
            throw new Error(`fail to delete item (Status: ${res.status})`);
        }

        li.remove();
        console.log(`Deleted ID: ${id}`);

    } catch (error) {
        console.error('Delete Error:', error);
        alert('fail to delete item plase try again');
    }
});