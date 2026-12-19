// ============================================================
// contenido.js — se actualiza este archivo sin tocar index.html
// Última actualización: 19/12/2026 · KiCad 10
// ============================================================

// ---------- TEORÍA BASE (lo ya visto, por tema) ----------
const THEORY_BASE = [
  {
    id: 'tb1', tag: 'Módulo 1', title: 'KiCad: proyecto, esquemático y atajos',
    summary: 'Archivos, grilla, símbolos de alimentación y ERC.',
    blocks: [
      { h: 'Archivos del proyecto', items: [
        '<code>.kicad_pro</code> proyecto · <code>.kicad_sch</code> esquemático · <code>.kicad_pcb</code> placa · <code>.kicad_sym</code> símbolos · <code>.kicad_mod</code> huellas (carpeta <code>.pretty</code>).',
        'Un proyecto tiene <b>una hoja raíz</b>; la placa se actualiza desde esa raíz (<code>F8</code>). Las prácticas van en un proyecto aparte.'] },
      { h: 'Esquemático vs. PCB', items: [
        'El esquemático es conexión lógica; las medidas reales en mm aparecen en el editor de placas.',
        'Grilla del esquemático: <b>50 mils</b> (1,27 mm), para que los cables caigan exactamente sobre los pines.'] },
      { h: 'Atajos', items: [
        '<code>A</code> símbolo · <code>P</code> alimentación · <code>W</code> cable · <code>L</code> etiqueta · <code>M</code> mover · <code>G</code> arrastrar · <code>R</code> rotar · <code>E</code> editar · <code>Q</code> No Connect · <code>Esc</code> cancelar (dos veces vuelve a la herramienta de selección).'] },
      { h: 'Redes y alimentación', items: [
        'Una <b>red (net)</b> es todo lo que está unido por cable: mismo potencial. Un cable une, un componente separa.',
        'Los símbolos <code>+5V</code> y <code>GND</code> solo le ponen nombre a una red; los que se llaman igual quedan conectados.'] },
      { h: 'ERC y banderas', items: [
        'El <b>ERC</b> revisa coherencia eléctrica (pines abiertos, cortos, redes sin fuente). No verifica que el circuito funcione.',
        '<b>PWR_FLAG</b>: los pines de <code>+5V</code>/<code>GND</code> son entradas de alimentación y el ERC exige una salida; los pines de un conector son pasivos. La bandera hace de fuente ficticia. No va a la BOM ni al PCB.',
        '<b>No Connect</b> marca un pin que no se usa. La <b>directiva de clase de red</b> asigna reglas de ruteo (habla con el PCB, no con el ERC).'] }
    ]
  },
  {
    id: 'tb2', tag: 'Módulo 1', title: 'Símbolo, huella y librerías',
    summary: 'Las 5 partes de una huella y cómo leer un tamaño.',
    blocks: [
      { h: 'Símbolo vs. huella', items: [
        'Símbolo = dibujo lógico. Huella (footprint) = pads físicos en mm. Cada símbolo necesita una huella antes de pasar al PCB.',
        '<code>Pin</code> es macho y <code>Socket</code> es hembra: eléctricamente igual, la huella cambia.'] },
      { h: 'Partes de una huella', items: [
        '<b>Pads</b> (<code>F.Cu</code>, con <code>F.Mask</code> y <code>F.Paste</code>) · <b>Serigrafía</b> (<code>F.SilkS</code>) · <b>Courtyard</b> (<code>F.CrtYd</code>, espacio reservado) · <b>Origen</b> · <b>Modelo 3D</b> (<code>.step</code>).',
        'El pad es un poco más grande que la pata para que la soldadura agarre.'] },
      { h: 'Tamaños 0603 / 0805', items: [
        'Son centésimas de pulgada: 0603 = 0,06" × 0,03" ≈ 1,6 × 0,8 mm (por eso KiCad escribe <code>1608Metric</code>).',
        'Un 0603 imperial <b>no</b> es un 0603 métrico. Ante la duda, medir en mm en el datasheet.'] }
    ]
  },
  {
    id: 'tb3', tag: 'Módulo 1 · 2', title: 'BOM, LCSC y elección de piezas',
    summary: 'Qué es la BOM y cómo verificar una pieza.',
    blocks: [
      { h: 'Conceptos', items: [
        '<b>BOM</b>: lista de todo lo que lleva la placa. Sirve para comprar, para ensamblar, para costear y para entregar al cliente.',
        '<b>LCSC</b>: tienda de componentes asociada a JLCPCB. Cada pieza tiene un código <code>C…</code>.',
        '<b>Basic / Extended</b> (clasificación de JLCPCB): Basic no tiene recargo; Extended cobra un recargo por cada tipo distinto (verificar el monto vigente).',
        '<b>MPN</b>: código del fabricante, con sufijo completo. Identifica la pieza sin ambigüedad.'] },
      { h: 'Cómo verificar una pieza', items: [
        'Abrir la ficha y confirmar que el MPN coincide con el código LCSC, anotar stock y precio, y descargar el datasheet.',
        'Desconfiar de nombres parecidos: existen módulos de otros fabricantes con nombre casi idéntico y otro código.'] },
      { h: 'Caso: ESP32-WROOM-32E', items: [
        'MPN <code>ESP32-WROOM-32E-N4</code> (Espressif) · LCSC <code>C701341</code> · 18,0 × 25,5 × 3,1 mm · figura como Extended. <b>Stock: verificar en vivo.</b>',
        'Sufijos: N4/N8/N16 = 4/8/16 MB de flash; H4 = 4 MB con rango de temperatura hasta 105 °C.'] },
      { h: 'Piezas de la placa', items: [
        'ESP32 (cerebro) · buck 12/24 V → 3,3 V · USB-C + chip USB-UART (CP2102N o CH340C) · transceptor RS485 (MAX3485 o SP3485) · Schottky (polaridad inversa), PTC (sobrecorriente), TVS (picos).'] }
    ]
  },
  {
    id: 'tb4', tag: 'Módulo 4', title: 'Fabricación y cotización',
    summary: 'Campos del formulario, mínimo de piezas y Gerber.',
    blocks: [
      { h: 'Campos de una cotización', items: [
        '<b>Dimensión</b> (sale del contorno en <code>Edge.Cuts</code>) · <b>Cantidad</b> · <b>Panelizado</b> (para producción) · <b>Capas</b> · <b>Material</b> (FR4 estándar; metalcore disipa calor) · <b>Espesor</b> (1,6 mm estándar) · <b>Máscara</b> (estética) · <b>Serigrafía</b> (<code>F.SilkS</code>) · <b>Terminación</b> (HASL con plomo, OSP sin plomo).'] },
      { h: 'Lo que observamos', items: [
        'El cotizador de JLCPCB ofrece 4 capas y un mínimo de 5 placas. El formulario de la fábrica argentina vista solo mostraba 1 y 2 capas (a confirmar con ellos).',
        'La cotización real pide el <b>Gerber</b>, que sale de una placa terminada. Antes de eso solo se puede estimar.',
        'El precio de la cotización no es el costo final: faltan envío, impuestos de importación y ensamblado.'] },
      { h: 'Elegir fábrica', items: [
        'Se elige <b>antes de rutear</b>: sus límites (ancho de pista, separación, taladro, capas) se cargan en KiCad como reglas.',
        'Preguntar: capas, pista/separación mínimas, taladro mínimo, plazo, precio, formato de archivos y si ensamblan.'] }
    ]
  },
  {
    id: 'tb5', tag: 'General', title: 'Normas IPC y requisitos del cliente',
    summary: 'Qué norma aplica en cada etapa y qué preguntar.',
    blocks: [
      { h: 'Normas IPC', items: [
        '<b>Diseño (vos):</b> IPC-2221 (separaciones, anchos), IPC-7351 (huellas), IPC-2152 (corriente por pista).',
        '<b>Fabricación:</b> IPC-6012, IPC-A-600. <b>Ensamblado:</b> IPC-A-610.',
        'No hace falta comprarlas ahora: la calculadora de KiCad (ancho de pista, separación) y los datasheets cubren lo diario. Se consiguen si el cliente las exige.',
        'La <b>clase de producto</b> (1, 2 o 3) la define el cliente: preguntarla y dejarla por escrito.'] },
      { h: 'Levantamiento de requisitos', items: [
        'Tensión y corriente de alimentación · qué se conecta y con qué señales · ambiente (temperatura, humedad, ruido) · tamaño y montaje · normas o clase exigidas.',
        '<b>Nodo</b>: un punto dentro de una red. Tu placa es un nodo genérico (WiFi/BT + RS485).'] }
    ]
  }
];

