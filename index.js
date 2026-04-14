

const input = document.getElementById("searchInput");
const btn = document.getElementById("searchBtn");
const hero = document.querySelector(".hero");


btn.addEventListener("click", searchUser);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchUser();
});


async function searchUser() {
    const username = input.value.trim();

    if (!username) {
        alert("Enter a GitHub username");
        return;
    }

    hero.innerHTML = `<p style="color:rgba(255,255,255,0.6);font-size:1rem;">Fetching profile...</p>`;

    try {
        const [userRes, repoRes] = await Promise.all([
            fetch(`https://api.github.com/users/${username}`),
            fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=6`)
        ]);

        if (!userRes.ok) throw new Error("User not found");

        const user = await userRes.json();
        const repos = await repoRes.json();

        displayUser(user, repos);

    } catch (err) {
        // Safe error display — does NOT touch innerHTML of body
        hero.innerHTML = `
      <p style="color:#f0883e;font-size:1rem;">⚠ ${err.message}</p>
      <button onclick="resetHero()" style="margin-top:1rem;padding:0.5rem 1.2rem;border-radius:8px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:#fff;cursor:pointer;">
        Try Again
      </button>
    `;
    }
}

function displayUser(user, repos) {
  hero.innerHTML = `
  
  <div class="profile-wrapper">

    <div class="profile-left">
      <img src="${user.avatar_url}" alt="${user.login}">
    </div>

    <div class="profile-right">
      <h2>${user.name || user.login}</h2>
      <p class="username">@${user.login}</p>

      <div class="stats">
        <div class="stat-box">
          <span>Followers</span>
          <h3>${user.followers}</h3>
        </div>

        <div class="stat-box">
          <span>Following</span>
          <h3>${user.following}</h3>
        </div>

        <div class="stat-box">
          <span>Repos</span>
          <h3>${user.public_repos}</h3>
        </div>
      </div>
    </div>

  </div>

  <h2 class="repo-title">Recent Repositories</h2>

  <div class="repo-list">
    ${repos.slice(0, 6).map(repo => `
      <a class="repo-card" href="${repo.html_url}" target="_blank">
        <h4>${repo.name}</h4>
        <p>${repo.description || "No description available"}</p>
      </a>
    `).join("")}
  </div>

  `;
}

function resetHero() {
    input.value = "";
    hero.innerHTML = `
    <div class="hero-icon">
      <img class="img-main" src="./images/Gemini_Generated_Image_njm3lsnjm3lsnjm3-removebg-preview.png" alt="">
    </div>
    <h1>Discover GitHub Profiles</h1>
    <p>Enter a GitHub username in the search bar above to explore
      profiles, repositories, and developer insights.</p>
    <div class="suggestions">
      <span>Try: @torvalds</span>
      <span>Try: @gaearon</span>
      <span>Try: @tj</span>
      <span>Try: @sindresorhus</span>
    </div>
  `;
    input.focus();
}