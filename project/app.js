let playerCount = 0;

function addPlayer() {

    if (playerCount >= 10) {
        alert("الحد الأقصى هو 10 لاعبين");
        return;
    }

    playerCount++;

    document.getElementById("count").textContent = playerCount;

    const container = document.getElementById("playersContainer");

    const div = document.createElement("div");
    div.className = "player";

    div.innerHTML = `
        <h3>اللاعب ${playerCount}</h3>

        <label>اسم اللاعب</label>
        <input type="text"
               name="player${playerCount}"
               required>

        <label>تاريخ الميلاد</label>
        <input type="date"
               name="birth${playerCount}"
               required>

        <label>رقم القميص</label>
        <input type="number"
               min="1"
               max="99"
               required>

        <label>صورة بطاقة اللاعب</label>

        <input type="file"
               accept="image/*"
               onchange="previewImage(event,this)">

        <img class="preview">

        <button type="button"
                class="delete-btn"
                onclick="removePlayer(this)">
            حذف اللاعب
        </button>
    `;

    container.appendChild(div);
}

function removePlayer(btn) {

    btn.parentElement.remove();

    playerCount--;

    document.getElementById("count").textContent = playerCount;
}

function previewImage(event, input) {

    const file = event.target.files[0];

    if (file) {

        const img = input.parentElement.querySelector(".preview");

        img.src = URL.createObjectURL(file);
        img.style.display = "block";
    }
}

// إضافة أول لاعب تلقائياً عند فتح الصفحة
window.onload = function () {
    addPlayer();
};