// ---------- GUÍA DE LANZAMIENTO DE UNA PLACA ----------
// Etapas 1-3 salen de lo visto. Las siguientes son el esqueleto del plan y se completan al llegar.
const LAUNCH_GUIDE = [
  {
    id: 'lg1', tag: 'Etapa 1', title: 'Requisitos con el cliente',
    summary: 'Antes de abrir KiCad.',
    items: [
      { id: 'g1_1', text: 'Tensión de alimentación y corriente consumida (incluir picos)' },
      { id: 'g1_2', text: 'Qué sensores o equipos se conectan y tipo de señal' },
      { id: 'g1_3', text: 'Ambiente: temperatura, humedad, vibración, ruido eléctrico' },
      { id: 'g1_4', text: 'Tamaño máximo y forma de montaje (contorno, agujeros, conectores)' },
      { id: 'g1_5', text: 'Clase de producto y normas exigidas, por escrito' },
      { id: 'g1_6', text: 'Alcance exacto: qué incluye y qué no el trabajo' }
    ]
  },
  {
    id: 'lg2', tag: 'Etapa 2', title: 'Piezas y BOM preliminar',
    summary: 'Lista de candidatos verificados.',
    items: [
      { id: 'g2_1', text: 'Lista de piezas por función (cerebro, fuente, comunicaciones, protecciones)' },
      { id: 'g2_2', text: 'Por pieza: MPN completo, código LCSC, Basic/Extended, stock y precio' },
      { id: 'g2_3', text: 'Confirmar que el MPN coincide con el código (evitar clones y sufijos equivocados)' },
      { id: 'g2_4', text: 'Descargar el datasheet de cada pieza' }
    ]
  },
  {
    id: 'lg3', tag: 'Etapa 3', title: 'Fábrica y reglas de diseño',
    summary: 'Se decide antes de rutear.',
    items: [
      { id: 'g3_1', text: 'Confirmar que la fábrica hace las capas necesarias' },
      { id: 'g3_2', text: 'Anotar pista/separación mínimas, taladro y vía mínimos' },
      { id: 'g3_3', text: 'Consultar plazo, precio, envío e impuestos con la misma cantidad en todas' },
      { id: 'g3_4', text: 'Cargar esas reglas en KiCad (Net Classes y reglas de diseño)' }
    ]
  },
  {
    id: 'lg4', tag: 'Etapa 4 · esqueleto', title: 'Librerías y esquemático',
    summary: 'Se completa al llegar a esta etapa.',
    items: [
      { id: 'g4_1', text: 'Símbolos y huellas creados o verificados contra el datasheet' },
      { id: 'g4_2', text: 'Esquemático por hojas, con MPN y código LCSC cargados' },
      { id: 'g4_3', text: 'ERC sin errores y sin ignorar ninguno a la fuerza' }
    ]
  },
  {
    id: 'lg5', tag: 'Etapa 5 · esqueleto', title: 'Layout y verificación',
    summary: 'Se completa al llegar a esta etapa.',
    items: [
      { id: 'g5_1', text: 'Contorno, stackup, placement y ruteo' },
      { id: 'g5_2', text: 'DRC en cero' },
      { id: 'g5_3', text: 'Revisión externa antes de fabricar' }
    ]
  },
  {
    id: 'lg6', tag: 'Etapa 6 · esqueleto', title: 'Exportación y pedido',
    summary: 'Se completa al llegar a esta etapa.',
    items: [
      { id: 'g6_1', text: 'Gerber, taladros, BOM y CPL; revisar en el visor de Gerber' },
      { id: 'g6_2', text: 'Revisar rotaciones SMD y piezas sin stock' },
      { id: 'g6_3', text: 'Cotización real y pedido' }
    ]
  }
];
