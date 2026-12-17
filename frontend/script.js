const form = document.getElementById("donationForm");
const table = document.getElementById("inventoryTable");

const inventory = [];

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const centre = document.getElementById("centre").value.trim();
    const item = document.getElementById("item").value;
    const quantity = Number(
        document.getElementById("quantity").value
    );

    if (!centre || !Number.isInteger(quantity) || quantity <= 0) {
        return;
    }

    const donation = {
        centre: centre,
        item: item,
        quantity: quantity
    };

    inventory.push(donation);

    renderInventory();
    updateDashboard();

    form.reset();

});

function renderInventory() {

    table.innerHTML = "";

    for (const donation of inventory) {

        const row = table.insertRow();

        row.insertCell().textContent = donation.centre;
        row.insertCell().textContent = donation.item;
        row.insertCell().textContent = donation.quantity;

    }
}

function updateDashboard() {

    let blankets = 0;
    let jackets = 0;

    for (const donation of inventory) {

        if (donation.item === "Blanket") {
            blankets += donation.quantity;
        }

        else if (donation.item === "Jacket") {
            jackets += donation.quantity;
        }

    }

    document.getElementById("blanketCount").textContent = blankets;
    document.getElementById("jacketCount").textContent = jackets;
}