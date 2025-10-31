(function () {
  // elements
  const categoryList = document.getElementById("categoryList");
  const docsGrid = document.getElementById("docsGrid");
  const detailPanel = document.getElementById("detailPanel");
  const detailTitle = document.getElementById("detailTitle");
  const detailDesc = document.getElementById("detailDesc");
  const detailPub = document.getElementById("detailPub");
  const detailSource = document.getElementById("detailSource");
  const closeDetail = document.getElementById("closeDetail");

  // filter function
  function filterDocs(cat) {
    const cards = docsGrid.querySelectorAll(".doc-card");
    cards.forEach((card) => {
      const type = card.getAttribute("data-type");
      if (cat === "all" || type === cat) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
    // hide detail when category changes
    hideDetail();
  }

  // show detail from a card element
  function showDetailFromCard(card) {
    detailTitle.textContent = card.getAttribute("data-title") || "";
    detailDesc.textContent = card.getAttribute("data-desc") || "";
    detailPub.textContent = card.getAttribute("data-pub") || "";
    detailSource.textContent = card.getAttribute("data-source") || "";
    detailPanel.classList.remove("hidden");
    // scroll to detail smoothly (optional)
    detailPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function hideDetail() {
    detailPanel.classList.add("hidden");
  }

  // set up category buttons (event delegation)
  if (categoryList) {
    categoryList.addEventListener("click", function (e) {
      const btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      const cat = btn.getAttribute("data-cat");
      // visual active state
      categoryList
        .querySelectorAll("button")
        .forEach((b) => b.classList.remove("bg-green-600", "text-white"));
      btn.classList.add("bg-green-600", "text-white");
      filterDocs(cat);
    });
  }

  // default: click "All" programmatically
  const defaultBtn = categoryList.querySelector('button[data-cat="all"]');
  if (defaultBtn) defaultBtn.click();

  if (docsGrid) {
    docsGrid.addEventListener("click", function (e) {
      const btn = e.target.closest(".view-btn");
      if (!btn) return;
      const card = btn.closest(".doc-card");
      if (!card) return;
      showDetailFromCard(card);
    });
  }

  if (closeDetail) {
    closeDetail.addEventListener("click", hideDetail);
  }

  // keyboard: ESC closes detail
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hideDetail();
  });

  
  // contact form
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields');
      } else {
        alert('Form submitted successfully!');
        if (document.getElementById('name')) {
          document.getElementById('name').value = '';
        }
        if (document.getElementById('email')) {
          document.getElementById('email').value = '';
        }
        if (document.getElementById('message')) {
          document.getElementById('message').value = '';
        }
        if (document.getElementById('file')) {
          document.getElementById('file').value = ''; // Clear the file input
        }
      }
    });
  }
})();
