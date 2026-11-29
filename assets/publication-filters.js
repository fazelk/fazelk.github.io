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
const typeOrder = [...filters.elements.type.options].map(({ value }) => value).filter(Boolean);

const records = [...results.querySelectorAll('[data-publication]')].map((element) => {
  const tags = element.dataset.research.split(' ').filter((tag) => researchLabels.has(tag));
  const topicText = tags.map((tag) => researchLabels.get(tag)).join(' ');
  return {
    element,
    year: element.closest('[data-year]').dataset.year,
    type: element.dataset.type,
    tags,
    searchText: searchable(`${element.dataset.search} ${topicText}`),
  };
});

const taggedCategories = new Set(records.flatMap(({ tags }) => tags));
researchOptions.forEach((option) => {
  if (!taggedCategories.has(option.value)) option.remove();
});

function groupKeys(record, dimension, categoryFilter) {
  if (dimension !== 'research') return [record[dimension]];
  if (categoryFilter) return [categoryFilter];
  return record.tags.length ? record.tags : ['pending'];
}

function groupHeading(key, dimension) {
  if (dimension !== 'research') return key;
  return researchLabels.get(key) ?? 'Research category pending';
}

function updateResults() {
  const { query, year, type, research, grouping } = filters.elements;
  const terms = searchable(query.value).trim().split(/\s+/).filter(Boolean);
  recent.hidden = Boolean(terms.length || year.value || type.value || research.value);
  const dimension = grouping.value;
  const groups = new Map();

  records.forEach((record) => {
    if ((year.value && record.year !== year.value)
      || (type.value && record.type !== type.value)
      || (research.value && !record.tags.includes(research.value))
      || !terms.every((term) => record.searchText.includes(term))) return;

    groupKeys(record, dimension, research.value).forEach((key) => {
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(record);
    });
  });

  // The source bibliography is newest first, so each group inherits that order.
  const order = dimension === 'research' ? [...researchLabels.keys(), 'pending']
    : dimension === 'type' ? typeOrder
    : [...groups.keys()];
  const presentation = document.createDocumentFragment();

  order.forEach((key) => {
    if (!groups.has(key)) return;
    const group = document.createElement('section');
    const heading = document.createElement('h3');
    const list = document.createElement('ul');
    heading.id = dimension === 'year' ? `publication-year-${key}` : `publication-group-${presentation.childElementCount + 1}`;
    heading.className = 'bibliography-year';
    heading.textContent = groupHeading(key, dimension);
    group.setAttribute('aria-labelledby', heading.id);
    list.className = 'bibliography-list';
    groups.get(key).forEach(({ element }) => {
      const entry = element.cloneNode(true);
      entry.removeAttribute('data-search');
      entry.removeAttribute('data-research');
      list.append(entry);
    });
    group.append(heading, list);
    presentation.append(group);
  });

  results.replaceChildren(presentation);
  status.textContent = groups.size ? '' : 'No publications match these filters.';
}

filters.addEventListener('submit', (event) => event.preventDefault());
filters.addEventListener('input', updateResults);
filters.addEventListener('reset', () => requestAnimationFrame(updateResults));
window.addEventListener('pageshow', updateResults);
filters.hidden = false;
updateResults();
