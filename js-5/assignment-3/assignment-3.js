const form = document.querySelector("form");
const results = document.querySelector("#results");

form.addEventListener("submit", async function (evt) {
  evt.preventDefault();
  const value = document.querySelector("input[name=q]").value;
  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${value}`,
    );
    if (!response.ok) throw new Error("HTTP error! status: " + response.status);
    const tvShows = await response.json();

    results.innerHTML = "";

    for (const tvShow of tvShows) {
      const name = tvShow.show.name;
      const url = tvShow.show.url;
      const image = tvShow.show.image?.medium;
      const summary = tvShow.show.summary ?? "";

      const article = document.createElement("article");
      const h2 = document.createElement("h2");
      const a = document.createElement("a");
      const img = document.createElement("img");
      const div = document.createElement("div");

      h2.innerText = name;
      a.href = url;
      a.target = "_blank";
      a.innerText = "Details";
      if (image) img.src = image;
      img.alt = name;
      div.innerHTML = summary;

      article.append(h2, a, img, div);
      results.append(article);
    }
  } catch (error) {
    console.log(error.message);
  }
});