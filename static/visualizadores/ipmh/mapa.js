document.querySelector(".info-btn")?.addEventListener("click", () => {
  infoHpprivconv.showModal();
});

function addDepartamentosLines(map, layerId = "departamentos_2022") {
  map.addSource(layerId, {
    type: "geojson",
    data: "./data/departamentos_2022.geojson",
    generateId: true,
  });

  map.addLayer({
    id: layerId + "_line",
    type: "line",
    source: layerId,
    layout: { visibility: "visible" }, // inicialmente oculta
    paint: {
      "line-color": "#1900ffff",
      "line-width": 2,
    },
  });
}

function mostrarDatos(e) {
  const props = e.features[0]?.properties;
  if (!props) return;

  const hint = document.querySelector("#datos .datos-hint");
  if (hint) hint.hidden = true;

  const depto = document.querySelector("#dato-depto");
  const gobiernoLocal = document.querySelector("#dato-gobierno-local");
  const frac = document.querySelector("#dato-frac");
  const radio = document.querySelector("#dato-radio");
  const hpprivconv = document.querySelector("#dato-hpprivconv");
  const hprivconv = document.querySelector("#dato-hprivconv");
  const htotal = document.querySelector("#dato-htotal");

  if (hpprivconv) {
    const val = props.hpprivconv;
    hpprivconv.textContent =
      val !== undefined && val !== null && val !== ""
        ? `${Number(val).toFixed(2).replace(/\.00$/, "")}%`
        : "—";
  }

  if (hprivconv) hprivconv.textContent = props.hprivconve ?? "—";
  if (htotal) htotal.textContent = props.htotal ?? "—";
  if (depto) depto.textContent = props.nomdepto ?? "—";
  if (gobiernoLocal) gobiernoLocal.textContent = props.nommuni ?? "—";
  if (frac) frac.textContent = props.frac ?? "—";
  if (radio) radio.textContent = props.radio ?? "—";
}

