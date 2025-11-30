// ==========================================
// 🧠 Practice 1: Fetch & Loop Basic
// ==========================================
// โจทย์: ดึงข้อมูลจาก https://jsonplaceholder.typicode.com/posts
// เงื่อนไข: ตัดมาแค่ 10 ตัวแรก (ใช้ .slice(0, 10)) แล้วแสดงเฉพาะ "title" ใน <li>
// Hint:
// 1. สร้าง async function
// 2. fetch -> await .json()
// 3. ใช้ .slice(0, 10) ตัด array  (Array concept)
// 4. วนลูปสร้าง <li> และ append ใส่ ul (#list-1) 

const btn1 = document.getElementById('btn-1');
const list1 = document.getElementById('list-1');

btn1.addEventListener('click', async () => {
    const url = 'https://jsonplaceholder.typicode.com/posts'

    try {
        const response = await fetch(url); 
        
        if (!response.ok) {
            throw new Error(response.status)
        }

        
        const posts = await response.json();

        const top10 = posts.slice(0,10);

        list1.innerHTML = ''

        top10.forEach(post => {
            const li = document.createElement('li');

            li.textContent = post.title;

            list1.appendChild(li);
        });


    } catch (error) {
        console.error('Error:', error);
        alert('Hava problem to fetch data');
    }
});


// ==========================================
// 🧠 Practice 2: Image & Attributes
// ==========================================
// โจทย์: ดึงข้อมูลจาก https://jsonplaceholder.typicode.com/photos
// เงื่อนไข: เอาแค่ 5 รูปแรก สร้าง <div> ที่มี class="photo-card"
// ภายในมี <img> (src=thumbnailUrl) และ <p> (title)
// Hint:
// 1. fetch -> json -> slice
// 2. สร้าง element img และกำหนด attribute src 
// 3. appendElements ให้ถูกลำดับ (img กับ p ใส่ใน div ก่อน แล้วเอา div ไปใส่ใน container) 

const btn2 = document.getElementById('btn-2');
const div2 = document.getElementById('div-2');

btn2.addEventListener('click', async () => {
    const url = 'https://jsonplaceholder.typicode.com/photos'

    try{
        const response = await fetch(url);
        
        if(!response.ok){
            throw new Error(response.status)
        }

        const photos = await response.json();
        const top5 = photos.slice(0,5);

        div2.innerHTML = ''

        top5.forEach(photo => {
            const div = document.createElement('div');
            div.classList.add('photo-card')

            const img = document.createElement('img');
            img.src = photo.thumbnailUrl

            const p = document.createElement('p');
            p.textContent = photo.title

            div.appendChild(img);
            div.appendChild(p);

            div2.appendChild(div);
        })
    
    } catch (error) {
        console.error(error)
    }

});


// ==========================================
// 🧠 Practice 3: Logic & Filtering
// ==========================================
// โจทย์: ดึงข้อมูลจาก https://jsonplaceholder.typicode.com/todos
// เงื่อนไข: เอาแค่ 20 ตัวแรก และแสดง *เฉพาะ* รายการที่ completed: true เท่านั้น
// Hint:
// 1. fetch -> json -> slice
// 2. ใช้ .filter() หรือ if (item.completed === true) ในลูป 
// 3. สร้าง <li> ถ้าทำเสร็จแล้วให้ใส่ class="todo-done" (ผมเตรียม css ไว้ให้แล้ว) 

const btn3 = document.getElementById('btn-3');
const list3 = document.getElementById('list-3');

btn3.addEventListener('click', async () => {
    const url = 'https://jsonplaceholder.typicode.com/todos'

    try {
        const response = await fetch(url);

        if(!response.ok){
            throw new Error(response.status)
        }

        list3.innerHTML = ''

        const todos = await response.json();
        const top20 = todos.slice(0,20);

        const donetodo = top20.filter(item => item.completed === true)

        donetodo.forEach(done => {
            const li = document.createElement('li');
            li.className = 'todo-done'
            li.textContent = done.title
            list3.appendChild(li); 
        })
    } catch (error) {
        console.error(error)
    }
});


// ==========================================
// 🧠 Practice 4: Nested Data (Table)
// ==========================================
// โจทย์: ดึงข้อมูลจาก https://jsonplaceholder.typicode.com/users
// เงื่อนไข: แสดงข้อมูล Name, Email, และ Company Name ลงในตาราง
// ความยาก: ชื่อบริษัทซ้อนอยู่ที่ user.company.name
// Hint:
// 1. วนลูป users
// 2. สร้าง <tr> และ <td> จำนวน 3 อัน
// 3. ระวังการเข้าถึง object ซ้อน object (Nested Object) 
// 4. append <td> เข้า <tr> และ append <tr> เข้า tbody

const btn4 = document.getElementById('btn-4');
const tbody4 = document.getElementById('tbody-4');

btn4.addEventListener('click', async () => {
   const url = 'https://jsonplaceholder.typicode.com/users'

   try {
    const response = await fetch(url);

    if(!response.ok) {
        throw new Error(response.status)
    }

    const users = await response.json();
    const dataUsers = users.slice(0,3);

    tbody4.innerHTML = ''

    dataUsers.forEach(user => {
        const tr = document.createElement('tr');
        const columns = [
            user.name,
            user.email,
            user.company.name
        ];

        columns.forEach(text => {
            const td = document.createElement('td');
            td.textContent = text
            tr.appendChild(td)
        })

        tbody4.appendChild(tr)
    

    }) 

   } catch (error) {
     console.error(error)
   }
});


// ==========================================
// 🧠 Practice 5: Search & Error Handling
// ==========================================
// โจทย์: รับ ID จาก input แล้วไป fetch User คนนั้นมาแสดง
// API: https://jsonplaceholder.typicode.com/users/{id}
// เงื่อนไข:
// 1. ถ้าเจอ (status 200): แสดงชื่อและเบอร์โทร
// 2. ถ้าไม่เจอ (เช่นใส่เลข 99): ให้แสดงข้อความสีแดง "User not found!"
// 3. ต้องใช้ try...catch และเช็ค response.ok
// Hint:
// 1. รับค่าจาก input.value 
// 2. สร้าง URL แบบ Dynamic: `.../users/${id}`
// 3. เช็ค if (!response.ok) throw new Error(...) 
// 4. ใน catch ให้แสดง error msg ลงในหน้าเว็บ

const btn5 = document.getElementById('btn-5');
const input5 = document.getElementById('input-5');
const result5 = document.getElementById('result-5');

btn5.addEventListener('click', async () => {
    const id = input5.value;
    console.log(id);

    if(!id) {
        alert('please input id number')
        return;
    }

    const url = `https://jsonplaceholder.typicode.com/users/${id}`

    try {
        const response = await fetch(url);

        if(!response.ok) {
            throw new Error(response.status)
        }

        const user = await response.json();
        result5.innerHTML = '';
        result5.style.color = 'black';

        const userName = document.createElement('p');
        userName.innerHTML = `Name ${user.name}`

        const pContact = document.createElement('p');
        pContact.innerHTML = `Email ${user.email}`
        
        result5.appendChild(userName);
        result5.appendChild(pContact);

    } catch (error) {
        console.error(error);

        result5.innerHTML = ''
        const pError = document.createElement('p')
        pError.textContent = 'User not found'
        result5.style.color = 'red'
        result5.appendChild(pError)



    }
});