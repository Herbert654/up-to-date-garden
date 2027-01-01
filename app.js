'use strict';

const STORAGE_KEY = 'horta-em-dia-plants-v1';
const form = document.querySelector('#plant-form');
const plantList = document.querySelector('#plant-list');
const emptyState = document.querySelector('#empty-state');
const filter = document.querySelector('#plant-filter');
const message = document.querySelector('#form-message');
const lastWateredInput = document.querySelector('#last-watered');

const todayLocal = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

lastWateredInput.value = todayLocal();

function isValidPlant(plant) {
  return plant && typeof plant.id === 'string'
    && typeof plant.name === 'string'
    && Number.isInteger(plant.wateringDays)
    && plant.wateringDays >= 1
    && typeof plant.lastWatered === 'string';
}

function loadPlants() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter(isValidPlant) : [];
  } catch (error) {
    console.error('Não foi possível ler os dados salvos:', error);
    return [];
  }
}

let plants = loadPlants();

function savePlants() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
  } catch (error) {
    console.error('Não foi possível salvar os dados:', error);
    message.textContent = 'Não foi possível salvar. Verifique o espaço disponível no navegador.';
  }
}

function daysUntilNextWatering(plant) {
  const last = new Date(plant.lastWatered + 'T12:00:00');
  const next = new Date(last);
  next.setDate(next.getDate() + plant.wateringDays);
  const today = new Date(todayLocal() + 'T12:00:00');
  return Math.ceil((next - today) / 86400000);
}

function dateLabel(dateString) {
  const date = new Date(dateString + 'T12:00:00');
  return new Intl.DateTimeFormat('pt-BR').format(date);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
  });
}

function emojiFor(type) {
  return ({ Temperos: '🌿', Hortaliças: '🥬', Frutas: '🍓', Flores: '🌼', Outras: '🪴' })[type] || '🪴';
}

function render() {
  const dueCount = plants.filter(function (plant) {
    return daysUntilNextWatering(plant) <= 0;
  }).length;

  document.querySelector('#total-plants').textContent = plants.length;
  document.querySelector('#due-plants').textContent = dueCount;
  document.querySelector('#healthy-plants').textContent = plants.length - dueCount;

  const visiblePlants = plants.filter(function (plant) {
    const isDue = daysUntilNextWatering(plant) <= 0;
    return filter.value === 'all'
      || (filter.value === 'due' && isDue)
      || (filter.value === 'ok' && !isDue);
  });

  plantList.innerHTML = visiblePlants.map(function (plant) {
    const days = daysUntilNextWatering(plant);
    const due = days <= 0;
    const status = due ? 'Precisa de água'
      : days === 1 ? 'Regar amanhã'
      : 'Próxima rega em ' + days + ' dias';

    return '<article class="plant-card">'
      + '<div class="plant-emoji" aria-hidden="true">' + emojiFor(plant.type) + '</div>'
      + '<div><h3 class="plant-name">' + escapeHTML(plant.name) + '</h3>'
      + '<p class="plant-meta">' + escapeHTML(plant.type) + ' · a cada '
      + plant.wateringDays + ' dia(s) · última rega: ' + dateLabel(plant.lastWatered) + '</p>'
      + '<span class="plant-status ' + (due ? 'due' : '') + '">' + (due ? '●' : '✓') + ' ' + status + '</span></div>'
      + '<div class="plant-actions">'
      + '<button class="small-button" type="button" data-action="water" data-id="' + escapeHTML(plant.id) + '">Reguei hoje</button>'
      + '<button class="small-button delete" type="button" data-action="delete" data-id="' + escapeHTML(plant.id) + '" aria-label="Excluir ' + escapeHTML(plant.name) + '">Excluir</button>'
      + '</div></article>';
  }).join('');

  emptyState.hidden = plants.length > 0;
  if (plants.length > 0 && visiblePlants.length === 0) {
    plantList.innerHTML = '<p class="empty-filter">Nenhuma planta nesta categoria.</p>';
  }
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const wateringDays = Number(data.get('wateringDays'));
  const lastWatered = String(data.get('lastWatered') || '');

  if (!name || !Number.isInteger(wateringDays) || wateringDays < 1
    || wateringDays > 90 || !/^\d{4}-\d{2}-\d{2}$/.test(lastWatered)) {
    message.textContent = 'Confira o nome, o intervalo (1 a 90 dias) e a data da última rega.';
    return;
  }

  plants.unshift({
    id: (crypto.randomUUID && crypto.randomUUID()) || (Date.now() + '-' + Math.random().toString(16).slice(2)),
    name: name,
    type: String(data.get('type') || 'Outras'),
    wateringDays: wateringDays,
    lastWatered: lastWatered
  });

  savePlants();
  form.reset();
  lastWateredInput.value = todayLocal();
  document.querySelector('#watering-days').value = '2';
  message.textContent = 'Planta adicionada à sua horta!';
  filter.value = 'all';
  render();
});

plantList.addEventListener('click', function (event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const plant = plants.find(function (item) {
    return item.id === button.dataset.id;
  });
  if (!plant) return;

  if (button.dataset.action === 'water') {
    plant.lastWatered = todayLocal();
    savePlants();
    render();
  } else if (button.dataset.action === 'delete') {
    if (!window.confirm('Excluir ' + plant.name + ' da sua horta?')) return;
    plants = plants.filter(function (item) {
      return item.id !== plant.id;
    });
    savePlants();
    render();
  }
});

filter.addEventListener('change', render);
render();
