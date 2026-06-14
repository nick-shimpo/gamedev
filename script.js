const actionPool = [
  { name: 'Attack', source: 'Player' },
  { name: 'Shield', source: 'Player' },
  { name: 'Heal', source: 'Player' },
  { name: 'Poison', source: 'Enemy' },
  { name: 'Bite', source: 'Enemy' },
  { name: 'Taunt', source: 'Enemy' }
];

let queue = [
  { name: 'Attack', source: 'Player' },
  { name: 'Poison', source: 'Enemy' },
  { name: 'Shield', source: 'Player' },
  { name: 'Bite', source: 'Enemy' }
];

const queueList = document.querySelector('#queue-list');
const advanceButton = document.querySelector('#advance-button');
const lastResolved = document.querySelector('#last-resolved');

function getRandomAction() {
  const action = actionPool[Math.floor(Math.random() * actionPool.length)];
  return { ...action };
}

function renderQueue() {
  queueList.innerHTML = '';

  for (const action of queue) {
    const item = document.createElement('li');
    item.className = `queue-item ${action.source.toLowerCase()}`;

    const name = document.createElement('span');
    name.className = 'action-name';
    name.textContent = action.name;

    const source = document.createElement('span');
    source.className = 'action-source';
    source.textContent = action.source;

    item.append(name, source);
    queueList.append(item);
  }
}

function advanceQueue() {
  const resolved = queue.shift();
  lastResolved.textContent = `${resolved.name} (${resolved.source})`;
  queue.push(getRandomAction());
  renderQueue();
}

advanceButton.addEventListener('click', advanceQueue);
renderQueue();
