/* =========================================
   FOOD SAVE
   SIMPLE JAVASCRIPT
========================================= */


/* =========================================
   LOGIN
========================================= */

const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");

const loginForm = document.getElementById("loginForm");

const username = document.getElementById("username");
const password = document.getElementById("password");

const loginMessage = document.getElementById("loginMessage");

const logoutBtn = document.getElementById("logoutBtn");


loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const user = username.value.trim();
    const pass = password.value.trim();

    if (user === "admin" && pass === "1234") {

        loginPage.classList.add("hidden");
        appPage.classList.remove("hidden");

        localStorage.setItem("foodLogin", "true");

        loginMessage.textContent = "";

        showToast("✓ Login successful! Welcome Admin.");

        updateAll();

    } else {

        loginMessage.textContent =
            "Invalid username or password.";

        loginMessage.style.color = "#c74c4c";

    }

});


/* =========================================
   CHECK LOGIN
========================================= */

if (
    localStorage.getItem("foodLogin") === "true"
) {

    loginPage.classList.add("hidden");
    appPage.classList.remove("hidden");

}


/* =========================================
   LOGOUT
========================================= */

logoutBtn.addEventListener("click", function() {

    const answer = confirm(
        "Are you sure you want to logout?"
    );

    if (!answer) {
        return;
    }

    localStorage.removeItem("foodLogin");

    appPage.classList.add("hidden");
    loginPage.classList.remove("hidden");

    username.value = "";
    password.value = "";

    showToast("✓ Logout successful!");

});


/* =========================================
   DATA
========================================= */

let donations =
    JSON.parse(
        localStorage.getItem("foodDonations")
    ) || [];

let ngos =
    JSON.parse(
        localStorage.getItem("foodNGOs")
    ) || [];

let distributions =
    JSON.parse(
        localStorage.getItem("foodDistributions")
    ) || [];


/* =========================================
   SAVE DATA
========================================= */

function saveData() {

    localStorage.setItem(
        "foodDonations",
        JSON.stringify(donations)
    );

    localStorage.setItem(
        "foodNGOs",
        JSON.stringify(ngos)
    );

    localStorage.setItem(
        "foodDistributions",
        JSON.stringify(distributions)
    );

}


/* =========================================
   NAVIGATION
========================================= */

const menus =
    document.querySelectorAll(".menu");

const sections =
    document.querySelectorAll(".section");

const pageTitle =
    document.getElementById("pageTitle");

const pageSubtitle =
    document.getElementById("pageSubtitle");


const pageInfo = {

    dashboard: [
        "Dashboard",
        "Welcome to FoodSave Management System"
    ],

    donations: [
        "Food Donations",
        "Add and manage food donations."
    ],

    ngos: [
        "NGO Management",
        "Manage food receiving NGOs."
    ],

    distribution: [
        "Food Distribution",
        "Distribute available food to NGOs."
    ],

    reports: [
        "Reports",
        "View food management summary."
    ]

};


menus.forEach(function(menu) {

    menu.addEventListener("click", function() {

        const section =
            menu.getAttribute("data-section");

        openSection(section);

    });

});


function openSection(sectionName) {

    sections.forEach(function(section) {

        section.classList.remove("active");

    });


    const selected =
        document.getElementById(sectionName);

    if (selected) {

        selected.classList.add("active");

    }


    menus.forEach(function(menu) {

        menu.classList.remove("active");

        if (
            menu.getAttribute("data-section")
            === sectionName
        ) {

            menu.classList.add("active");

        }

    });


    pageTitle.textContent =
        pageInfo[sectionName][0];

    pageSubtitle.textContent =
        pageInfo[sectionName][1];

}


/* =========================================
   QUICK ACTIONS
========================================= */

const quickButtons =
    document.querySelectorAll(".quick-button");


quickButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const section =
            button.getAttribute("data-go");

        openSection(section);

    });

});


/* =========================================
   DATE
========================================= */

function setDate() {

    const today = new Date();

    document.getElementById(
        "todayDate"
    ).textContent =
        today.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

}


/* =========================================
   DEFAULT DATE
========================================= */

