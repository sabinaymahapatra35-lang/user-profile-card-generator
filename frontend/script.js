const form = document.getElementById("profileForm");
const profileCard = document.getElementById("profileCard");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const bio = document.getElementById("bio").value;
  const image = document.getElementById("image").value;

  const response = await fetch("http://localhost:3000/profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      bio,
      image,
    }),
  });

  const data = await response.json();

  profileCard.innerHTML = `
    <div class="card">
      <img src="${data.image}" alt="Profile Image">
      <h2>${data.name}</h2>
      <p>${data.bio}</p>
    </div>
  `;
});
