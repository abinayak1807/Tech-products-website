const registerBtn = document.getElementById("registerBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const loginBtn = document.getElementById("loginBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

let isLoggedIn = false;

/* OPEN POPUP OR DROPDOWN */
registerBtn.onclick = (e) => {
    e.stopPropagation();

    if (!isLoggedIn) {
        popup.classList.add("show");
    } else {
        dropdownMenu.style.display =
            dropdownMenu.style.display === "block" ? "none" : "block";
    }
};

/* CLOSE POPUP */
closePopup.onclick = () => popup.classList.remove("show");

/* LOGIN */
loginBtn.onclick = () => {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "" || pass === "") {
        alert("Please enter login details");
        return;
    }

    alert("Login Successful!");
    popup.classList.remove("show");
    isLoggedIn = true;

    registerBtn.innerHTML =
        `<img src="images/istockphoto-1300845620-612x612.jpg" class="account-icon">`;
    registerBtn.style.background = "none";
    registerBtn.style.padding = "0";
};

/* CLOSE DROPDOWN WHEN CLICK OUTSIDE */
document.addEventListener("click", (e) => {
    if (!e.target.closest("#registerBtn")) dropdownMenu.style.display = "none";
});


// ALERT WHEN CLICKING NOTIFICATION ICON (🔔)
const notificationBell = document.querySelector(".nav-right .icon:nth-child(2)");

notificationBell.onclick = () => {
    alert("No new notifications");
};

// REDIRECT TO CART PAGE WHEN CLICKING CART ICON
const cartIcon = document.querySelector(".nav-right .icon:nth-child(1)");

cartIcon.onclick = () => {
    window.location.href = "cart.html";
};
