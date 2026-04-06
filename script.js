// ====== ONLOAD ======
window.onload = () => {
    displayNews();

    // login saqlab qolish
    if(localStorage.getItem("admin") === "true"){
        showAdmin();
    }
};

// ====== DARK MODE ======
function toggleDarkMode(){
    document.body.classList.toggle("dark-theme");
}

// ====== ADMIN LOGIN ======
function adminLogin(){
    const username = prompt("Username:");
    const password = prompt("Password:");

    if(username === "admin" && password === "1234"){
        localStorage.setItem("admin", "true");
        showAdmin();
        alert("Welcome Admin 😎");
    } else {
        alert("Wrong login!");
    }
}

// ====== SHOW ADMIN PANEL ======
function showAdmin(){
    document.getElementById("admin-panel").style.display = "block";
    document.getElementById("login-btn").style.display = "none";
    document.getElementById("logout-btn").style.display = "inline-block";
}

// ====== LOGOUT ======
function logout(){
    localStorage.removeItem("admin");
    document.getElementById("admin-panel").style.display = "none";
    document.getElementById("login-btn").style.display = "inline-block";
    document.getElementById("logout-btn").style.display = "none";
}

// ====== ADD NEWS ======
function addNews(){
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const image = document.getElementById("image").value;

    if(!title || !content){
        alert("Fill all fields!");
        return;
    }

    const news = {
        id: Date.now(),
        title,
        content,
        image,
        date: new Date().toLocaleString()
    };

    let newsList = JSON.parse(localStorage.getItem("news")) || [];
    newsList.push(news); // yangi news oxiriga qo‘shiladi

    localStorage.setItem("news", JSON.stringify(newsList));
    displayNews();
}

// ====== DISPLAY NEWS & SLIDER ======
let slideInterval;

function displayNews(){
    const newsList = JSON.parse(localStorage.getItem("news")) || [];
    const container = document.getElementById("news-list");
    const slider = document.getElementById("slider");

    if(container) container.innerHTML = "";
    if(slider) slider.innerHTML = "";

    // ===== SLIDER (faqat oxirgi news) =====
    const lastNews = newsList[newsList.length-1]; 
    if(lastNews && slider){
        slider.innerHTML = `
            <div class="slide active">
                <h2>🔥 Breaking: ${lastNews.title}</h2>
                ${lastNews.image ? `<img src="${lastNews.image}">` : ""}
                <p>${lastNews.content}</p>
            </div>
        `;
    }

    if(slideInterval) clearInterval(slideInterval);
    autoSlide();

    // ===== NEWS GRID (barcha news) =====
    newsList.forEach(n=>{
        container.innerHTML += `
            <div class="news">
                <h3>${n.title}</h3>
                ${n.image ? `<img src="${n.image}">` : ""}
                <p>${n.content}</p>
                <small>${n.date}</small>
                ${localStorage.getItem("admin") === "true" ? `<button onclick="deleteNews(${n.id})">Delete</button>` : ""}
            </div>
        `;
    });
}

// ===== SLIDER AUTO =====
function autoSlide(){
    const slides = document.querySelectorAll(".slide");
    if(slides.length <= 1) return; // faqat 1 news bo‘lsa aylantirmaymiz

    let currentSlide = 0;
    slides.forEach((s,i)=> s.style.display = i === 0 ? "block" : "none");

    slideInterval = setInterval(()=>{
        slides[currentSlide].style.display = "none";
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].style.display = "block";
    }, 3000);
}

// ===== DELETE NEWS =====
function deleteNews(id){
    let newsList = JSON.parse(localStorage.getItem("news")) || [];
    newsList = newsList.filter(n=>n.id!==id);
    localStorage.setItem("news", JSON.stringify(newsList));
    displayNews();
}
