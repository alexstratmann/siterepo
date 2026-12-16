const filterButtons = document.querySelectorAll(".filter-button");
const posts = document.querySelectorAll(".post");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    posts.forEach((post) => {
      post.hidden =
        selectedFilter !== "all" &&
        post.dataset.category !== selectedFilter;
    });
  });
});

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}
