// Enable only SKUs already provisioned in CollabHub's private OGC_STORE_CATALOG.
// Prices and fulfillment are always resolved on the server.
const ogcPilotSkus = new Set([]);

function addOgcOption(container, item) {
  if (item.active === false || !ogcPilotSkus.has(item.id)) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'donate';
  button.style.marginTop = '0.75rem';
  button.textContent = item.id === 'donate' ? 'Donate with OGC' : 'Review OGC price';
  button.addEventListener('click', event => {
    event.stopPropagation();
    location.assign('https://collab.buildly.io/marketplace/ogc/store/' + encodeURIComponent(item.id) + '/');
  });
  container.appendChild(button);
}

addOgcOption(document.getElementById('ogc-pilot'), {id: 'donate'});
