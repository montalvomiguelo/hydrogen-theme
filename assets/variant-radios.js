import VariantSelects from "@theme/variant-selects";
// frontend/islands/variant-radios.js
var VariantRadios = class extends VariantSelects {
	updateOptions() {
		const fieldsets = Array.from(this.querySelectorAll("fieldset"));
		this.options = fieldsets.map((fieldset) => {
			return Array.from(fieldset.querySelectorAll("input")).find((radio) => radio.checked).value;
		});
	}
};
window.customElements.define("variant-radios", VariantRadios);
