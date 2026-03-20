"use strict";

const searchBox = document.querySelector(".search-box");
const searchBtn = document.querySelector(".search-icon");
const cancelBtn = document.querySelector(".cancel-icon");
const searchInput = document.querySelector("input");

// Abrir pesquisa
searchBtn.onclick = () => {
  searchBox.classList.add("active");
  searchInput.focus(); // Coloca o cursor no input automaticamente
};

// Fechar pesquisa
cancelBtn.onclick = () => {
  searchBox.classList.remove("active");
  searchInput.value = ""; // Limpa o que foi digitado
};