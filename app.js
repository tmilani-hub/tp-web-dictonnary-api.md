/*
    const $ = document.querySelector("");
*/

const api = "https://api.dictionaryapi.dev/api/v2/entries/en/";

const $font_select = document.querySelector("#font-select");
const $comment = document.querySelector("#comment");
const $form = document.querySelector("#form");

$font_select.addEventListener("change", () => {
	if ($font_select.value == "Lora") {
		document.documentElement.style.setProperty("--font", '"Lora", serif');
	} else if ($font_select.value == "Inconsolata") {
		document.documentElement.style.setProperty(
			"--font",
			'"Inconsolata", monospace',
		);
	} else if ($font_select.value == "Inter") {
		document.documentElement.style.setProperty("--font", '"Inter", sans-serif');
	}
});

$form.addEventListener("submit", async (e) => {
	e.preventDefault();

	const fdata = new FormData($form);
	const search = fdata.get("search");

	await get(search);
});

async function get(word) {
	console.log(api + word);
	const reponse = await fetch(api + word);
	const data = await reponse.json();
	console.log(reponse, data);
	return data;
}
