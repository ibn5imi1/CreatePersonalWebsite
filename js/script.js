const links = document.querySelectorAll(".itemLinks");
const descriptions = document.querySelectorAll("#descriptionContainer .description");

links.forEach((link)=> {
    links[0].classList.add("active");
    descriptions.forEach((d) => d.style.display = "none")
    descriptions[0].style.display = "block";
    link.addEventListener('click', (e)=> {
        links.forEach((l)=> l.classList.remove("active"));
        const clickedLink = e.currentTarget;
        const position = clickedLink.getAttribute("data-pos");
        const translateValue = `translate3d(${position * 25}%, 0px, 0)`;
        document.querySelector("#wrapper").style.transform = translateValue;
        clickedLink.classList.add("active");

        descriptions.forEach((d)=> d.style.display = "none");
        const activeDesc = document.querySelector(`#descriptionContainer .description[data-pos="${position}"]`);
        if(activeDesc) {
            activeDesc.style.display = "block"
        }
    })
})