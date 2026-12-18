document.addEventListener("DOMContentLoaded", function () {
	const form = document.getElementById("chaosForm");
	const output = document.getElementById("formOutput");

	form.addEventListener("submit", function (event) {
		event.preventDefault(); // Stops the page from reloading

		const nameInput = document.getElementById("ideaName").value.trim();
		const category = document.getElementById("category").value;
		const idea = document.getElementById("chaosIdea").value.trim();

		const creator = nameInput !== "" ? nameInput : "Anonymous Chaos Agent";

		output.innerHTML = "";

		const heading = document.createElement("h3");
		heading.textContent = "Chaos Idea Received!";

		const summary = document.createElement("p");
		summary.textContent = creator + " submitted a " + category + " idea: \"" + idea + "\"";

		output.appendChild(heading);
		output.appendChild(summary);
		output.style.display = "block";

		form.reset();
	});
});