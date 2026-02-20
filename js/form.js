// Obtengo los datos del input y hago una request para guardarlos en la base de datos
const data = document.getElementById("user-data");
data.addEventListener("submit", async (e) => {
  e.preventDefault();

  const tema = document.getElementById("subject").value;
  const link = document.getElementById("url").value;

  await fetch("/records/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tema, link }),
  });
  
  location.reload();
});

// Obtengo los datos del input y hago una request para actualizar en la base de datos
const updateData = document.querySelectorAll(".btn-edit");
updateData.forEach((button) => {
  button.addEventListener("click", async () => {
    const record_id = button.getAttribute("data-id");
    const tema = document.getElementById("subject").value;
    const link = document.getElementById("url").value;
    if (!tema || !link) {
      return; // no hace nada si están vacíos
    }
    await fetch("/records/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ record_id, tema, link }),
    });
    location.reload();
  });
});

// Obtengo los datos de la id del registro del boton y hago una request para agregar en la base de datos
const voteButtons = document.querySelectorAll(".btn-vote");
voteButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const record_id = button.getAttribute("data-id"); // get id

    // send POST request to /records/vote (or your endpoint)
    await fetch("/records/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ record_id }),
    });

    // reload table to update vote counts
    location.reload();
  });
});
// Obtengo los datos de la id del registro del boton hago una request para eliminar en la base de datos
const unVoteButtons = document.querySelectorAll(".btn-delete");
unVoteButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const record_id = button.getAttribute("data-id");

    await fetch("/records/unVote", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ record_id }),
    });
    location.reload();
  });
});
