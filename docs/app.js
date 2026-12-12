const searchInput = document.querySelector("#search-input");
const sectionFilter = document.querySelector("#section-filter");
const resultCount = document.querySelector("#result-count");
const termList = document.querySelector("#term-list");
const emptyState = document.querySelector("#empty-state");
const template = document.querySelector("#term-template");

let terms = [];

function normalize(value) {
  return value.toLocaleLowerCase();
}

function render() {
  const query = normalize(searchInput.value.trim());
  const section = sectionFilter.value;
  const visible = terms.filter((term) => {
    const matchesSection = !section || term.section === section;
    const haystack = normalize([term.name, term.meaning, term.example, term.section].join(" "));
    return matchesSection && (!query || haystack.includes(query));
  });

  termList.replaceChildren();
  visible.forEach((term) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".term-section").textContent = term.section;
    node.querySelector(".term-name").textContent = term.name;
    node.querySelector(".term-meaning").textContent = term.meaning;

    const example = node.querySelector(".term-example");
    if (term.example) example.textContent = term.example;
    else example.hidden = true;

    const details = node.querySelector(".term-details");
    if (term.details) {
      details.href = term.details.href;
      details.textContent = term.details.label;
      if (/^https?:\/\//.test(term.details.href)) {
        details.target = "_blank";
        details.rel = "noreferrer";
      }
      details.hidden = false;
    }
    termList.append(node);
  });

  resultCount.textContent = `${visible.length} ${visible.length === 1 ? "term" : "terms"} shown`;
  emptyState.hidden = visible.length !== 0;
}

async function initialize() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("Could not load the glossary data.");
    const data = await response.json();
    terms = data.terms;

    [...new Set(terms.map((term) => term.section))].forEach((section) => {
      const option = document.createElement("option");
      option.value = section;
      option.textContent = section;
      sectionFilter.append(option);
    });

    searchInput.addEventListener("input", render);
    sectionFilter.addEventListener("change", render);
    window.addEventListener("keydown", (event) => {
      if (event.key === "/" && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
      }
    });
    render();
  } catch (error) {
    resultCount.textContent = "Glossary data could not be loaded.";
    emptyState.hidden = false;
    emptyState.textContent = error.message;
  }
}

initialize();

