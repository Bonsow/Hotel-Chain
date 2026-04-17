const hamBtn = document.querySelector("#hamburgerBtn")
const pageWrapper = document.querySelector("#pageWrapper")

hamBtn.addEventListener("click", () => {
    pageWrapper.classList.toggle("moveOver")
})

import {allProjects} from "../data/projects.js"
console.log(allProjects)
const cardDiv = document.querySelector("#cards")

allProjects.forEach( project => {
    const cardSection = document.createElement("section")

    const contactInfo = document.createElement("a")
    contactInfo.textContent = `Contact Artist: ${project.number}`
    contactInfo.href = `tel:${project.number.replace(/-/g,"")}`

    const cardImg = document.createElement("img")
    cardImg.src = `images/${project.img}`
    cardImg.alt = `${project.name}`

    const cardYear = document.createElement("h2")
    cardYear.textContent = project.yearMade

    const location = document.createElement("p")
    location.className = "programs"
    location.innerHTML = `${project.addLineOne}<br>${project.addLineTwo}`

    const usedPrograms = document.createElement("p")
    usedPrograms.className = "programs"
    usedPrograms.innerHTML = `${project.programsUsed[0]}<br>${project.programsUsed[1]}`

    const about = document.createElement("p")
    about.textContent = project.description

    cardSection.appendChild(cardImg)
    cardSection.appendChild(location)
    cardSection.appendChild(contactInfo)
    cardSection.appendChild(cardYear)
    // cardSection.appendChild(usedPrograms)
    cardSection.appendChild(about)
    cardDiv.appendChild(cardSection)
})