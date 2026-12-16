const filterButtons = document.querySelectorAll(".filter-button");
const posts = document.querySelectorAll(".post");
const emptyMessage = document.querySelector(".empty-message");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    let visiblePosts = 0;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    posts.forEach((post) => {
      const matches =
        selectedFilter === "all" ||
        post.dataset.category === selectedFilter;

      post.hidden = !matches;

      if (matches) {
        visiblePosts += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visiblePosts !== 0;
    }
  });
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
