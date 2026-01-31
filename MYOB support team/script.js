async function loadTeam() {
  const res = await fetch("data/team.json");
  const data = await res.json();

  const team = data.members;
  const grid = document.getElementById("teamGrid");

  grid.innerHTML = "";

  team.forEach(m => {
    grid.innerHTML += `
      <div class="card team-card">
        <img class="avatar" src="${m.photo}" alt="${m.name}">
        <div>
          <h3>${m.name}</h3>
          <p class="role">${m.role}</p>
          <p class="small muted">${m.bio}</p>
        </div>
      </div>
    `;
  });
}

loadTeam();