function setDefaultDates() {

    const today =
        new Date()
        .toISOString()
        .split("T")[0];


    document.getElementById(
        "donationDate"
    ).value = today;


    document.getElementById(
        "distributionDate"
    ).value = today;

}


/* =========================================
   DONATION
========================================= */

const donationForm =
    document.getElementById(
        "donationForm"
    );


donationForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const donation = {

            id: Date.now(),

            donor:
                document.getElementById(
                    "donorName"
                ).value.trim(),

            food:
                document.getElementById(
                    "foodName"
                ).value.trim(),

            type:
                document.getElementById(
                    "foodType"
                ).value,

            quantity:
                Number(
                    document.getElementById(
                        "quantity"
                    ).value
                ),

            location:
                document.getElementById(
                    "location"
                ).value.trim(),

            date:
                document.getElementById(
                    "donationDate"
                ).value,

            status: "Available"

        };


        donations.push(donation);

        saveData();

        donationForm.reset();

        setDefaultDates();

        renderDonations();

        updateDonationDropdown();

        updateDashboard();

        showToast(
            "✓ Food donation added successfully!"
        );

    }
);


/* =========================================
   SHOW DONATIONS
========================================= */

function renderDonations(searchText = "") {

    const table =
        document.getElementById(
            "donationTable"
        );


    table.innerHTML = "";


    const search =
        searchText.toLowerCase();


    const filtered =
        donations.filter(function(item) {

            return (
                item.donor
                    .toLowerCase()
                    .includes(search)
                ||
                item.food
                    .toLowerCase()
                    .includes(search)
            );

        });


    document.getElementById(
        "donationCountText"
    ).textContent =
        filtered.length + " records";


    if (filtered.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="8"
                    style="text-align:center;">
                    No donation records found.
                </td>
            </tr>
        `;

        return;

    }


    filtered.forEach(function(item) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${item.donor}</td>

            <td>${item.food}</td>

            <td>${item.type}</td>

            <td>${item.quantity} kg</td>

            <td>${item.location}</td>

            <td>${formatDate(item.date)}</td>

            <td>

                <span class="status
                    ${item.status.toLowerCase()}">

                    ${item.status}

                </span>

            </td>

            <td>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteDonation(${item.id})">

                    Delete

                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


/* =========================================
   DELETE DONATION
========================================= */

function deleteDonation(id) {

    if (
        !confirm(
            "Delete this donation?"
        )
    ) {
        return;
    }


    donations =
        donations.filter(function(item) {

            return item.id !== id;

        });


    saveData();

    renderDonations();

    updateDonationDropdown();

    updateDashboard();

    showToast(
        "✓ Donation deleted."
    );

}


/* =========================================
   SEARCH DONATION
========================================= */

document.getElementById(
    "searchDonation"
).addEventListener(
    "input",
    function() {

        renderDonations(
            this.value
        );

    }
);


/* =========================================
   NGO
========================================= */

const ngoForm =
    document.getElementById(
        "ngoForm"
    );


ngoForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const ngo = {

            id: Date.now(),

            name:
                document.getElementById(
                    "ngoName"
                ).value.trim(),

            contact:
                document.getElementById(
                    "contactPerson"
                ).value.trim(),

            phone:
                document.getElementById(
                    "ngoPhone"
                ).value.trim(),

            location:
                document.getElementById(
                    "ngoLocation"
                ).value.trim(),

            requirement:
                document.getElementById(
                    "foodRequirement"
                ).value.trim(),

            status: "Pending"

        };


        ngos.push(ngo);

        saveData();

        ngoForm.reset();

        renderNGOs();

        updateNGODropdown();

        updateDashboard();

        showToast(
            "✓ NGO added successfully!"
        );

    }
);


/* =========================================
   SHOW NGOS
========================================= */

function renderNGOs() {

    const table =
        document.getElementById(
            "ngoTable"
        );


    table.innerHTML = "";


    if (ngos.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="7"
                    style="text-align:center;">
                    No NGO records found.
                </td>
            </tr>
        `;

        return;

    }


    ngos.forEach(function(ngo) {

        const row =
            document.createElement("tr");


        let approveButton = "";


        if (ngo.status === "Pending") {

            approveButton = `

                <button
                    class="action-btn approve-btn"
                    onclick="approveNGO(${ngo.id})">

                    Approve

                </button>

            `;

        }


        row.innerHTML = `

            <td>${ngo.name}</td>

            <td>${ngo.contact}</td>

            <td>${ngo.phone}</td>

            <td>${ngo.location}</td>

            <td>${ngo.requirement}</td>

            <td>

                <span class="status
                    ${ngo.status.toLowerCase()}">

                    ${ngo.status}

                </span>

            </td>

            <td>

                ${approveButton}

                <button
                    class="action-btn delete-btn"
                    onclick="deleteNGO(${ngo.id})">

                    Delete

                </button>

            </td>

        `;


        table.appendChild(row);

    });

}


