const input = document.getElementById("searchInput");
const btn = document.getElementById("searchBtn");

// click search
btn.addEventListener("click", searchUser);

// press enter
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchUser();
  }
});

async function searchUser() {
  const username = input.value.trim();

  if (username === "") {
    alert("Please enter a username");
    return;
  }

  try {
    // fetch user
    const res = await fetch(`https://api.github.com/users/${username}`);

    if (!res.ok) {
      throw new Error("User not found");
    }

    const data = await res.json();

    console.log(data); // for now (you'll display later)

    // OPTIONAL: fetch repos
    const repoRes = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await repoRes.json();

    console.log(repos);

  } catch (error) {
    alert(error.message);
  }
}