const filters = document.getElementById("filters");
const leaders = document.querySelectorAll(".leader");
const result = document.getElementById("matches");

function update() {
    const traits = Array.from(filters.querySelectorAll('input[type="checkbox"]:checked'), input => input.id);
    const hair = filters.querySelector('input[type="radio"]:checked').id;

    let count = 0;
    for (const leader of leaders) {
        const accessories = leader.dataset.traits.split(" ");
        const matches = (hair === "any" || leader.dataset.hair === hair)
            && traits.every(trait => accessories.includes(trait));

        leader.classList.toggle("filtered-out", !matches);
        leader.inert = !matches;
        if (matches) ++count;
    }

    result.value = count === 0
        ? "No matching leaders"
        : count + (count === 1 ? " matching leader" : " matching leaders");
}

filters.addEventListener("change", update);
// The browser restores default values after dispatching the reset event.
filters.addEventListener("reset", () => setTimeout(update, 0));
update();
