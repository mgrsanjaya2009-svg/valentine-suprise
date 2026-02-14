function showLetter() {
  document.getElementById("mainPage").style.display = "none";
  document.getElementById("letterPage").style.display = "block";

  // change background
  document.body.classList.add("letter-bg");

  // trigger flower bloom
  document.querySelector(".flower").classList.add("bloom");
}
