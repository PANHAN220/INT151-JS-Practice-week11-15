let allPosts = []; 

const container = document.getElementById('feed-container');
const statusMsg = document.getElementById('status-msg');
const searchInput = document.getElementById('search-input');
const sortNewBtn = document.getElementById('sort-newest');
const sortOldBtn = document.getElementById('sort-oldest');

// ==========================================
// 🧠 Exercise 1: Fetch & Transform (Map & Date)
// ==========================================
// โจทย์: ดึงข้อมูลจาก API และ "แอบเพิ่ม" วันที่เข้าไปเอง
// API: https://jsonplaceholder.typicode.com/posts
// Hint:
// 1. fetch -> json
// 2. ข้อมูลที่ได้มามีแค่ title, body ไม่มีวันที่
// 3. ให้ใช้ .map() เพื่อวนลูปสร้าง Object ใหม่
//    - copy ข้อมูลเดิม (...post)
//    - เพิ่ม field `timestamp`: สุ่มวันที่ย้อนหลัง (ดูโค้ดสุ่มข้างล่าง)
// 4. เก็บผลลัพธ์ใส่ตัวแปร Global `allPosts`
// 5. เรียก renderFeed(allPosts)

async function initData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts'); 
        if (!response.ok) throw new Error('Fetch failed');
        
        const data = await response.json();
        
        allPosts = data.map(post => {
            return {
                id: post.id,
                title: post.title,
                body: post.body,
                userId: post.userId,
                timestamp: new Date(Date.now() - Math.random() * 1000000000 * 2) 
            };
        });

        renderFeed(allPosts);
        
    } catch (error) {
        statusMsg.textContent = 'Error loading data';
        console.error(error);
    }
}


// ==========================================
// 🧠 Exercise 2: Date Formatting (Intl)
// ==========================================
// โจทย์: แสดงรายการ โดยแปลงวันที่ให้เป็นภาษาไทย
// Format: "วันจันทร์ที่ 1 มกราคม 2568 เวลา 10:30 น." (ประมาณนี้)
// Hint:
// 1. รับ parameter `posts` (Array)
// 2. ล้าง container.innerHTML = ''
// 3. วนลูป posts สร้าง div.post-item
// 4. การแปลงวันที่: ใช้ `new Intl.DateTimeFormat('th-TH', { ... }).format(date)` 
//    - dateStyle: 'long', timeStyle: 'short'
// 5. เอา HTML ยัดใส่ container

function renderFeed(posts) {
    statusMsg.style.display = 'none'; 
    container.innerHTML = '';         

    if (posts.length === 0) {
        container.innerHTML = '<p class="status">Not found data</p>';
        return;
    }

    const dateFormatter = new Intl.DateTimeFormat('th-TH', {
        dateStyle: 'long',
        timeStyle: 'short',
    });

   
    posts.forEach(post => {
        const div = document.createElement('div');
        div.className = 'post-item';

        const dateStr = dateFormatter.format(post.timestamp); 

        div.innerHTML = `
            <span class="post-date">${dateStr}</span>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-body">${post.body}</p>
        `;

        container.appendChild(div);
    });
}


// ==========================================
// 🧠 Exercise 3: Real-time Search (Filter)
// ==========================================
// โจทย์: พิมพ์ช่อง search แล้วกรองรายการทันที (Event 'input')
// Hint:
// 1. จับ event 'input' ที่ searchInput
// 2. ดึงค่า keyword = e.target.value.toLowerCase()
// 3. ใช้ .filter() กับตัวแปร `allPosts`
//    - เช็คว่า post.title.toLowerCase() มีคำว่า keyword ไหม (ใช้ .includes())
// 4. ส่งผลลัพธ์ที่กรองได้ไปให้ renderFeed(...) แสดงใหม่

searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();

    const filteredPosts = allPosts.filter(post => {
        return post.title.toLowerCase().includes(keyword);
    });

    renderFeed(filteredPosts);
});


// ==========================================
// 🧠 Exercise 4: Sorting (Sort)
// ==========================================
// โจทย์: เรียงลำดับตามวันที่ (Newest / Oldest)
// Hint:
// 1. จับ event click ปุ่ม
// 2. สร้าง copy ของ allPosts (ใช้ [...allPosts]) เพราะ .sort() มันเปลี่ยนของเดิม
// 3. ใช้ .sort((a, b) => a.timestamp - b.timestamp) (สำหรับเก่าไปใหม่)
// 4. ส่งผลลัพธ์ที่เรียงแล้วไปให้ renderFeed(...)

// ปุ่มเรียง: เก่า -> ใหม่ (Oldest)
sortNewBtn.addEventListener('click', () => {
    const sorted = [...allPosts].sort((a, b) => {
        return a.timestamp - b.timestamp; // น้อยไปมาก
    });

    updateActiveButton(sortNewBtn);
    renderFeed(sorted);
});

// ปุ่มเรียง: ใหม่ -> เก่า (Newest)
sortOldBtn.addEventListener('click', () => {
    const sorted = [...allPosts].sort((a, b) => {
        return b.timestamp - a.timestamp; // มากไปน้อย
    });
    
    updateActiveButton(sortOldBtn);
    renderFeed(sorted);
});

function updateActiveButton(activeBtn) {
    sortNewBtn.classList.remove('active');
    sortOldBtn.classList.remove('active');
    activeBtn.classList.add('active');
}

initData();