const menu = document.getElementById("menu");
const list = document.getElementById("list");
const bars = document.querySelector(".fa-bars");

menu.addEventListener('click', ()=>{
    
    list.classList.toggle('navlist-active');
    bars.classList.toggle('fa-xmark');
})

const container = document.getElementById("searchContainer");
  const button = document.getElementById("searchBtn");

  button.addEventListener("click", () => {
    container.classList.toggle("active");
  });


  
// if (localStorage.getItem("isLoggedIn") !== "true") {
//     window.location.href = "index.html";
// }


        