// Front-facing Map pictograms sit above the projected floor port.
// Shapes use the same local coordinates in the live Map and saved exports.
globalThis.C4Objects = (() => {
  const pictograms = {
    person: ['teal', [
      'M20 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
      'M4 26v-2c0-4 4-7 11-7s11 3 11 7v2Z',
    ]],
    softwareSystem: ['blue', [
      'M11 2h8v8h-8z M2 19h8v8H2z M20 19h8v8h-8z',
      'M15 10v5M6 19v-4h18v4',
    ]],
    application: ['blue', [
      'M5 3h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z',
      'M8 8h5v5H8z M17 8h5v5h-5z M8 17h5v5H8z M17 17h5v5h-5z',
    ]],
    webApp: ['teal', [
      'M3 10h24 M3 25V5a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
      'M7 7h1M11 7h1 M20.5 18.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0',
      'M10 18.5h10 M15 13c-3 3-3 8 0 11M15 13c3 3 3 8 0 11',
    ]],
    mobileApp: ['purple', [
      'M9 2h12a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z',
      'M12 6h6M13 24h4',
    ]],
    service: ['teal', [
      'M3 4h24v9H3z M3 17h24v9H3z',
      'M7 8.5h9m4 0h3M7 21.5h9m4 0h3',
    ]],
    api: ['teal', [
      'M7 4v6m8-6v6M4 10h14v4c0 4-3 7-7 7s-7-3-7-7v-4ZM11 21v5h10',
      'M21 26l-3-3m3 3-3 3M22 10h5v10h-5',
    ]],
    function: ['purple', [
      'M8 4H6C3 4 5 12 1 15c4 3 2 11 5 11h2M22 4h2c3 0 1 8 5 11-4 3-2 11-5 11h-2',
      'M11 15h8m-9 10c4 1 5-3 6-8l1-7c.5-3 2-4 4-3',
    ]],
    job: ['amber', [
      'M10 5H6v22h18V5h-4 M10 3h10v6H10z',
      'm9 14 2 2 4-4m2 3h4m-12 7 2 2 4-4m2 3h4',
    ]],
    worker: ['amber', [
      'M12 2h6l1 4 3 1 4-1 3 5-3 3v3l3 3-3 5-4-1-3 1-1 3h-6l-1-3-3-1-4 1-3-5 3-3v-3l-3-3 3-5 4 1 3-1Z',
      'M20 15a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    ]],
    gateway: ['teal', [
      'M5 26V5h20v21m-20 0h5m10 0h5',
      'M10 16h14m0 0-5-5m5 5-5 5',
    ]],
    scheduler: ['amber', [
      'M27 15a12 12 0 1 1-24 0 12 12 0 1 1 24 0',
      'M15 8v8h6',
    ]],
    identityProvider: ['teal', [
      'M3 6h24v19H3z M11 6V3h8v3',
      'M13 13a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
      'M6 21c0-2 2-3.5 4.5-3.5S15 19 15 21m4-8h4m-4 5h4',
    ]],
    modelService: ['purple', [
      'M10 7l10 4M10 9l10 11M10 21l10-9M10 23l10-2',
      'M10 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M10 23a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
      'M26 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M26 21a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    ]],
    database: ['blue', [
      'M25 7c0 3-4.5 5-10 5S5 10 5 7s4.5-5 10-5 10 2 10 5ZM5 7v16c0 3 4.5 5 10 5s10-2 10-5V7',
      'M5 15c0 3 4.5 5 10 5s10-2 10-5',
    ]],
    cache: ['amber', [
      'M6 6h18v18H6z M10 2v4m5-4v4m5-4v4M10 24v4m5-4v4m5-4v4M2 10h4m-4 5h4m-4 5h4m18-10h4m-4 5h4m-4 5h4',
      'm16 9-5 7h5l-2 5 6-7h-5Z',
    ]],
    messageQueue: ['purple', [
      'M3 10h6v10H3z M12 10h6v10h-6z M21 10h6v10h-6z',
      'M3 25h24m0 0-3-3m3 3-3 3',
    ]],
    objectStorage: ['blue', [
      'M5 10h20l-3 15H8Z M9 10V8a6 6 0 0 1 12 0v2',
      'M3 10h24',
    ]],
    eventStream: ['teal', [
      'M2 9c4-4 9-4 13 0s9 4 13 0M2 21c4-4 9-4 13 0s9 4 13 0',
      'M10 4h.1 M24 14h.1 M10 16h.1 M24 26h.1',
    ]],
    secretStore: ['purple', [
      'M8 13V9a7 7 0 0 1 14 0v4M5 13h20v14H5z',
      'M15 19h.1m-.1 0v3',
    ]],
    searchIndex: ['blue', [
      'M16 5H4v21h11M8 10h5m-5 5h5m-5 5h4',
      'M26 15a5 5 0 1 1-10 0 5 5 0 1 1 10 0m-1 4 4 5',
    ]],
    dataArtifact: ['amber', [
      'M6 2h11l7 7v19H6zM17 2v7h7',
      'M10 14h10m-10 5h10m-10 5h7',
    ]],
    dataStore: ['blue', [
      'M5 8h20v19H5zM3 3h24v5H3z',
      'M12 14h6',
    ]],
    unknown: ['gray', [
      'M27 15a12 12 0 1 1-24 0 12 12 0 1 1 24 0',
      'M10 10a5 4 0 1 1 7 4c-1 1-2 2-2 4m0 4h.1',
    ]],
  };

  const applications = new Map([
    ['service', 'service'], ['website', 'webApp'], ['mobile-app', 'mobileApp'],
    ['worker', 'worker'], ['api-gateway', 'gateway'],
    ['api', 'api'], ['function', 'function'], ['job', 'job'], ['scheduler', 'scheduler'],
    ['identity-provider', 'identityProvider'], ['model-service', 'modelService']
  ]);
  const stores = new Map([
    ['database', 'database'], ['cache', 'cache'], ['queue', 'messageQueue'],
    ['object-storage', 'objectStorage'], ['event-stream', 'eventStream'],
    ['secret-store', 'secretStore'], ['search-index', 'searchIndex']
  ]);

  function resolve(node) {
    const type = node.attributes?.['context.catalogType'];
    switch (node.kind) {
      case 'application': return applications.get(type) || 'application';
      case 'dataStore': return stores.get(type) || 'dataStore';
      case 'softwareSystem': return stores.get(type) || 'softwareSystem';
      case 'person': case 'dataArtifact': return node.kind;
      default: return 'unknown';
    }
  }

  const presentations = {
    person: ['Person', 'P'],
    softwareSystem: ['Software system', 'Sy'],
    application: ['Application', 'A'],
    webApp: ['Web app', 'W'],
    mobileApp: ['Mobile app', 'M'],
    service: ['Service', 'S'],
    worker: ['Worker', 'Wk'],
    api: ['API', 'AP'],
    function: ['Function', 'Fn'],
    job: ['Job', 'J'],
    gateway: ['Gateway', 'G'],
    scheduler: ['Scheduler', 'Sc'],
    identityProvider: ['Identity provider', 'Id'],
    modelService: ['Inference service', 'AI'],
    database: ['Database', 'DB'],
    cache: ['Cache', 'C'],
    messageQueue: ['Message queue', 'Q'],
    objectStorage: ['Object storage', 'OS'],
    eventStream: ['Event stream', 'Ev'],
    secretStore: ['Secret store', 'Ss'],
    searchIndex: ['Search index', 'Ix'],
    dataArtifact: ['Data artifact', 'Da'],
    dataStore: ['Data store', 'DS'],
    unknown: ['Unknown', '?']
  };
  const presentation = node => presentations[resolve(node)];

  const ns = 'http://www.w3.org/2000/svg';
  const palettes = {
    blue: ['#145ca0', '#90caff'],
    teal: ['#087367', '#74e6ce'],
    purple: ['#6434a4', '#d5b4ff'],
    amber: ['#8d530d', '#ffd28b'],
    gray: ['#515e6d', '#c5d0dc'],
  };

  function svg(parent, tag, attributes) {
    const element = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    parent.append(element);
    return element;
  }

  function renderSymbols(parent, roles, dark) {
    const symbols = document.createDocumentFragment();
    const defs = svg(symbols, 'defs', {});
    const shadow = svg(defs, 'radialGradient', {id: 'c4-finish-contact'});
    svg(shadow, 'stop', {offset: 0, 'stop-color': '#13191d', 'stop-opacity': dark ? .58 : .25});
    svg(shadow, 'stop', {offset: 1, 'stop-color': '#13191d', 'stop-opacity': 0});
    for (const role of new Set(roles)) {
      const [tone, paths] = pictograms[role];
      const color = palettes[tone][dark ? 1 : 0];
      const symbol = svg(symbols, 'g', {id: 'c4-shape-' + role});
      svg(symbol, 'path', {
        d: 'M0 -8 16 -1 0 6 -16 -1Z', fill: color, 'fill-opacity': .15,
        stroke: color, 'stroke-opacity': .6, 'stroke-width': .8,
      });
      const mark = svg(symbol, 'g', {
        transform: 'translate(-15 -36)', fill: 'none', stroke: color,
        'stroke-width': 2.15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      });
      for (const path of paths) svg(mark, 'path', {d: path});
    }
    parent.replaceChildren(symbols);
  }

  return Object.freeze({resolve, presentation, renderSymbols});
})();