/* =========================================
   APPROVE NGO
========================================= */

function approveNGO(id) {

    const ngo =
        ngos.find(function(item) {

            return item.id === id;

        });


    if (ngo) {

        ngo.status = "Approved";

    }


    saveData();

    renderNGOs();

    updateNGODropdown();

    showToast(
        "✓ NGO approved successfully!"
    );

}


/* =========================================
   DELETE NGO
========================================= */

function deleteNGO(id) {

    if (
        !confirm(
            "Delete this NGO?"
        )
    ) {
        return;
    }


    ngos =
        ngos.filter(function(item) {

            return item.id !== id;

        });


    saveData();

    renderNGOs();

    updateNGODropdown();

    updateDashboard();

    showToast(
        "✓ NGO deleted."
    );

}


/* =========================================
   NGO DROPDOWN
========================================= */

function updateNGODropdown() {

    const select =
        document.getElementById(
            "distributionNGO"
        );


    select.innerHTML = `
        <option value="">
            Select approved NGO
        </option>
    `;


    ngos.forEach(function(ngo) {

        if (
            ngo.status === "Approved"
        ) {

            const option =
                document.createElement(
                    "option"
                );


            option.value = ngo.id;

            option.textContent =
                ngo.name;


            select.appendChild(option);

        }

    });

}


/* =========================================
   DONATION DROPDOWN
========================================= */

function updateDonationDropdown() {

    const select =
        document.getElementById(
            "distributionDonation"
        );


    select.innerHTML = `
        <option value="">
            Select donation
        </option>
    `;


    donations.forEach(function(item) {

        if (
            item.quantity > 0 &&
            item.status === "Available"
        ) {

            const option =
                document.createElement(
                    "option"
                );


            option.value = item.id;

            option.textContent =
                item.food +
                " - " +
                item.quantity +
                " kg";


            select.appendChild(option);

        }

    });

}


/* =========================================
   DISTRIBUTION
========================================= */

const distributionForm =
    document.getElementById(
        "distributionForm"
    );


distributionForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const donationId =
            Number(
                document.getElementById(
                    "distributionDonation"
                ).value
            );


        const ngoId =
            Number(
                document.getElementById(
                    "distributionNGO"
                ).value
            );


        const quantity =
            Number(
                document.getElementById(
                    "distributionQty"
                ).value
            );


        const date =
            document.getElementById(
                "distributionDate"
            ).value;


        const donation =
            donations.find(function(item) {

                return item.id === donationId;

            });


        const ngo =
            ngos.find(function(item) {

                return item.id === ngoId;

            });


        if (!donation || !ngo) {

            alert(
                "Please select donation and NGO."
            );

            return;

        }


        if (quantity <= 0) {

            alert(
                "Please enter a valid quantity."
            );

            return;

        }


        if (
            quantity > donation.quantity
        ) {

            alert(
                "Only " +
                donation.quantity +
                " kg food is available."
            );

            return;

        }


        const distribution = {

            id: Date.now(),

            food: donation.food,

            ngo: ngo.name,

            quantity: quantity,

            date: date

        };


        distributions.push(
            distribution
        );


        donation.quantity =
            donation.quantity - quantity;


        if (
            donation.quantity === 0
        ) {

            donation.status =
                "Distributed";

        }


        saveData();

        distributionForm.reset();

        setDefaultDates();

        renderDonations();

        renderDistributions();

        updateDonationDropdown();

        updateDashboard();

        showToast(
            "✓ Food distributed successfully!"
        );

    }
);