const beforeMap = new maplibregl.Map({
  container: "before", // container id
  style: {
    version: 8,
    sources: {
      argenmap: {
        type: "raster",
        scheme: "tms",
        tiles: [
          "https://wms.ign.gob.ar/geoserver/gwc/service/tms/1.0.0/capabaseargenmap@EPSG%3A3857@png/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
      },
    },
    layers: [
      {
        id: "imagery-tiles",
        type: "raster",
        source: "argenmap",
        minzoom: 1,
        maxzoom: 18,
      },
    ],
  },
  center: [-65.215, -26.915], // starting position [lng, lat]
  zoom: 8, // starting zoom
});

const afterMap = new maplibregl.Map({
  container: "after", // container id
  style: {
    version: 8,
    sources: {
      argenmap: {
        type: "raster",
        scheme: "tms",
        tiles: [
          "https://wms.ign.gob.ar/geoserver/gwc/service/tms/1.0.0/capabaseargenmap@EPSG%3A3857@png/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
      },
    },
    layers: [
      {
        id: "imagery-tiles",
        type: "raster",
        source: "argenmap",
        minzoom: 1,
        maxzoom: 18,
      },
    ],
  },
  center: [-65.215, -26.915], // starting position [lng, lat]
  zoom: 8, // starting zoom
});

const data = {};
let hoveredStateId = null;

//carga las capas
beforeMap.on("load", () => {
  beforeMap.addSource("ipmh_censo_2010", {
    type: "geojson",
    data: `./data/ipmh_censo_2001.geojson`,
    //genera id unico
    generateId: true,
  });

  beforeMap.addLayer({
    id: "ipmh_censo_2010",
    type: "fill",
    source: "ipmh_censo_2010",
    layout: {},
    paint: {
      "fill-color": [
        "step",
        ["get", "hpprivconv"],
        "#f1eef6", // 0–20
        20,
        "#d7b5d8", // 20–40
        40,
        "#df65b0", // 40–60
        60,
        "#dd1c77", // 60–80
        80,
        "#980043", // 80–100
      ],
    },
  });

  beforeMap.addLayer({
    id: "linea-ipmh_censo_2010",
    type: "line",
    source: "ipmh_censo_2010",
    layout: {},
    paint: {
      "line-color": "black",
      "line-width": [
        "case",
        ["boolean", ["feature-state", "hover"], false],
        3,
        0.5,
      ],
    },
  });

  // When a click event occurs on a feature in the states layer, open a popup at the
  // location of the click, with description HTML from its properties.
  beforeMap.on("click", "ipmh_censo_2010", (e) => {
    mostrarDatos(e);
  });

  // Change the cursor to a pointer when the mouse is over the states layer.
  beforeMap.on("mouseenter", "ipmh_censo_2010", () => {
    beforeMap.getCanvas().style.cursor = "pointer";
  });
  // When the user moves their mouse over the state-fill layer, we'll update the
  // feature state for the feature under the mouse.
  beforeMap.on("mousemove", "ipmh_censo_2010", (e) => {
    if (e.features.length > 0) {
      if (hoveredStateId) {
        beforeMap.setFeatureState(
          { source: "ipmh_censo_2010", id: hoveredStateId },
          { hover: false }
        );
      }
      hoveredStateId = e.features[0].id;
      beforeMap.setFeatureState(
        { source: "ipmh_censo_2010", id: hoveredStateId },
        { hover: true }
      );
    }
  });

  // When the mouse leaves the state-fill layer, update the feature state of the
  // previously hovered feature.
  beforeMap.on("mouseleave", "ipmh_censo_2010", () => {
    if (hoveredStateId) {
      beforeMap.setFeatureState(
        { source: "ipmh_censo_2010", id: hoveredStateId },
        { hover: false }
      );
    }
    hoveredStateId = null;
  });
});

afterMap.on("load", () => {
  afterMap.addSource("ipmh_censo_2022", {
    type: "geojson",
    data: `./data/ipmh_censo_2022.geojson`,
    //genera id unico
    generateId: true,
  });

  afterMap.addLayer({
    id: "ipmh_censo_2022",
    type: "fill",
    source: "ipmh_censo_2022",
    layout: {},
    paint: {
      "fill-color": [
        "step",
        ["get", "hpprivconv"],
        "#f1eef6", // 0–20
        20,
        "#d7b5d8", // 20–40
        40,
        "#df65b0", // 40–60
        60,
        "#dd1c77", // 60–80
        80,
        "#980043", // 80–100
      ],
    },
  });

  afterMap.addLayer({
    id: "linea-ipmh_censo_2022",
    type: "line",
    source: "ipmh_censo_2022",
    layout: {},
    paint: {
      "line-color": "black",
      "line-width": [
        "case",
        ["boolean", ["feature-state", "hover"], false],
        3,
        0.5,
      ],
    },
  });

  // When a click event occurs on a feature in the states layer, open a popup at the
  // location of the click, with description HTML from its properties.
  afterMap.on("click", "ipmh_censo_2022", (e) => {
    mostrarDatos(e);
  });

  // Change the cursor to a pointer when the mouse is over the states layer.
  afterMap.on("mouseenter", "ipmh_censo_2022", () => {
    afterMap.getCanvas().style.cursor = "pointer";
  });

  // When the user moves their mouse over the state-fill layer, we'll update the
  // feature state for the feature under the mouse.
  afterMap.on("mousemove", "ipmh_censo_2022", (e) => {
    if (e.features.length > 0) {
      if (hoveredStateId) {
        afterMap.setFeatureState(
          { source: "ipmh_censo_2022", id: hoveredStateId },
          { hover: false }
        );
      }
      hoveredStateId = e.features[0].id;
      afterMap.setFeatureState(
        { source: "ipmh_censo_2022", id: hoveredStateId },
        { hover: true }
      );
    }
  });

  // When the mouse leaves the state-fill layer, update the feature state of the
  // previously hovered feature.
  afterMap.on("mouseleave", "ipmh_censo_2022", () => {
    afterMap.getCanvas().style.cursor = "";

    if (hoveredStateId) {
      afterMap.setFeatureState(
        { source: "ipmh_censo_2022", id: hoveredStateId },
        { hover: false }
      );
    }
    hoveredStateId = null;
  });
});

// Agregar a ambos mapas
beforeMap.on("load", () => addDepartamentosLines(beforeMap));
afterMap.on("load", () => addDepartamentosLines(afterMap));

//container comparador
let container = "#comparison-container";

var map = new maplibregl.Compare(beforeMap, afterMap, container, {
  // mousemove: true,
  // orientation: "vertical",
});

// Filtros (mantiene operador independiente por cada filtro y actualiza en vivo)
const activeFilters = {};

const updateMapFilters = () => {
  const keys = Object.keys(activeFilters);
  const mapLibreFilter =
    keys.length > 0
      ? ["all", ...keys.map((field) => [activeFilters[field].operator, field, activeFilters[field].value])]
      : null;

  if (afterMap.getLayer("ipmh_censo_2022")) {
    afterMap.setFilter("ipmh_censo_2022", mapLibreFilter);
  }
  if (beforeMap.getLayer("ipmh_censo_2010")) {
    beforeMap.setFilter("ipmh_censo_2010", mapLibreFilter);
  }
};

const syncFilter = (group) => {
  switch (group) {
    case "depto": {
      const checked = document.getElementById("depto")?.checked;
      const val = document.getElementById("depto-selector")?.value;
      if (checked) activeFilters.depto = { operator: "==", value: val };
      else delete activeFilters.depto;
      break;
    }
    case "muni": {
      const checked = document.getElementById("muni")?.checked;
      const val = document.getElementById("muni-selector")?.value;
      if (checked) activeFilters.codm = { operator: "==", value: val };
      else delete activeFilters.codm;
      break;
    }
    case "hpprivconv": {
      const checked = document.getElementById("hpprivconv")?.checked;
      const op = document.getElementById("operator-hpprivconv")?.value || "==";
      const val = Number(document.getElementById("range-hpprivconv")?.value);
      if (checked && !Number.isNaN(val)) {
        activeFilters.hpprivconv = { operator: op, value: val };
      } else {
        delete activeFilters.hpprivconv;
      }
      break;
    }
    case "htotal": {
      const checked = document.getElementById("htotal")?.checked;
      const op = document.getElementById("operator-htotal")?.value || "==";
      const val = Number(document.getElementById("range-htotal")?.value);
      if (checked && !Number.isNaN(val)) {
        activeFilters.htotal = { operator: op, value: val };
      } else {
        delete activeFilters.htotal;
      }
      break;
    }
  }
  updateMapFilters();
};

const handleFilterEvent = (e) => {
  const id = e.target.id;
  if (id === "depto" || id === "depto-selector") syncFilter("depto");
  else if (id === "muni" || id === "muni-selector") syncFilter("muni");
  else if (id === "hpprivconv" || id === "operator-hpprivconv" || id === "range-hpprivconv") syncFilter("hpprivconv");
  else if (id === "htotal" || id === "operator-htotal" || id === "range-htotal") syncFilter("htotal");
};

const filtrosEl = document.getElementById("filtros");
filtrosEl.addEventListener("change", handleFilterEvent);
filtrosEl.addEventListener("input", (e) => {
  if (e.target.type === "number") handleFilterEvent(e);
});
