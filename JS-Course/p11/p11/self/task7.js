const listEl = document.getElementById('feed-list');
const loaderEl = document.getElementById('loading-indicator');
const showMoreBtn = document.getElementById('show-more-btn');
const anchorEl = document.getElementById('scroll-anchor');

let currentPage = 1;
let isLoading = false;
let hasMore = true;

async function loadNextPage() {
    if (isLoading || !hasMore) return;

    isLoading = true;
    loaderEl.style.display = 'block';
    showMoreBtn.disabled = true;

    try {
        const res = await getPage(currentPage);

        res.items.forEach((itemName) => {
            const li = document.createElement('li');
            li.textContent = itemName;
            listEl.appendChild(li);
        });

        currentPage++;
        hasMore = res.hasMore;

        if (!hasMore) {
            showMoreBtn.style.display = 'none';
            observer.disconnect();
        }
    } finally {
        isLoading = false;
        loaderEl.style.display = 'none';
        showMoreBtn.disabled = false;
    }
}
showMoreBtn.addEventListener('click', loadNextPage);
const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        loadNextPage();
    }
});
observer.observe(anchorEl);
loadNextPage();
