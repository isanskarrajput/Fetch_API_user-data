const apiURL = "https://jsonplaceholder.typicode.com/users";
const userContainer = document.getElementById("user-container");
const errorMessage = document.getElementById("error-message");
const reloadBtn = document.getElementById("reload-btn");

async function fetchUsers() {
  userContainer.innerHTML = "";
  errorMessage.style.display = "none";

  try {
    const response = await fetch(apiURL);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const users = await response.json();
    displayUsers(users);
  } catch (error) {
    console.error("Error fetching data:", error);
    errorMessage.textContent = "Failed to fetch data. Please check your network and try again.";
    errorMessage.style.display = "block";
  }
}

function displayUsers(users) {
  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;

    userContainer.appendChild(card);
  });
}

reloadBtn.addEventListener("click", fetchUsers);
fetchUsers();