/* =========================================
   SHOW DISTRIBUTION
========================================= */

function renderDistributions() {

    const table =
        document.getElementById(
            "distributionTable"
        );


    table.innerHTML = "";


    if (
        distributions.length === 0
    ) {

        table.innerHTML = `
            <tr>
                <td colspan="4"
                    style="text-align:center;">
                    No distribution records found.
                </td>
            </tr>
        `;

        return;

    }


    distributions.forEach(function(item) {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${item.food}</td>

            <td>${item.ngo}</td>

            <td>${item.quantity} kg</td>

            <td>${formatDate(item.date)}</td>

        `;


        table.appendChild(row);

    });

}


/* =========================================
   DASHBOARD
========================================= */

function updateDashboard() {

    let remainingFood = 0;

    let distributedFood = 0;


    donations.forEach(function(item) {

        remainingFood +=
            Number(item.quantity);

    });


    distributions.forEach(function(item) {

        distributedFood +=
            Number(item.quantity);

    });


    const totalFood =
        remainingFood +
        distributedFood;


    /* CARDS */

    document.getElementById(
        "totalDonations"
    ).textContent =
        donations.length;


    document.getElementById(
        "totalFood"
    ).textContent =
        totalFood;


    document.getElementById(
        "totalNGOs"
    ).textContent =
        ngos.length;


    document.getElementById(
        "totalDistributed"
    ).textContent =
        distributedFood;


    /* CHART */

    document.getElementById(
        "chartDonated"
    ).textContent =
        totalFood + " kg";


    document.getElementById(
        "chartDistributed"
    ).textContent =
        distributedFood + " kg";


    document.getElementById(
        "chartRemaining"
    ).textContent =
        remainingFood + " kg";


    let distributedPercent = 0;

    let remainingPercent = 0;


    if (totalFood > 0) {

        distributedPercent =
            (distributedFood / totalFood) * 100;

        remainingPercent =
            (remainingFood / totalFood) * 100;

    }


    document.getElementById(
        "progressDonated"
    ).style.width =
        totalFood > 0 ? "100%" : "0%";


    document.getElementById(
        "progressDistributed"
    ).style.width =
        distributedPercent + "%";


    document.getElementById(
        "progressRemaining"
    ).style.width =
        remainingPercent + "%";


    /* REPORTS */

    document.getElementById(
        "reportDonated"
    ).textContent =
        totalFood;


    document.getElementById(
        "reportDistributed"
    ).textContent =
        distributedFood;


    document.getElementById(
        "reportRemaining"
    ).textContent =
        remainingFood;


    document.getElementById(
        "reportRemaining2"
    ).textContent =
        remainingFood;


    document.getElementById(
        "reportNGOCount"
    ).textContent =
        ngos.length;


    document.getElementById(
        "reportDonationCount"
    ).textContent =
        donations.length;


    document.getElementById(
        "reportDistributionCount"
    ).textContent =
        distributions.length;

}


/* =========================================
   SUCCESS MESSAGE
========================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add("show");


    setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


/* =========================================
   DATE FORMAT
========================================= */

function formatDate(date) {

    if (!date) {
        return "-";
    }


    const newDate =
        new Date(
            date + "T00:00:00"
        );


    return newDate.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================
   PRINT REPORT
========================================= */

document.getElementById(
    "printBtn"
).addEventListener(
    "click",
    function() {

        openSection("reports");

        window.print();

    }
);


/* =========================================
   UPDATE EVERYTHING
========================================= */

function updateAll() {

    setDate();

    setDefaultDates();

    renderDonations();

    renderNGOs();

    renderDistributions();

    updateDonationDropdown();

    updateNGODropdown();

    updateDashboard();

}


/* =========================================
   START
========================================= */

updateAll();