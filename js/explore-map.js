/* explore-map.js: Feature 2, the map filter.
   One marker per city (or per campus area), placed at the median latitude and longitude of its
   sales (site_data/sales.json, made by scripts/build_site_data.py). The marker's size follows the
   number of sales under the current filters. Clicking a marker filters Explore to that place;
   clicking it again clears the location. Markers do not depend on the background tiles. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, Explore = App.explore;
  // Esri's gray canvas basemaps need no key. Each theme has a base layer and a layer of place names.
  var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
  var TILES = {
    light: [ESRI + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", ESRI + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}"],
    dark: [ESRI + "World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", ESRI + "World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"]
  };
  var ATTRIBUTION = 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>. Sources: Esri, HERE, Garmin, ' +
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, and the GIS user community';

  var map = null, layer = null, layerTheme = null, markers = [], markersMode = null;
  Explore.mapMode = "city";   // which markers are shown: "city" or "campus"
  Explore.setMapMode = function (mode) {
    Explore.mapMode = mode === "campus" ? "campus" : "city";
    // A selected place of the other kind would have no marker, so it is cleared.
    if (Explore.state.loc && Explore.state.loc.type !== Explore.mapMode) Explore.set({ loc: null });
    else { Explore.render(); App.stateChanged(); }
  };

  App.onReady(function () {
    if (typeof L === "undefined") {
      $("ex-map").hidden = true;
      $("ex-map-note").textContent = "The map library could not be loaded, so the map is not shown. The location list above does the same job.";
      return;
    }
    map = L.map("ex-map", { scrollWheelZoom: false, minZoom: 3, maxZoom: 13 });
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    var pts = App.ds.cityPoints.map(function (p) { return [p.lat, p.lon]; });
    Explore.mapHome = function () { map.fitBounds(pts, { padding: [28, 28] }); };
    Explore.mapHome();
    ["city", "campus"].forEach(function (mode) {
      $("ex-map-" + mode).addEventListener("change", function () { if (this.checked) Explore.setMapMode(mode); });
    });
    $("ex-map-all").addEventListener("click", function () { Explore.set({ loc: null }); Explore.mapHome(); });
  });

  function buildMarkers(mode) {
    markers.forEach(function (m) { m.marker.remove(); });
    var pts = mode === "city" ? App.ds.cityPoints : App.ds.campusPoints;
    markers = pts.map(function (p, code) {
      var loc = { type: mode, code: code };
      var marker = L.marker([p.lat, p.lon], {
        icon: L.divIcon({ className: "map-marker", html: '<span class="map-dot"></span>', iconSize: [48, 48], iconAnchor: [24, 24] }),
        keyboard: true, title: p.name, alt: p.name
      }).addTo(map);
      marker.bindTooltip("", { direction: "top", offset: [0, -8] });
      // A click, or Enter while the marker has the keyboard focus, selects the place. A second one clears it.
      marker.on("click", function () {
        Explore.set({ loc: Explore.sameLoc(Explore.state.loc, loc) ? null : loc });
      });
      return { marker: marker, loc: loc, name: p.name };
    });
    markersMode = mode;
  }

  Explore.addPart(function () {
    if (!map) return;
    var s = Explore.state;
    // Choosing a place in the list switches the markers to that kind of place.
    if (s.loc && s.loc.type !== Explore.mapMode) Explore.mapMode = s.loc.type;
    var mode = Explore.mapMode;
    $("ex-map-" + mode).checked = true;

    // Background tiles follow the light or dark theme. If they fail to load, the markers still work.
    var theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    if (theme !== layerTheme) {
      if (layer) layer.remove();
      layer = L.layerGroup(TILES[theme].map(function (url, i) {
        return L.tileLayer(url, { attribution: i === 0 ? ATTRIBUTION : "", maxNativeZoom: 16, maxZoom: 19 });
      })).addTo(map);
      layerTheme = theme;
    }
    if (mode !== markersMode) buildMarkers(mode);
    map.invalidateSize();

    var counts = Compute.locationCounts(App.ds, s, mode);
    var most = Math.max.apply(null, counts);
    var small = $("ex-map").clientWidth < 520;   // smaller markers on a phone, where they sit closer together
    markers.forEach(function (m) {
      var n = counts[m.loc.code], selected = Explore.sameLoc(s.loc, m.loc);
      var size = n ? Math.round(small ? 9 + 17 * Math.sqrt(n / most) : 12 + 30 * Math.sqrt(n / most)) : 8;
      var el = m.marker.getElement();
      el.style.setProperty("--dot", size + "px");
      el.classList.toggle("is-selected", selected);
      el.classList.toggle("is-empty", n === 0);
      el.setAttribute("role", "button");
      el.setAttribute("aria-pressed", selected ? "true" : "false");
      el.setAttribute("aria-label", m.name + ", " + fmt.sales(n) + (selected ? ", selected. Press Enter to clear." : ". Press Enter to filter to this place."));
      el.removeAttribute("title");
      m.marker.setTooltipContent("<b>" + App.esc(m.name) + "</b><br>" + fmt.sales(n) + (selected ? "<br>Selected. Click to clear." : ""));
      // Small markers sit above large ones so that both can be clicked; the selected one is on top.
      m.marker.setZIndexOffset(selected ? 2000 : 1000 - size * 10);
    });
    $("ex-map-all").disabled = !s.loc;
    $("ex-map-note").textContent = (s.loc ? "Showing " + Explore.locName(s.loc) + ". Select its marker again, or “All locations”, to clear. "
      : "Select a marker to filter everything in this section to that place. ") +
      "A marker's size shows its number of sales under the other filters. Each marker sits at the median latitude and longitude of its sales.";
  });
})();
