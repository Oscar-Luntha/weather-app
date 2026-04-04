import { createElement } from "../services/dom.js";

const createField = ({ id, label, placeholder }) => {
  const wrapper = createElement("div", { className: "field" });
  const labelEl = createElement("label", {
    attributes: { for: id },
    text: label,
  });
  const input = createElement("input", {
    attributes: {
      id,
      name: id,
      placeholder,
      autocomplete: "off",
      required: "true",
    },
  });

  wrapper.append(labelEl, input);
  return { wrapper, input };
};

const createSearchForm = () => {
  const form = createElement("form", { className: "search-form" });

  const countryField = createField({
    id: "country",
    label: "Country",
    placeholder: "e.g. Malawi",
  });

  const button = createElement("button", {
    className: "primary",
    text: "Load Cities",
    attributes: { type: "submit" },
  });

  form.append(countryField.wrapper, button);

  return {
    form,
    countryInput: countryField.input,
    submitButton: button,
  };
};

export { createSearchForm };
