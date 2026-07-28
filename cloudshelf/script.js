const booksContainer = document.getElementById("books");
const search = document.getElementById("search");
const buttons = document.querySelectorAll(".categories button");
const themeToggle = document.getElementById("themeToggle");

let books = [];
let currentCategory = "All";

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
}

themeToggle.onclick = () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeToggle.textContent = "☀";
        localStorage.setItem("theme","dark");
    }else{
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme","light");
    }
};

fetch("books.json")
.then(res=>res.json())
.then(data=>{
    books=data;
    displayBooks(data);
});

function displayBooks(data){

    booksContainer.innerHTML="";

    if(data.length===0){
        booksContainer.innerHTML="<h2>No books found.</h2>";
        return;
    }

    data.forEach(book=>{

        booksContainer.innerHTML+=`

        <div class="card">

            <button class="favorite">♡</button>

            <img src="${book.cover}" alt="${book.title}">

            <div class="info">

                <h3>${book.title}</h3>

                <p>${book.author}</p>

               <div class="rating">
                    ${"⭐".repeat(book.rating)}
                </div>

                <div class="buttons">

                    <a href="${book.pdf}" target="_blank">
                        📖 Read
                    </a>

                    <a href="${book.pdf}" download>
                        ⬇ Download
                    </a>

                </div>

            </div>

        </div>

        `;

    });

    document.querySelectorAll(".favorite").forEach(btn=>{

        btn.onclick=()=>{

            if(btn.textContent==="♡"){
                btn.textContent="❤️";
            }else{
                btn.textContent="♡";
            }

        };

    });

}

search.addEventListener("input",filterBooks);

buttons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        buttons.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        currentCategory=btn.textContent;

        filterBooks();

    });

});

function filterBooks(){

    const keyword=search.value.toLowerCase();

    const filtered=books.filter(book=>{

        const title=book.title.toLowerCase().includes(keyword);

        const author=book.author.toLowerCase().includes(keyword);

        const category=currentCategory==="All" || book.category===currentCategory;

        return (title || author) && category;

    });

    displayBooks(filtered);

}