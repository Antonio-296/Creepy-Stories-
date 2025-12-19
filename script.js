document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search-input");
  const ulist = document.querySelector(".ulist");

  if (!searchInput || !ulist) return;

  //No search result message
  const noResultsMessage = document.createElement("div");
  noResultsMessage.className = "no-results";
  noResultsMessage.textContent = "No stories found matching your search...";
  noResultsMessage.style.display = "none";
  ulist.prepend(noResultsMessage);

  function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const listItems = Array.from(ulist.querySelectorAll("li.list"));

    let visibleCount = 0;

    listItems.forEach((item) => {
      const link = item.querySelector("a");
      const title = link ? link.textContent.toLowerCase() : "";

      if (searchTerm === "" || title.includes(searchTerm)) {
        item.style.display = "";
        visibleCount++;
      } else {
        item.style.display = "none";
      }
    });

    noResultsMessage.style.display =
      visibleCount === 0 && searchTerm !== "" ? "block" : "none";
  }

  searchInput.addEventListener("input", performSearch);
});
