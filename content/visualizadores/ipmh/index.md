+++
date = '2025-12-05T11:57:17-03:00'
draft = false
title = 'IPMH. Privación Convergente'
titulo_largo = 'Privación Convergente · Provincia de Tucumán · 2001 vs 2022'
resumen = 'Comparador cartográfico interactivo del Índice de Privación Material de los Hogares (IPMH - Privación Convergente) por radio censal en la Provincia de Tucumán, entre los censos nacionales 2001 y 2022, con filtros territoriales y por rango de valores.'
image = 'images/ipmhaplicaciones.png'
etiquetas = ['Censo 2001 vs 2022', 'Comparador interactivo']
+++

<script src="https://unpkg.com/maplibre-gl@5.5.0/dist/maplibre-gl.js"></script>
<link href="https://unpkg.com/maplibre-gl@5.5.0/dist/maplibre-gl.css" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/npm/@maplibre/maplibre-gl-compare@0.5.0/dist/maplibre-gl-compare.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@maplibre/maplibre-gl-compare@0.5.0/dist/maplibre-gl-compare.min.css" />
<link rel="stylesheet" href="./style.css" />
<div class="app">
<aside id="filtros" aria-label="Filtros del mapa">
  <dialog id="infoHpprivconv" aria-labelledby="info-dialog-title">
    <header class="dialog-header">
      <h3 id="info-dialog-title">Privación Convergente (IPMH)</h3>
      <form method="dialog">
        <button class="dialog-close" aria-label="Cerrar">&times;</button>
      </form>
    </header>
    <div class="dialog-body">
      <p>La <strong>privación de recursos corrientes</strong> se define como aquellos hogares cuya capacidad económica sea insuficiente para adquirir los bienes y servicios considerados básicos para la subsistencia.</p>
      <p>La <strong>privación de recursos patrimoniales</strong> se define como aquellos hogares que no cuentan con requisitos de habitabilidad básicos tales como aislamiento, durabilidad e higiene.</p>
      <h4>Privación Convergente</h4>
      <p>La <strong>privación de recursos convergente</strong> refiere a los hogares en viviendas particulares que presentan ambos tipos de privación sobre el total de hogares en viviendas particulares de cada radio.</p>
      <p><strong>Cálculo:</strong> cociente entre los hogares en viviendas particulares que presentan privación convergente y el total de hogares en viviendas particulares de cada radio, por cien.</p>
      <p class="dialog-source"><strong>Fuente:</strong> INDEC - Censo Nacional de Población, Hogares y Viviendas 2022. Resultados definitivos.</p>
    </div>
    <form method="dialog" class="dialog-footer">
      <button class="dialog-btn">Entendido</button>
    </form>
  </dialog>
  <h2 class="panel-title">Filtros aplicables</h2>
  <fieldset>
    <legend>
      <span>Departamento</span>
      <label class="checkbox" aria-label="Activar filtro de Departamento">
        <input id="depto" type="checkbox" />
        <span></span>
      </label>
    </legend>
    <div class="filter-controls">
      <label class="visually-hidden" for="depto-selector">Seleccionar departamento</label>
      <select name="selector" id="depto-selector">
        <option value="007">Burruyacú</option>
        <option value="084" selected>Capital</option>
        <option value="021">Chicligasta</option>
        <option value="014">Cruz Alta</option>
        <option value="028">Famaillá</option>
        <option value="035">Graneros</option>
        <option value="042">Juan Bautista Alberdi</option>
        <option value="049">La Cocha</option>
        <option value="056">Leales</option>
        <option value="063">Lules</option>
        <option value="070">Monteros</option>
        <option value="077">Río Chico</option>
        <option value="091">Simoca</option>
        <option value="098">Tafí Del Valle</option>
        <option value="105">Tafí Viejo</option>
        <option value="112">Trancas</option>
        <option value="119">Yerba Buena</option>
      </select>
    </div>
  </fieldset>
  <fieldset>
    <legend>
      <span>Municipio o Comuna</span>
      <label class="checkbox" aria-label="Activar filtro de Municipio o Comuna">
        <input id="muni" type="checkbox" />
        <span></span>
      </label>
    </legend>
    <div class="filter-controls">
      <label class="visually-hidden" for="muni-selector">Seleccionar municipio o comuna</label>
      <select name="selector" id="muni-selector">
        <optgroup label="Municipios">
          <option value="0091">AGUILARES</option>
          <option value="0021">ALDERETES</option>
          <option value="0028">BANDA DEL RIO SALI</option>
          <option value="0070">BELLA VISTA</option>
          <option value="0007">BURRUYACU</option>
          <option value="0035">CONCEPCION</option>
          <option value="0042">FAMAILLA</option>
          <option value="0049">GRANEROS</option>
          <option value="0056">JUAN BAUTISTA ALBERDI</option>
          <option value="0063">LA COCHA</option>
          <option value="0112">LAS TALITAS</option>
          <option value="0084">MONTEROS</option>
          <option value="0014">SAN MIGUEL DE TUCUMAN</option>
          <option value="0077">SAN ISIDRO DE LULES</option>
          <option value="0098">SIMOCA</option>
          <option value="0105">TAFI DEL VALLE</option>
          <option value="0119">TAFI VIEJO</option>
          <option value="0126">TRANCAS</option>
          <option value="0133">YERBA BUENA</option>
        </optgroup>
        <optgroup label="Comunas">
          <option value="8378">ACHERAL</option>
          <option value="8567">AMAICHA DEL VALLE</option>
          <option value="8595">ANCAJULI</option>
          <option value="8497">BUENA VISTA</option>
          <option value="8063">BENJAMIN ARAOZ Y EL TAJAMAR</option>
          <option value="8623">CHOROMORO</option>
          <option value="8392">CAPITAN CACERES</option>
          <option value="8077">COLOMBRES</option>
          <option value="8287">ESQUINA Y MANCOPA</option>
          <option value="8217">ESCABA</option>
          <option value="8602">EL CADILLAL</option>
          <option value="8091">EL BRACHO Y EL CEVILAR</option>
          <option value="8014">EL CHAÑAR</option>
          <option value="8399">EL CERCADO</option>
          <option value="8280">EL MOJON</option>
          <option value="8098">EL NARANJITO</option>
          <option value="8021">EL NARANJO Y EL SUNCHAL</option>
          <option value="8581">EL MOLLAR</option>
          <option value="8042">GARMENDIA</option>
          <option value="8182">GASTONA Y BELICHA</option>
          <option value="8308">LOS GOMEZ</option>
          <option value="8616">LOS NOGALES</option>
          <option value="8112">LAS CEJAS</option>
          <option value="8301">LAS TALAS</option>
          <option value="8119">LOS BULACIO Y LOS VILLAGRA</option>
          <option value="8126">LOS PEREYRA</option>
          <option value="8133">LOS PEREZ</option>
          <option value="8469">LOS SARMIENTO Y LA TIPA</option>
          <option value="8413">LOS SOSA</option>
          <option value="8609">LA ESPERANZA</option>
          <option value="8056">LA RAMADA Y LA CRUZ</option>
          <option value="8105">LA FLORIDA Y LUISIANA</option>
          <option value="8189">LA TRINIDAD</option>
          <option value="8070">VILLA PADRE MONTI</option>
          <option value="8350">VILLA DE LEALES</option>
          <option value="8553">VILLA CHICLIGASTA</option>
          <option value="8455">VILLA QUINTEROS</option>
          <option value="8224">VILLA BELGRANO</option>
          <option value="8273">AGUA DULCE Y LA SOLEDAD</option>
          <option value="8007">7 DE ABRIL</option>
          <option value="8322">MANUEL GARCIA FERNANDEZ</option>
          <option value="8511">MANUELA PEDRAZA</option>
          <option value="8518">MONTEAGUDO</option>
          <option value="8476">MONTE BELLO</option>
          <option value="8161">ALPACHIRI Y EL MOLINO</option>
          <option value="8168">ALTO VERDE Y LOS GUCHEA</option>
          <option value="8210">TACO RALO</option>
          <option value="8637">TAPIA</option>
          <option value="8245">RUMI PUNCO</option>
          <option value="8588">RACO</option>
          <option value="8294">ESTACION ARAOZ Y TACANAS</option>
          <option value="8336">RIO COLORADO</option>
          <option value="8532">RIO CHICO Y NUEVA TRINIDAD</option>
          <option value="8420">RIO SECO</option>
          <option value="8343">SANTA ROSA DE LEALES Y LAGUNA BLANCA</option>
          <option value="8483">SANTA ANA</option>
          <option value="8427">SANTA LUCIA</option>
          <option value="8546">SANTA CRUZ Y LA TUNA</option>
          <option value="8364">SAN FELIPE Y SANTA BARBARA</option>
          <option value="8154">SAN ANDRES</option>
          <option value="8252">SAN IGNACIO</option>
          <option value="8259">SAN JOSE DE LA COCHA</option>
          <option value="8371">SAN PABLO Y VILLA NOUGUES</option>
          <option value="8630">SAN PEDRO DE COLALAO</option>
          <option value="8539">SAN PEDRO Y SAN ANTONIO</option>
          <option value="8651">SAN JAVIER</option>
          <option value="8448">TENIENTE BERDINA</option>
          <option value="8560">YERBA BUENA (Simoca)</option>
          <option value="8266">YANIMA Y EL CORRALITO</option>
        </optgroup>
        <optgroup label="Otros">
          <option value="0000">SIN JURISDICCION</option>
        </optgroup>
      </select>
    </div>
  </fieldset>
  <fieldset>
    <legend>
      <span>Cantidad de hogares</span>
      <label class="checkbox" aria-label="Activar filtro de Cantidad de hogares">
        <input id="htotal" type="checkbox" />
        <span></span>
      </label>
    </legend>
    <div class="filter-controls filter-controls-numeric">
      <label class="visually-hidden" for="operator-htotal">Operador</label>
      <select name="operator" id="operator-htotal">
        <option value=">=">&ge;</option>
        <option value="==" selected>=</option>
        <option value="<=">&le;</option>
      </select>
      <label class="visually-hidden" for="range-htotal">Valor de hogares</label>
      <input type="number" id="range-htotal" name="range" value="10" min="1" />
    </div>
  </fieldset>
  <fieldset>
    <legend>
      <span class="legend-with-info">
        <span>Privación Convergente %</span>
        <button type="button" class="info-btn" data-info="hpprivconv" aria-label="Ver definición de Privación Convergente" title="¿Qué es la Privación Convergente?">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
            <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
          </svg>
        </button>
      </span>
      <label class="checkbox" aria-label="Activar filtro de Privación Convergente">
        <input id="hpprivconv" type="checkbox" />
        <span></span>
      </label>
    </legend>
    <div class="filter-controls filter-controls-numeric">
      <label class="visually-hidden" for="operator-hpprivconv">Operador</label>
      <select name="operator" id="operator-hpprivconv">
        <option value=">=">&ge;</option>
        <option value="==" selected>=</option>
        <option value="<=">&le;</option>
      </select>
      <label class="visually-hidden" for="range-hpprivconv">Porcentaje</label>
      <input type="number" id="range-hpprivconv" name="range" value="10" min="0" max="100" />
    </div>
  </fieldset>
