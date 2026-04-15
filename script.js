const apiURL = "https://jsonplaceholder.typicode.com/users";

let usersData = [];
let currentIndex = 0;
const limit = 5;

async function fetchUsers() {
  try {
    const res = await fetch(apiURL);
    usersData = await res.json();

    renderRows(); // first 5 rows

  } catch (error) {
    console.log("Error fetching data:", error);
  }
}

function renderRows() {
  const tableBody = document.getElementById("tableBody");

  const nextUsers = usersData.slice(currentIndex, currentIndex + limit);

  nextUsers.forEach(user => {
    const row = document.createElement("tr");
    row.className = "hover:bg-gray-50";

    row.innerHTML = `
      <td class="border p-2">${user.id}</td>
      <td class="border p-2">${user.name}</td>
      <td class="border p-2">${user.username}</td>
      <td class="border p-2">${user.email}</td>
      <td class="border p-2">${user.phone}</td>
      <td class="border p-2">${user.website}</td>

      <td class="border p-2">${user.address.street}</td>
      <td class="border p-2">${user.address.suite}</td>
      <td class="border p-2">${user.address.city}</td>
      <td class="border p-2">${user.address.zipcode}</td>

      <td class="border p-2">${user.address.geo.lat}</td>
      <td class="border p-2">${user.address.geo.lng}</td>

      <td class="border p-2">${user.company.name}</td>
      <td class="border p-2">${user.company.catchPhrase}</td>
      <td class="border p-2">${user.company.bs}</td>
    `;

    tableBody.appendChild(row);
  });

  currentIndex += limit;

  // hide button when done
  if (currentIndex >= usersData.length) {
    document.getElementById("loadMoreBtn").style.display = "none";
  }
}

document.getElementById("loadMoreBtn").addEventListener("click", renderRows);

fetchUsers();