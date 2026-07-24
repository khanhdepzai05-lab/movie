// ===============================
// DỮ LIỆU PHIM
// ===============================

const movies = [
{
    id:1,
    title:"Avatar",
    year:2009,
    genre:["Adventure","Sci-Fi"],
    director:"James Cameron",
    actors:"Sam Worthington, Zoe Saldana",
    description:"Một cựu lính thủy đánh bộ tham gia nhiệm vụ trên hành tinh Pandora.",
    poster:"images/movie1.jpg"
},

{
    id:2,
    title:"The Batman",
    year:2022,
    genre:["Action","Crime"],
    director:"Matt Reeves",
    actors:"Robert Pattinson, Zoë Kravitz",
    description:"Batman điều tra hàng loạt vụ án bí ẩn tại Gotham.",
    poster:"images/movie2.jpg"
},

{
    id:3,
    title:"The Dark Knight",
    year:2008,
    genre:["Action","Crime"],
    director:"Christopher Nolan",
    actors:"Christian Bale, Heath Ledger",
    description:"Batman đối đầu với Joker trong cuộc chiến bảo vệ Gotham.",
    poster:"images/movie3.jpg"
},

{
    id:4,
    title:"Avengers: Endgame",
    year:2019,
    genre:["Action","Sci-Fi"],
    director:"Anthony Russo, Joe Russo",
    actors:"Robert Downey Jr., Chris Evans",
    description:"Các Avengers tập hợp lần cuối để đánh bại Thanos.",
    poster:"images/movie4.jpg"
},

{
    id:5,
    title:"Fight Club",
    year:1999,
    genre:["Drama"],
    director:"David Fincher",
    actors:"Brad Pitt, Edward Norton",
    description:"Một nhân viên văn phòng lập nên câu lạc bộ chiến đấu bí mật.",
    poster:"images/movie5.jpg"
},

{
    id:6,
    title:"Inception",
    year:2010,
    genre:["Action","Sci-Fi"],
    director:"Christopher Nolan",
    actors:"Leonardo DiCaprio",
    description:"Đánh cắp ý tưởng thông qua những giấc mơ.",
    poster:"images/movie6.jpg"
},

{
    id:7,
    title:"John Wick 4",
    year:2023,
    genre:["Action"],
    director:"Chad Stahelski",
    actors:"Keanu Reeves",
    description:"John Wick tiếp tục cuộc chiến chống lại High Table.",
    poster:"images/movie7.jpg"
},

{
    id:8,
    title:"Joker",
    year:2019,
    genre:["Crime","Drama"],
    director:"Todd Phillips",
    actors:"Joaquin Phoenix",
    description:"Câu chuyện nguồn gốc của Joker.",
    poster:"images/movie8.jpg"
}
];
// ===============================
// LẤY CÁC PHẦN TỬ HTML
// ===============================

const movieContainer = document.getElementById("movieContainer");
const genreContainer = document.getElementById("genreContainer");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.querySelector(".closeBtn");
const themeToggle = document.getElementById("themeToggle");

// ===============================
// HIỂN THỊ DANH SÁCH PHIM
// ===============================

function renderMovies(movieList) {

    movieContainer.innerHTML = "";

    movieList.forEach(movie => {

        movieContainer.innerHTML += `
            <div class="movie-card" onclick="showMovie(${movie.id})">

                <img src="${movie.poster}" alt="${movie.title}">

                <div class="movie-info">

                    <h3>${movie.title}</h3>

                    <p>${movie.year}</p>

                </div>

            </div>
        `;

    });

}

// ===============================
// TẠO DANH SÁCH THỂ LOẠI
// ===============================

function renderGenres() {

    const genres = [];

    movies.forEach(movie => {

        movie.genre.forEach(g => {

            if (!genres.includes(g)) {

                genres.push(g);

            }

        });

    });

    genres.sort();

    genreContainer.innerHTML = "";

    genres.forEach(g => {

        genreContainer.innerHTML += `

            <label>

                <input
                    type="checkbox"
                    value="${g}"
                    class="genre-checkbox"
                >

                ${g}

            </label>

        `;

    });

}
// ===============================
// LỌC PHIM
// ===============================

function filterMovies() {

    // Lấy từ khóa tìm kiếm
    const keyword = searchInput.value.trim().toLowerCase();

    // Lấy các thể loại đang được chọn
    const checkedGenres = Array.from(
        document.querySelectorAll(".genre-checkbox:checked")
    ).map(item => item.value);

    // Lọc dữ liệu
    const result = movies.filter(movie => {

        // Kiểm tra tên phim
        const matchName = movie.title
            .toLowerCase()
            .includes(keyword);

        // Nếu chưa chọn thể loại nào thì lấy tất cả
        const matchGenre =
            checkedGenres.length === 0 ||
            checkedGenres.some(g => movie.genre.includes(g));

        return matchName && matchGenre;

    });

    renderMovies(result);

}

// ===============================
// DEBOUNCE
// ===============================

let debounceTimer;

searchInput.addEventListener("input", function () {

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {

        filterMovies();

    }, 300);

});

// ===============================
// CHECKBOX FILTER
// ===============================

genreContainer.addEventListener("change", function (e) {

    if (e.target.classList.contains("genre-checkbox")) {

        filterMovies();

    }

});
// ===============================
// HIỂN THỊ CHI TIẾT PHIM
// ===============================

function showMovie(id) {

    const movie = movies.find(item => item.id === id);

    modalBody.innerHTML = `

        <div class="modal-body">

            <img src="${movie.poster}" alt="${movie.title}">

            <div class="modal-text">

                <h2>${movie.title}</h2>

                <p><strong>Năm:</strong> ${movie.year}</p>

                <p><strong>Thể loại:</strong> ${movie.genre.join(", ")}</p>

                <p><strong>Đạo diễn:</strong> ${movie.director}</p>

                <p><strong>Diễn viên:</strong> ${movie.actors}</p>

                <p><strong>Mô tả:</strong></p>

                <p>${movie.description}</p>

            </div>

        </div>

    `;

    modal.style.display = "flex";

}

// ===============================
// ĐÓNG MODAL
// ===============================

closeBtn.addEventListener("click", function () {

    modal.style.display = "none";

});

window.addEventListener("click", function (e) {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

// ===============================
// DARK MODE
// ===============================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.checked = true;

}

themeToggle.addEventListener("change", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

});

// ===============================
// KHỞI TẠO TRANG
// ===============================

renderGenres();

renderMovies(movies);