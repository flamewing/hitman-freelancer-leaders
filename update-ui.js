const filters = document.getElementById("filters");
const leaders = document.querySelectorAll(".leader");

function update() {
    const traits = Array.from(filters.querySelectorAll('input[type="checkbox"]:checked'), input => input.id);
    const hair = filters.querySelector('input[type="radio"]:checked').id;

    for (const leader of leaders) {
        const matches = (hair === "any" || leader.dataset.hair === hair)
            && traits.every(trait => leader.dataset[trait] === "true");

        leader.classList.toggle("filtered-out", !matches);
        leader.inert = !matches;
    }
}

function measureScrollbar() {
    document.body.style.setProperty("--scrollbar-width", (window.innerWidth - document.body.clientWidth) + "px");
}

measureScrollbar();
window.addEventListener("hashchange", measureScrollbar);
filters.addEventListener("change", update);
update();
