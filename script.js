 const url = "https://fakestoreapi.com/products";

let allItems = [];
let visibleItems = [];
let cart = 0;

// load data from API
async function loadData() {
  try {
    toggleLoader(true);

    let response = await fetch(url);

    if (!response.ok) {
      throw "Error fetching data";
    }

    let data = await response.json();

    allItems = data;
    visibleItems = data;

    showProducts(data);
    setupCategories(data);

  } catch (err) {
    document.getElementById("itemsArea").innerHTML =
      "<h5 class='text-danger text-center'>Unable to load products</h5>";
  } finally {
    toggleLoader(false);
  }
}

// show products
function showProducts(list) {
  let area = document.getElementById("itemsArea");
  area.innerHTML = "";

  list.forEach((item) => {
    let html = `
      <div class="col-lg-3 col-md-4 col-sm-6 mb-3">
        <div class="card p-2">
          <img src="${item.image}">
          <h6>${item.title.slice(0, 35)}</h6>
          <p>$${item.price}</p>
          <small>${item.category}</small><br>

          <button class="btn btn-sm btn-primary mt-1" onclick="openModal(${item.id})">Details</button>
          <button class="btn btn-sm btn-success mt-1" onclick="addItem()">Add</button>
        </div>
      </div>
    `;
    area.innerHTML += html;
  });
}

// categories
function setupCategories(data) {
  let cats = [...new Set(data.map(i => i.category))];
  let dropdown = document.getElementById("catDropdown");

  cats.forEach(c => {
    dropdown.innerHTML += `<option value="${c}">${c}</option>`;
  });
}

// filter category
document.getElementById("catDropdown").addEventListener("change", function () {
  let val = this.value;

  if (val === "all") {
    visibleItems = allItems;
  } else {
    visibleItems = allItems.filter(p => p.category === val);
  }

  showProducts(visibleItems);
});

// search
document.getElementById("searchBox").addEventListener("input", function () {
  let text = this.value.toLowerCase();

  let result = visibleItems.filter(p =>
    p.title.toLowerCase().includes(text)
  );

  showProducts(result);
});

// sort
document.getElementById("priceSort").addEventListener("change", function () {
  let val = this.value;
  let temp = [...visibleItems];

  if (val === "asc") temp.sort((a, b) => a.price - b.price);
  if (val === "desc") temp.sort((a, b) => b.price - a.price);

  showProducts(temp);
});

// cart
function addItem() {
  cart++;
  document.getElementById("cartValue").innerText = cart;
}

// modal
function openModal(id) {
  let item = allItems.find(p => p.id === id);

  document.getElementById("pTitle").innerText = item.title;
  document.getElementById("pImg").src = item.image;
  document.getElementById("pDesc").innerText = item.description;
  document.getElementById("pPrice").innerText = item.price;
  document.getElementById("pRate").innerText = item.rating.rate;

  new bootstrap.Modal(document.getElementById("infoModal")).show();
}

// loader
function toggleLoader(show) {
  document.getElementById("loadingText").style.display = show ? "block" : "none";
}

// start
loadData();
