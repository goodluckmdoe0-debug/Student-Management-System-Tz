function getUserSetting(key, fallback) {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return fallback;

    const userSettings = JSON.parse(localStorage.getItem("userSettings") || "{}");
    if (userSettings[currentUser] && Object.prototype.hasOwnProperty.call(userSettings[currentUser], key)) {
        return userSettings[currentUser][key];
    }

    return fallback;
}

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    document.documentElement.classList.toggle("dark", isDark);
}

const isDarkTheme = getUserSetting("theme", "light") === "dark";
applyTheme(isDarkTheme ? "dark" : "light");

const currentUser = localStorage.getItem("currentUser");
const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

if (!currentUser || !isLoggedIn) {
    window.location.replace("Login.html");
}

const usernameElement = document.getElementById("username");
if (usernameElement) {
    usernameElement.textContent = currentUser || "MDOE";
}

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");
const userNameElement = document.getElementById("userName");

if (userNameElement) {
    userNameElement.textContent = currentUser || "MDOE";
}

if (profileBtn && profileMenu) {
    profileBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        profileMenu.style.display = profileMenu.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", function (event) {
        const clickedInsideMenu = profileMenu.contains(event.target);
        const clickedProfileButton = profileBtn.contains(event.target);

        if (profileMenu.style.display === "block" && !clickedInsideMenu && !clickedProfileButton) {
            profileMenu.style.display = "none";
        }
    });
}

function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("rememberMe");
    localStorage.removeItem("rememberedUser");
    window.location.replace("Login.html");
}