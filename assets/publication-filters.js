const bibliography = document.querySelector('#publication-browser');
const filters = bibliography.querySelector('form');
const status = bibliography.querySelector('[data-publication-status]');
const results = bibliography.querySelector('[data-publication-results]');
const recent = bibliography.querySelector('.recent-publications');

function searchable(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
}

const researchOptions = [...filters.elements.research.options].filter((option) => option.value);
const researchLabels = new Map(researchOptions.map(({ value, text }) => [value, text]));

const groups = [...results.querySelectorAll('[data-year]')].map((section) => {
  const records = [...section.querySelectorAll('[data-publication]')].map((element) => {
    const tags = element.dataset.research.split(' ').filter((tag) => researchLabels.has(tag));
    const topicText = tags.map((tag) => researchLabels.get(tag)).join(' ');
    return {
      element,
      type: element.dataset.type,
      tags,
      searchText: searchable(`${element.dataset.search} ${topicText}`),
    };
  });
  return { section, year: section.dataset.year, records };
});

const taggedCategories = new Set(groups.flatMap(({ records }) => records.flatMap(({ tags }) => tags)));
researchOptions.forEach((option) => {
  if (!taggedCategories.has(option.value)) option.remove();
});

function updateResults() {
  const { query, year, type, research } = filters.elements;
  const terms = searchable(query.value).trim().split(/\s+/).filter(Boolean);
  recent.hidden = Boolean(terms.length || year.value || type.value || research.value);
  let hasResults = false;

  for (const group of groups) {
    let hasMatches = false;
    for (const record of group.records) {
      const matches = (!year.value || group.year === year.value)
        && (!type.value || record.type === type.value)
        && (!research.value || record.tags.includes(research.value))
        && terms.every((term) => record.searchText.includes(term));
      record.element.hidden = !matches;
      hasMatches ||= matches;
    }
    group.section.hidden = !hasMatches;
    hasResults ||= hasMatches;
  }

  status.textContent = hasResults ? '' : 'No publications match these filters.';
}

filters.addEventListener('submit', (event) => event.preventDefault());
filters.addEventListener('input', updateResults);
filters.addEventListener('reset', () => requestAnimationFrame(updateResults));
window.addEventListener('pageshow', updateResults);
filters.hidden = false;
updateResults();
