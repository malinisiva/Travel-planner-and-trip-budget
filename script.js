// SINGLE PAGE NAVIGATION

const pageLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page-view");

function showPage(pageName) {

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update navigation
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageName
        );
    });
}

// Navigation click events
pageLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});
// DESTINATION SEARCH FUNCTION

const searchInput = document.getElementById("searchDestination");
const searchBtn = document.getElementById("searchBtn");
const destinationResults = document.getElementById("destinationResults");
const searchMessage = document.getElementById("searchMessage");

const destinationsList = [
    "Paris, France",
    "New York, USA",
    "Dubai, UAE",
    "Kyoto, Japan",
    "Thailand",
    "Switzerland",
    "London, UK",
    "Niagara Falls, Canada",
    "Ooty, India"
];

searchBtn.addEventListener("click", function() {
    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        alert("Please enter a destination!");
        return;
    }

    const results = destinationsList.filter(place =>
        place.toLowerCase().includes(searchValue.toLowerCase())
    );

    if (results.length === 0) {
        searchMessage.textContent = "No destinations found. Try another name.";
        showPage("searchResults");
    } else {
        destination.value = results[0];
        showPage("planner");
    }
});

// GET HTML ELEMENTS

const destination = document.getElementById("destination");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");

const expenseIds = [
    "transport",
    "hotel",
    "food",
    "other"
];

// FORMAT AMOUNT
function formatMoney(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}

// SELECT DESTINATION
document.querySelectorAll(".choose-btn").forEach(button => {

    button.addEventListener("click", function() {

        destination.value = this.dataset.destination;

        document.getElementById("planner").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// GET EXPENSE VALUES
function getExpenses() {

    const expenses = {};

    expenseIds.forEach(id => {

        expenses[id] = Number(
            document.getElementById(id).value
        ) || 0;

    });

    return expenses;
}

// CALCULATE BUDGET
function calculateBudget() {

    const expenses = getExpenses();

    const total =
        expenses.transport +
        expenses.hotel +
        expenses.food +
        expenses.other;

    const budget = Number(
        document.getElementById("budget").value
    ) || 0;

    const remaining = budget - total;

    // DISPLAY TOTAL
    document.getElementById("total").textContent =
        formatMoney(total);

    // DISPLAY EXPENSE DETAILS
    expenseIds.forEach(id => {

        document.getElementById(id + "Result").textContent =
            formatMoney(expenses[id]);

    });

    document.getElementById("budgetResult").textContent =
        formatMoney(budget);

    // DISPLAY REMAINING AMOUNT
    document.getElementById("remaining").textContent =
        formatMoney(remaining);

    const message =
        document.getElementById("budgetMessage");

    if (budget === 0) {

        message.textContent = "Enter your total budget.";

    } else if (remaining >= 0) {

        message.textContent =
            "Great! You are within your budget.";

    } else {

        message.textContent =
            "Your expenses exceed your budget!";

    }

    return { expenses, total, budget, remaining };
}

// CALCULATE BUTTON
document.getElementById("calculateBtn")
    .addEventListener("click", calculateBudget);


// SAVE TRIP
document.getElementById("tripForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const place = destination.value.trim();
        const start = startDate.value;
        const end = endDate.value;
        const travellers = Number(
            document.getElementById("travellers").value
        );

        // CHECK DATES
        if (new Date(end) < new Date(start)) {
            alert("End date must be after the start date.");
            return;
        }

        const result = calculateBudget();

        const trip = {
            id: Date.now(),
            destination: place,
            startDate: start,
            endDate: end,
            travellers: travellers,
            expenses: result.expenses,
            total: result.total,
            budget: result.budget,
            remaining: result.remaining
        };

        // GET EXISTING TRIPS
        let trips = JSON.parse(
            localStorage.getItem("myTrips")
        ) || [];

        // ADD NEW TRIP
        trips.push(trip);

        // SAVE TO LOCAL STORAGE
        localStorage.setItem(
            "myTrips",
            JSON.stringify(trips)
        );

        alert("Your trip has been saved successfully!");

        displayTrips();

        showPage("mytrips");

    });


// DISPLAY SAVED TRIPS
function displayTrips() {

    const trips = JSON.parse(
        localStorage.getItem("myTrips")
    ) || [];

    const container =
        document.getElementById("savedTrips");

    container.innerHTML = "";

    if (trips.length === 0) {

        container.innerHTML =
            '<p class="empty-message">No trips saved yet. Start planning!</p>';

        return;
    }

    trips.forEach(trip => {

        const card = document.createElement("div");

        card.className = "trip-card";

        const heading = document.createElement("h3");
        heading.textContent = "✈ " + trip.destination;

        const dates = document.createElement("p");
        dates.textContent =
            "Travel: " + trip.startDate + " to " + trip.endDate;

        const people = document.createElement("p");
        people.textContent =
            "Travellers: " + trip.travellers;

        const cost = document.createElement("p");
        cost.textContent =
            "Total Expenses: " + formatMoney(trip.total);

        const balance = document.createElement("p");
        balance.textContent =
            "Remaining Budget: " + formatMoney(trip.remaining);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Trip";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTrip(trip.id);
        });

        card.append(
            heading,
            dates,
            people,
            cost,
            balance,
            deleteButton
        );

        container.appendChild(card);

    });

}


// DELETE TRIP
function deleteTrip(id) {

    let trips = JSON.parse(
        localStorage.getItem("myTrips")
    ) || [];

    trips = trips.filter(trip => trip.id !== id);

    localStorage.setItem(
        "myTrips",
        JSON.stringify(trips)
    );

    displayTrips();

}

// LOAD SAVED TRIPS WHEN WEBSITE OPENS
displayTrips();


// SET MINIMUM START DATE
const today = new Date().toISOString().split("T")[0];

startDate.min = today;

startDate.addEventListener("change", function() {

    endDate.min = startDate.value;

});




