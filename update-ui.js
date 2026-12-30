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

filters.addEventListener("keydown", event => {
    const input = event.target;
    if (input.type !== "checkbox" || event.defaultPrevented || event.isComposing) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    if (event.key === "Enter") {
        event.preventDefault();
        if (!event.repeat) input.click();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const checked = event.key === "ArrowRight";
        if (input.checked !== checked) input.click();
    }
});

filters.addEventListener("change", update);
// The browser restores default values after dispatching the reset event.
filters.addEventListener("reset", () => setTimeout(update, 0));
update();
