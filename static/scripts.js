document
.querySelector("form")
.addEventListener("submit", async function (event) {
  event.preventDefault();
  const searchText = document.querySelector(
    'input[name="search"]'
  ).value;
  const loadingDiv = document.querySelector(".loading");
  const resultsDiv = document.querySelector(".results");
  const detailsLoadingDiv =
    document.querySelector(".details-loading");
  const artistDetailsDiv = document.querySelector(".artist-details");

  if (resultsDiv.innerHTML === "") {
    loadingDiv.innerHTML =
      '<img class="loading" src="/static/loading.gif"></img>';
  } else {
    detailsLoadingDiv.innerHTML =
      '<img class="details-loading" src="/static/loading.gif" height="75px"></img>';
    artistDetailsDiv.innerHTML = "";
  }

  const response = await fetch(`/api/artist-search/${searchText}`);
  const data = await response.json();
  if (data.length === 0) {
    resultsDiv.innerHTML =
      '<p class="no-results">No results found.</p>';
    loadingDiv.innerHTML = "";
    detailsLoadingDiv.innerHTML = "";
  } else {
    resultsDiv.innerHTML = "";
    data.forEach((artist) => {
      const id = artist._links.self?.href?.split("/")[5];
      artist._links.href = id;
      const card = document.createElement("div");
      card.className = "results-card";
      card.id = id;
      card.innerHTML = `
  <img src="${
    artist._links?.thumbnail?.href !=
    "/assets/shared/missing_image.png"
      ? artist._links?.thumbnail?.href ?? "/static/artsy_logo.svg"
      : "/static/artsy_logo.svg"
  }" alt="${artist.name}">
  <p>${artist.title ?? ""}</p>`;
      resultsDiv.appendChild(card);
    });

    artistDetailsDiv.innerHTML = "";
    loadingDiv.innerHTML = "";
    detailsLoadingDiv.innerHTML = "";
  }

  const detailsDiv = document.querySelector(".artist-details");
  const detailsLoading = document.querySelector(".details-loading");

  document.querySelectorAll(".results-card").forEach((card) => {
    card.addEventListener("click", async function () {
      const resultCards = document.querySelectorAll(".results-card");
      resultCards.forEach(
        (card) => (card.style.backgroundColor = "")
      );
      card.style.backgroundColor = "#112A39";
      detailsDiv.innerHTML = "";
      detailsLoading.innerHTML =
        '<img class="details-loading" src="/static/loading.gif" height="75px"></img>';
      const details = await fetch(`/api/artist-details/${card.id}`);
      const result = await details.json();
      detailsDiv.innerHTML = `
        <p class="details-name">${
          result.name ?? card.querySelector("p").innerText ?? ""
        } (${result.birthday ?? ""} - ${
        result.deathday ?? ""
      }) <br> ${result.nationality ?? ""}</p>
        <p class="biography">${result.biography ?? ""}</p>
        `;
      detailsLoading.innerHTML = "";
    });
  });
});