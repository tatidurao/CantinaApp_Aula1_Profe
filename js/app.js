const screens = {
  menuScreen: document.getElementById("menuScreen"),
  favoritesScreen: document.getElementById("favoritesScreen"),
  cartScreen: document.getElementById("cartScreen"),
  
};

const todayLabel = document.getElementById("todayLabel");

const menuGrid = document.getElementById("menuGrid");


function init() {
  todayLabel.textContent = formatToday();

  
}

init();