</aside>
<div class="compare-stage">
  <span class="compare-badge compare-badge-before" aria-hidden="true">Censo 2001</span>
  <span class="compare-badge compare-badge-after" aria-hidden="true">Censo 2022</span>
  <div id="comparison-container">
    <div id="before" class="map"></div>
    <div id="after" class="map"></div>
  </div>
</div>
<aside class="app-sidebar-right" aria-label="Datos y leyenda">
  <section id="datos">
    <h2 class="panel-title">Datos del radio seleccionado</h2>
    <p class="datos-hint">Hacé clic en un radio censal del mapa para consultar sus indicadores.</p>
    <div class="cards">
      <div class="card highlight">
        <span class="icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
            <path d="M11 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h1V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7h1z"/>
          </svg>
        </span>
        <div>
          <small>Privación Convergente (%)</small>
          <b id="dato-hpprivconv">&mdash;</b>
        </div>
      </div>
      <div class="card">
        <span class="icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"/>
          </svg>
        </span>
        <div>
          <small>Total de hogares</small>
          <b id="dato-htotal">&mdash;</b>
        </div>
      </div>
      <div class="card">
        <span class="icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
          </svg>
        </span>
        <div>
          <small>Hogares con privación convergente</small>
          <b id="dato-hprivconv">&mdash;</b>
        </div>
      </div>
      <div class="card">
        <span class="icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
          </svg>
        </span>
        <div>
          <small>Departamento / Gobierno Local</small>
          <b><span id="dato-depto">&mdash;</span> / <span id="dato-gobierno-local">&mdash;</span></b>
        </div>
      </div>
    </div>
  </section>
  <section id="state-legend" class="legend">
    <h4>Privación Convergente (%)</h4>
    <div class="legend-items">
      <div><span style="background-color: #f1eef6"></span>0% – 20%</div>
      <div><span style="background-color: #d7b5d8"></span>20% – 40%</div>
      <div><span style="background-color: #df65b0"></span>40% – 60%</div>
      <div><span style="background-color: #dd1c77"></span>60% – 80%</div>
      <div><span style="background-color: #980043"></span>80% – 100%</div>
    </div>
  </section>
</aside>
</div>
<script src="./mapa.js"></script>
