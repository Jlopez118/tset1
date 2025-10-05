document.addEventListener("DOMContentLoaded", () => {
  const viewer = OpenSeadragon({
    id: "openseadragon1",
    prefixUrl: "https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.1.0/images/",
    tileSources: `/static/images/${imageName}.dzi`,
    showNavigator: true,
    navigatorPosition: "BOTTOM_RIGHT",
    showFullPageControl: false,
    showHomeControl: true,
    showZoomControl: true,
    minZoomLevel: 0.5,
    defaultZoomLevel: 1
  });

  const infoBox = document.getElementById("info-box");
  const infoTitle = document.getElementById("info-title");
  const infoText = document.getElementById("info-text");
  const closeInfo = document.getElementById("close-info");
  const menuCards = document.getElementById("menu-cards");

  closeInfo.addEventListener("click", () => infoBox.classList.add("hidden"));

  fetch(`/static/data/pois_${imageName}.json`)
    .then(res => res.json())
    .then(pois => {
      pois.forEach(poi => {
        const marker = document.createElement("div");
        marker.className = "poi-marker";
        viewer.addOverlay({
          element: marker,
          location: new OpenSeadragon.Point(poi.x, poi.y),
          placement: OpenSeadragon.Placement.CENTER
        });

        marker.addEventListener("click", () => {
          infoTitle.textContent = poi.title;
          infoText.textContent = poi.description;
          infoBox.classList.remove("hidden");
          viewer.viewport.panTo(new OpenSeadragon.Point(poi.x, poi.y));
          viewer.viewport.zoomTo(poi.zoom || 5);
        });

        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${poi.title}</h3><p>${poi.short || ""}</p>`;
        card.addEventListener("click", () => {
          viewer.viewport.panTo(new OpenSeadragon.Point(poi.x, poi.y));
          viewer.viewport.zoomTo(poi.zoom || 5);
          infoTitle.textContent = poi.title;
          infoText.textContent = poi.description;
          infoBox.classList.remove("hidden");
        });

        menuCards.appendChild(card);
      });
    })
    .catch(err => console.error("Error cargando POIs:", err));
});