window.onload = () => {
  const loggedIn = localStorage.getItem("isLoggedIn");

  if (loggedIn !== "true") {
    window.location.href = "login.html";
  }
};

function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}
