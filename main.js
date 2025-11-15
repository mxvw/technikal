const nameInput = document.querySelector('input[placeholder="Full name"]');
const ageInput = document.querySelector('input[placeholder="Age"]');
const emailInput = document.querySelector('input[placeholder="Email:"]');
const interestsInput = document.querySelector("textarea");
const birthdayInput = document.querySelector(".birthday");
const saveBtn = document.querySelector(".btn_save");
const clearBtn = document.querySelector(".btn_clear");
const result = document.querySelector(".save");


function showProfile() {
    const name = nameInput.value;
    const age = ageInput.value;
    const email = emailInput.value;
    const interests = interestsInput.value;
    const birthday = birthdayInput.value;

    result.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Interests:</strong> ${interests}</p>
        <p><strong>Birthday:</strong> ${birthday}</p>
    `;
}

function clearProfile() {
    nameInput.value = "";
    ageInput.value = "";
    emailInput.value = "";
    interestsInput.value = "";
    birthdayInput.value = "";
    result.innerHTML = "";
}

saveBtn.addEventListener("click", function (event) {
    event.preventDefault();
    showProfile();
});

clearBtn.addEventListener("click", function (event) {
    event.preventDefault();
    clearProfile();
});