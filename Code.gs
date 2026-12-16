/** CN_app · Conciencia Nutritiva · Code.gs
 *  Aprendizaje de alimentación basada en plantas y de bajo impacto ambiental.
 *  Primero ejecutá configurarInicial_() (ver instrucciones). */

const NOMBRE_PLANILLA = 'CN_app';
const MIN_REFLEXION = 40;
const HOJAS = {
  Usuarios: ['id', 'usuario', 'nombre', 'rol', 'hash', 'sal', 'activo', 'intentos_fallidos', 'bloqueado_hasta', 'fecha_alta'],
  Niveles: ['id_nivel', 'orden', 'nombre', 'descripcion', 'puntos_requeridos', 'activo'],
  Ejercicios: ['id_ejercicio', 'id_nivel', 'orden', 'tipo', 'formato', 'titulo', 'consigna', 'opciones', 'respuesta_correcta', 'explicacion', 'puntos', 'activo'],
  Respuestas: ['id', 'id_usuario', 'id_ejercicio', 'respuesta', 'correcta', 'puntos_obtenidos', 'fecha'],
  RegistroCompras: ['id', 'id_usuario', 'id_ejercicio', 'productor', 'localidad', 'contacto_o_donde_compra', 'practicas_agroecologicas', 'alimento', 'unidad', 'precio_agroecologico', 'precio_convencional', 'comentarios', 'fecha']
};
const COLUMNAS_TEXTO = ['id', 'id_usuario', 'id_ejercicio', 'id_nivel', 'usuario', 'hash', 'sal', 'bloqueado_hasta', 'fecha_alta', 'fecha', 'opciones', 'respuesta', 'respuesta_correcta'];
const NOMBRES_GRUPOS = { verduras: 'verduras y frutas', hidrato: 'hidrato de carbono', proteina: 'proteína', grasa: 'grasa saludable', complemento: 'complemento nutricional' };

/* ───────── Seeds (se cargan solos en configurarInicial_) ───────── */
const NIVELES_ = [
  ['N1', 1, 'Descubro', 'Conocé el plato saludable, los colores y las legumbres.', 0],
  ['N2', 2, 'Armo mi plato', 'Aprendé la regla de los cinco grupos y armá tus comidas.', 45],
  ['N3', 3, 'Compro con conciencia', 'Dónde y cómo comprar, y tu misión con un productor local.', 110],
  ['N4', 4, 'Me organizo', 'Planificá, conservá y congelá para no desperdiciar.', 175],
  ['N5', 5, 'Como con atención', 'Comer despacio y sin pantallas también es alimentarse bien.', 210],
  ['N6', 6, 'Con lo que hay', 'Armá menús con lo que tenés en la alacena y la heladera.', 240]
];
const AL_ = 'Alimentaria-nutricional', AM_ = 'Ambiental', OM_ = 'Opción múltiple', VF_ = 'Verdadero-falso', RE_ = 'Reflexión', AR_ = 'Armar comida';
const EJERCICIOS_ = [
  // [id, nivel, orden, tipo, formato, titulo, consigna, opciones, correcta, explicacion, puntos]
  ['E101', 'N1', 1, AL_, VF_, 'La mitad del plato', 'Frutas y verduras deben ocupar la mitad del plato en cada comida.', '', 1, 'Es la parte "innegociable": 1/2 plato de vitaminas y minerales en cada comida.', 5],
  ['E102', 'N1', 2, AM_, OM_, 'Proteína sustentable', '¿Qué proteína es la más económica y sustentable de todas?', 'Las legumbres|La carne vacuna|El pescado de criadero', 1, 'Las legumbres aportan proteínas, fibra, hierro, zinc y magnesio, y ocupan 1/4 del plato.', 10],
  ['E103', 'N1', 3, AL_, OM_, 'Color y salud', '¿Qué color de frutas y verduras aporta betacaroteno y ayuda a la visión y a la piel?', 'Naranja|Blanco|Verde', 1, 'Zanahoria, zapallo o mandarina: el naranja es rico en betacaroteno y vitaminas A, B y C.', 10],
  ['E104', 'N1', 4, AL_, VF_, 'Con cáscara', 'Comer frutas y hortalizas con su cáscara aporta más fibra y más saciedad.', '', 1, 'Mejor aún si son de huerta doméstica o agroecológicas.', 5],
  ['E105', 'N1', 5, AM_, OM_, 'Biodiversidad en el plato', '¿Por qué conviene sumar muchos colores al plato?', 'Cada color aporta vitaminas y minerales distintos, y la biodiversidad también cuida al planeta|Solo por estética|Porque los colores reemplazan a las proteínas', 1, 'La variedad de colores es nutrición y biodiversidad al mismo tiempo.', 10],
  ['E106', 'N1', 6, AL_, RE_, 'Mi plato de hoy', 'Pensá en lo que comiste hoy. ¿Qué verduras, frutas o legumbres podrías sumar la próxima vez que cocines?', '', '', 'Escribirlo es el primer paso para cambiarlo.', 15],
  ['E201', 'N2', 1, AL_, OM_, 'La regla de los cinco grupos', 'Para pensar un almuerzo o una cena nutritiva, ¿qué debe haber?', 'Al menos un alimento de cada columna: vitaminas y minerales, hidrato, proteína, grasa y complemento|Solo verduras|Solo proteínas', 1, 'Vitaminas y minerales + hidrato + proteína + grasa + complemento.', 10],
  ['E202', 'N2', 2, AL_, VF_, 'Las colaciones', 'Las colaciones son comidas de uno o dos grupos, por ejemplo una fruta o un puñado de frutos secos.', '', 1, 'No hace falta armar el plato completo en las colaciones.', 5],
  ['E203', 'N2', 3, AL_, VF_, 'Desayunos y meriendas', 'En desayunos y meriendas las cantidades dependen del hambre que tengas y no necesitan respetar las proporciones del plato.', '', 1, 'Esa es la esencia de la alimentación consciente.', 5],
  ['E204', 'N2', 4, AL_, AR_, 'Mi almuerzo', 'Armá un almuerzo con un alimento de cada grupo: 1/2 plato de verduras y frutas, 1/4 de proteína, 1/4 de hidrato, más una grasa saludable y un complemento.', '', '', 'Tu almuerzo ya cumple la regla de los cinco grupos.', 20],
  ['E205', 'N2', 5, AL_, AR_, 'Mi cena', 'Ahora armá una cena con los cinco grupos. Probá con alimentos de estación.', '', '', 'Variar es parte de comer bien.', 20],
  ['E206', 'N2', 6, AL_, AR_, 'Mi merienda', 'Armá una merienda con los cinco grupos. Por ejemplo: licuado de fruta con avena, semillas y levadura nutricional.', '', '', 'Las meriendas también pueden ser nutritivas y simples.', 20],
  ['E301', 'N3', 1, AM_, OM_, 'Ferias y mercados', '¿Qué ventaja tienen las ferias y mercados?', 'Venta directa de manos del productor, con frutas y hortalizas de estación de mejor calidad|Solo venden productos importados|Siempre son más caros', 1, 'Comprar directo apoya la economía local y reduce intermediarios.', 10],
  ['E302', 'N3', 2, AM_, OM_, 'Compras a granel', '¿Qué permite comprar a granel en una dietética?', 'Llevar cantidades más precisas y usar tus propios frascos y bolsas|Pagar más por lo mismo|Comprar solo paquetes cerrados', 1, 'Menos envases y menos desperdicio.', 10],
  ['E303', 'N3', 3, AM_, OM_, 'Ultraprocesados', 'Según la guía, ¿cada cuánto conviene consumir productos ultraprocesados?', 'Ocasionalmente, 1 vez cada 15 días aprox.|Todos los días|En todas las comidas', 1, 'Tienen bajo valor nutricional y alto impacto ambiental.', 10],
  ['E304', 'N3', 4, AM_, VF_, 'Planificar la compra', 'Planificar las compras ayuda a no tirar comida ni plata.', '', 1, 'La lista de compras evita comprar de más.', 5],
  ['E305', 'N3', 5, AL_, VF_, 'Orden de compra', 'Conviene comprar primero los refrigerados y congelados.', '', 2, 'El orden sugerido es: no perecederos, frescos y, al final, refrigerados o congelados.', 5],
  ['E306', 'N3', 6, AM_, 'Misión de compra', 'Misión: conocé a un productor local', 'Mapeá un productor local agroecológico de tu zona (feria, emprendimiento o huerta). Comprale algunos alimentos y comparalos con los convencionales en precio, calidad y origen. Después, contanos qué encontraste.', '', '', 'Comprar de cerca acorta la cadena y apoya a quienes cuidan la tierra.', 40],
  ['E401', 'N4', 1, AL_, OM_, 'Batch cooking', '¿Qué es el batch cooking?', 'Guardar cada alimento cocido por separado y armar el menú al momento de comer|Guardar comidas ya armadas|Comer siempre fuera de casa', 1, 'En el meal prep, en cambio, se guardan las comidas ya preparadas.', 10],
  ['E402', 'N4', 2, AM_, OM_, 'Qué no congelar', '¿Cuál de estos alimentos no conviene congelar?', 'Lechuga y rúcula|Legumbres cocidas|Hamburguesas ya cocidas', 1, 'Tampoco papa, tomate, pepino, apio, huevos, leche, yogur ni crema.', 10],
  ['E403', 'N4', 3, AM_, VF_, 'Descongelar', 'Un alimento ya descongelado puede volver a congelarse sin problema.', '', 2, 'Nunca vuelvas a congelar un alimento descongelado.', 5],
  ['E404', 'N4', 4, AM_, VF_, 'Guardar enteros', 'Conviene guardar frutas y verduras enteras, sin pelar ni cortar.', '', 1, 'Así se pierden menos nutrientes y los microorganismos tardan más en crecer.', 5],
  ['E405', 'N4', 5, AL_, RE_, 'Mi semana', 'Escribí tu menú de almuerzos y cenas para tres días y la lista de compras agroecológicas y locales que necesitarías.', '', '', 'Planificar ahorra tiempo, dinero y alimentos.', 15],
  ['E501', 'N5', 1, AL_, OM_, 'Comer despacio', '¿Cuánto tiempo deberías demorar, como mínimo, en terminar un plato de comida?', '20 minutos|5 minutos|2 minutos', 1, 'El intestino necesita tiempo para enviar la señal de saciedad al cerebro.', 10],
  ['E502', 'N5', 2, AL_, VF_, 'Sin pantallas', 'Conviene evitar el teléfono, la TV y la computadora mientras comés.', '', 1, 'Las pantallas distraen y no dejan ser consciente de qué y cuánto se come.', 5],
  ['E503', 'N5', 3, AL_, VF_, 'Escuchar al cuerpo', 'Si ya estás satisfecho/a, se recomienda dejar comida en el plato y guardarla para otro día.', '', 1, 'Guardala en un recipiente hermético en la heladera.', 5],
  ['E504', 'N5', 4, AL_, RE_, 'Una comida consciente', 'Esta semana, hacé una comida sin pantallas, sentado/a y masticando despacio. Contanos cómo fue.', '', '', 'Usar todos los sentidos ayuda a disfrutar y a darte cuenta cuándo estás satisfecho/a.', 15],
  ['E601', 'N6', 1, AL_, AR_, 'Almuerzo con lo que hay', 'Armá un almuerzo solo con esto. Alacena: quinoa, avena, arroz, choclo, batata, porotos remojados, hummus de arvejas, soja texturizada, huevo, palta, aceite, almendras, nueces. Heladera: berenjena, brócoli, calabaza, tomate, rúcula, ajo, mandarina, naranja, manzana, banana, chía remojada, levadura nutricional.', '', '', 'Con lo que hay en casa también se come nutritivo.', 20],
  ['E602', 'N6', 2, AL_, AR_, 'Cena con lo que hay', 'Armá una cena solo con esto. Alacena: harina de arvejas, harina de garbanzos, mijo, choclo, fideos moñito, pasta de maní, semillas de girasol. Heladera: repollo colorado, espinaca, zapallo, cebolla morada, frutillas, banana, durazno, fajitas, medallones congelados, germen de trigo.', '', '', 'Podés reemplazar los procesados por alimentos naturales cuando puedas.', 20],
  ['E603', 'N6', 3, AL_, AR_, 'Desayuno con lo que hay', 'Armá un desayuno con alimentos de cualquiera de las dos listas anteriores.', '', '', 'Los desayunos también suman a tu plato.', 20],
  ['E604', 'N6', 4, AM_, RE_, 'Mi compromiso', '¿Qué dos cambios vas a sostener para que tu alimentación tenga menos impacto ambiental?', '', '', 'Los cambios chicos y sostenidos son los que perduran.', 15]
];

/* ───────── Configuración inicial ───────── */
function configurarInicial_() {
  const ss = ss_();
  Object.keys(HOJAS).forEach(function (nombre) {
    const h = HOJAS[nombre];
    let sh = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
    sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold').setBackground('#DCE7C4');
    sh.setFrozenRows(1);
    h.forEach(function (c, i) { if (COLUMNAS_TEXTO.indexOf(c) > -1) sh.getRange(1, i + 1, sh.getMaxRows(), 1).setNumberFormat('@'); });
  });
  ['Hoja 1', 'Sheet1', 'Hoja1'].forEach(function (n) { const s = ss.getSheetByName(n); if (s && ss.getSheets().length > 1) ss.deleteSheet(s); });
  if (!leer_('Niveles').length) NIVELES_.forEach(function (n) { agregar_('Niveles', { id_nivel: n[0], orden: n[1], nombre: n[2], descripcion: n[3], puntos_requeridos: n[4], activo: 'TRUE' }); });
  if (!leer_('Ejercicios').length) EJERCICIOS_.forEach(function (e) {
    agregar_('Ejercicios', { id_ejercicio: e[0], id_nivel: e[1], orden: e[2], tipo: e[3], formato: e[4], titulo: e[5], consigna: e[6], opciones: e[7], respuesta_correcta: e[8], explicacion: e[9], puntos: e[10], activo: 'TRUE' });
  });
  if (!leer_('Usuarios').length) crearUsuario_('admin', 'Administración', 'cambiar123', 'admin');
  Logger.log('Planilla lista: ' + ss.getUrl());
}
function verPlanilla_() { Logger.log(ss_().getUrl()); }

/* ───────── Utilidades ───────── */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Conciencia Nutritiva')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function ss_() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('SPREADSHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const s = SpreadsheetApp.create(NOMBRE_PLANILLA);
  p.setProperty('SPREADSHEET_ID', s.getId());
  Logger.log('Planilla creada: ' + s.getUrl());
  return s;
}
function hoja_(n) { const s = ss_().getSheetByName(n); if (!s) throw new Error('Falta la hoja ' + n + '. Ejecutá configurarInicial_.'); return s; }
function leer_(n) {
  const v = hoja_(n).getDataRange().getValues(), h = v[0], out = [];
  for (let i = 1; i < v.length; i++) {
    if (v[i].every(function (c) { return c === ''; })) continue;
    const o = { _fila: i + 1 };
    h.forEach(function (k, j) { o[k] = v[i][j]; });
    out.push(o);
  }
  return out;
}
function agregar_(n, o) { hoja_(n).appendRow(HOJAS[n].map(function (k) { return o[k] === undefined ? '' : o[k]; })); }
function actualizar_(n, fila, o) {
  const sh = hoja_(n);
  Object.keys(o).forEach(function (k) { const c = HOJAS[n].indexOf(k); if (c > -1) sh.getRange(fila, c + 1).setValue(o[k]); });
}
function si_(v) { return ['TRUE', 'VERDADERO', 'SI', 'SÍ', '1'].indexOf(String(v).trim().toUpperCase()) > -1; }
function seguro_(t) { t = String(t == null ? '' : t); return /^[=+\-@]/.test(t) ? "'" + t : t; }
function num_(v) { return Number(String(v == null ? '' : v).trim().replace(',', '.')); }
function parse_(t) { try { const o = JSON.parse(t); if (o && typeof o === 'object') return o; } catch (e) {} throw new Error('No pudimos leer tu respuesta. Probá de nuevo.'); }
function hash_(sal, clave) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sal + clave, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function crearUsuario_(usuario, nombre, clave, rol) {
  usuario = String(usuario || '').trim().toLowerCase(); nombre = String(nombre || '').trim();
  if (!/^[a-z0-9._-]{3,20}$/.test(usuario)) throw new Error('El usuario debe tener de 3 a 20 caracteres: letras sin tilde, números, punto, guion o guion bajo.');
  if (nombre.length < 2 || nombre.length > 60) throw new Error('Escribí tu nombre (hasta 60 caracteres).');
  if (String(clave || '').length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres.');
  if (leer_('Usuarios').some(function (u) { return String(u.usuario).toLowerCase() === usuario; })) throw new Error('Ese usuario ya existe. Elegí otro.');
  const sal = Utilities.getUuid();
  const u = { id: 'U' + Date.now(), usuario: usuario, nombre: seguro_(nombre), rol: rol, hash: hash_(sal, clave), sal: sal, activo: 'TRUE', intentos_fallidos: 0, bloqueado_hasta: '', fecha_alta: new Date().toISOString() };
  agregar_('Usuarios', u);
  return u;
}
function perfil_(u) { return { nombre: u.nombre, usuario: u.usuario, rol: u.rol }; }
function crearSesion_(u) {
  const t = Utilities.getUuid() + Utilities.getUuid();
  CacheService.getScriptCache().put('s_' + t, JSON.stringify({ id: u.id }), 21600);
  return t;
}
function sesion_(token, rol) {
  const c = token ? CacheService.getScriptCache().get('s_' + token) : null;
  if (!c) throw new Error('Tu sesión venció. Volvé a ingresar.');
  const id = JSON.parse(c).id;
  const u = leer_('Usuarios').filter(function (x) { return x.id === id; })[0];
  if (!u || !si_(u.activo)) throw new Error('Tu sesión venció. Volvé a ingresar.');
  if (rol && u.rol !== rol) throw new Error('No tenés permiso para hacer esto.');
  return u;
}
function conLock_(fn) { const l = LockService.getScriptLock(); l.waitLock(20000); try { return fn(); } finally { l.releaseLock(); } }

/* ───────── Estado de aprendizaje (se calcula, no se guarda) ───────── */
function nivelDe_(niveles, puntos) { let a = niveles[0]; niveles.forEach(function (n) { if (Number(n.puntos_requeridos) <= puntos) a = n; }); return a; }
function niveles_() {
  const n = leer_('Niveles').filter(function (x) { return si_(x.activo); }).sort(function (a, b) { return a.orden - b.orden; });
  if (!n.length) throw new Error('No hay niveles cargados. Ejecutá configurarInicial_.');
  return n;
}
function estado_(uid) {
  let puntos = 0; const hechos = {};
  leer_('Respuestas').forEach(function (r) {
    if (r.id_usuario !== uid) return;
    const p = Number(r.puntos_obtenidos) || 0; puntos += p; if (p > 0) hechos[r.id_ejercicio] = true;
  });
  const niveles = niveles_();
  return { puntos: puntos, hechos: hechos, niveles: niveles, actual: nivelDe_(niveles, puntos) };
}
function opciones_(x) { return x.opciones ? String(x.opciones).split('|') : (x.formato === VF_ ? ['Verdadero', 'Falso'] : []); }
function ejercicio_(id, e) {
  const x = leer_('Ejercicios').filter(function (y) { return y.id_ejercicio === id && si_(y.activo); })[0];
  if (!x) throw new Error('No encontramos ese ejercicio.');
  const nv = e.niveles.filter(function (n) { return n.id_nivel === x.id_nivel; })[0];
  if (!nv || Number(nv.orden) > Number(e.actual.orden)) throw new Error('Ese nivel todavía está bloqueado. ¡Seguí sumando puntos!');
  return x;
}

/* ───────── API para el navegador ───────── */
function apiRegistrar(usuario, nombre, clave) {
  return conLock_(function () { const u = crearUsuario_(usuario, nombre, clave, 'participante'); return { token: crearSesion_(u), usuario: perfil_(u) }; });
}
function apiLogin(usuario, clave) {
  usuario = String(usuario || '').trim().toLowerCase();
  return conLock_(function () {
    const u = leer_('Usuarios').filter(function (x) { return String(x.usuario).toLowerCase() === usuario; })[0];
    if (!u) throw new Error('Usuario o contraseña incorrectos.');
    if (!si_(u.activo)) throw new Error('Tu usuario está desactivado. Consultá con la administración.');
    const ahora = Date.now(), bl = u.bloqueado_hasta ? new Date(u.bloqueado_hasta).getTime() : 0;
    if (bl > ahora) throw new Error('Demasiados intentos. Probá de nuevo en ' + Math.ceil((bl - ahora) / 60000) + ' minutos.');
    if (hash_(u.sal, String(clave || '')) !== u.hash) {
      const n = (Number(u.intentos_fallidos) || 0) + 1;
      if (n >= 5) { actualizar_('Usuarios', u._fila, { intentos_fallidos: 0, bloqueado_hasta: new Date(ahora + 15 * 60000).toISOString() }); throw new Error('Superaste los 5 intentos. Tu usuario quedó bloqueado por 15 minutos.'); }
      actualizar_('Usuarios', u._fila, { intentos_fallidos: n });
      throw new Error('Usuario o contraseña incorrectos.');
    }
    actualizar_('Usuarios', u._fila, { intentos_fallidos: 0, bloqueado_hasta: '' });
    return { token: crearSesion_(u), usuario: perfil_(u) };
  });
}
function apiSalir(token) { if (token) CacheService.getScriptCache().remove('s_' + token); return true; }
function apiCambiarClave(token, actual, nueva) {
  const u0 = sesion_(token);
  return conLock_(function () {
    const u = leer_('Usuarios').filter(function (x) { return x.id === u0.id; })[0];
    if (hash_(u.sal, String(actual || '')) !== u.hash) throw new Error('La contraseña actual no es correcta.');
    if (String(nueva || '').length < 6) throw new Error('La nueva contraseña debe tener al menos 6 caracteres.');
    const sal = Utilities.getUuid();
    actualizar_('Usuarios', u._fila, { sal: sal, hash: hash_(sal, nueva) });
    return true;
  });
}
function apiInicio(token) {
  const u = sesion_(token), e = estado_(u.id), ejs = leer_('Ejercicios').filter(function (x) { return si_(x.activo); });
  const niveles = e.niveles.map(function (n) {
    return {
      id: n.id_nivel, orden: Number(n.orden), nombre: n.nombre, descripcion: n.descripcion, requeridos: Number(n.puntos_requeridos),
      abierto: Number(n.orden) <= Number(e.actual.orden),
      ejercicios: ejs.filter(function (x) { return x.id_nivel === n.id_nivel; }).sort(function (a, b) { return a.orden - b.orden; })
        .map(function (x) { return { id: x.id_ejercicio, tipo: x.tipo, formato: x.formato, titulo: x.titulo, puntos: Number(x.puntos) || 0, hecho: !!e.hechos[x.id_ejercicio] }; })
    };
  });
  const sig = e.niveles.filter(function (n) { return Number(n.orden) > Number(e.actual.orden); })[0];
  return { usuario: perfil_(u), puntos: e.puntos, nivelActual: e.actual.id_nivel, siguiente: sig ? { nombre: sig.nombre, requeridos: Number(sig.puntos_requeridos) } : null, niveles: niveles };
}
function apiEjercicio(token, id) {
  const u = sesion_(token), e = estado_(u.id), x = ejercicio_(id, e);
  return { id: x.id_ejercicio, tipo: x.tipo, formato: x.formato, titulo: x.titulo, consigna: x.consigna, opciones: opciones_(x), puntos: Number(x.puntos) || 0, hecho: !!e.hechos[id], minimo: MIN_REFLEXION };
}
function apiResponder(token, id, respuesta) {
  const u = sesion_(token);
  return conLock_(function () {
    const antes = estado_(u.id), x = ejercicio_(id, antes), f = x.formato, hecho = !!antes.hechos[id];
    if (hecho && f !== OM_ && f !== VF_) throw new Error('Ya completaste este ejercicio. ¡Seguí con el próximo!');
    let ok = false, extra = null, guardar = String(respuesta == null ? '' : respuesta);
    if (f === OM_ || f === VF_) {
      const r = String(respuesta);
      if (!/^[1-9]\d?$/.test(r) || Number(r) > opciones_(x).length) throw new Error('Elegí una de las opciones.');
      ok = r === String(x.respuesta_correcta);
    } else if (f === RE_) {
      guardar = String(respuesta || '').trim();
      if (guardar.length < MIN_REFLEXION) throw new Error('Contanos un poco más: escribí al menos ' + MIN_REFLEXION + ' caracteres.');
      guardar = guardar.slice(0, 2000); ok = true;
    } else if (f === AR_) {
      const o = parse_(respuesta), faltan = Object.keys(NOMBRES_GRUPOS).filter(function (c) { return String(o[c] || '').trim().length < 2; });
      if (faltan.length) throw new Error('Te falta completar: ' + faltan.map(function (c) { return NOMBRES_GRUPOS[c]; }).join(', ') + '.');
      const limpio = {}; Object.keys(NOMBRES_GRUPOS).forEach(function (c) { limpio[c] = String(o[c]).trim().slice(0, 150); });
      guardar = JSON.stringify(limpio); ok = true;
    } else if (f === 'Misión de compra') {
      const o = parse_(respuesta), t = function (k) { return String(o[k] || '').trim().slice(0, 300); };
      ['productor', 'localidad', 'contacto', 'practicas', 'alimento', 'unidad'].forEach(function (k) { if (t(k).length < 2) throw new Error('Completá todos los datos del productor y del alimento.'); });
      if (t('comentarios').length < 20) throw new Error('Contanos en al menos 20 caracteres cómo se comparan en calidad, sabor y origen.');
      const pa = num_(o.precio_agro), pc = num_(o.precio_conv);
      if (!(pa > 0) || !(pc > 0)) throw new Error('Los precios deben ser números mayores a cero (usá coma para los decimales).');
      agregar_('RegistroCompras', { id: 'C' + Date.now(), id_usuario: u.id, id_ejercicio: id, productor: seguro_(t('productor')), localidad: seguro_(t('localidad')), contacto_o_donde_compra: seguro_(t('contacto')), practicas_agroecologicas: seguro_(t('practicas')), alimento: seguro_(t('alimento')), unidad: seguro_(t('unidad')), precio_agroecologico: pa, precio_convencional: pc, comentarios: seguro_(t('comentarios')), fecha: new Date().toISOString() });
      guardar = 'Registro de compra: ' + t('alimento'); ok = true;
      extra = { agro: pa, conv: pc, dif: Math.round((pc - pa) * 100) / 100, pct: Math.round((pc - pa) / pc * 100) };
    } else throw new Error('Este tipo de ejercicio no está disponible.');
    const pts = ok && !hecho ? Number(x.puntos) || 0 : 0;
    if (!hecho) agregar_('Respuestas', { id: 'R' + Date.now(), id_usuario: u.id, id_ejercicio: id, respuesta: guardar, correcta: ok ? 'TRUE' : 'FALSE', puntos_obtenidos: pts, fecha: new Date().toISOString() });
    const ahora = estado_(u.id);
    return { correcta: ok, repetido: hecho, ganados: pts, puntos: ahora.puntos, explicacion: ok ? x.explicacion : '', extra: extra, subioNivel: ahora.actual.id_nivel !== antes.actual.id_nivel ? ahora.actual.nombre : '' };
  });
}

/* ───────── Administración ───────── */
function apiAdminUsuarios(token) {
  sesion_(token, 'admin');
  const niveles = niveles_(), pts = {}, hechos = {};
  leer_('Respuestas').forEach(function (r) { const p = Number(r.puntos_obtenidos) || 0; pts[r.id_usuario] = (pts[r.id_usuario] || 0) + p; if (p > 0) hechos[r.id_usuario] = (hechos[r.id_usuario] || 0) + 1; });
  return leer_('Usuarios').map(function (u) {
    const p = pts[u.id] || 0;
    return { id: u.id, usuario: u.usuario, nombre: u.nombre, rol: u.rol, activo: si_(u.activo), puntos: p, ejercicios: hechos[u.id] || 0, nivel: nivelDe_(niveles, p).nombre };
  });
}
function apiAdminCrearUsuario(token, usuario, nombre, clave, rol) {
  sesion_(token, 'admin');
  return conLock_(function () { crearUsuario_(usuario, nombre, clave, rol === 'admin' ? 'admin' : 'participante'); return true; });
}
function apiAdminResetClave(token, id, clave) {
  sesion_(token, 'admin');
  if (String(clave || '').length < 6) throw new Error('La contraseña temporal debe tener al menos 6 caracteres.');
  return conLock_(function () {
    const u = leer_('Usuarios').filter(function (x) { return x.id === id; })[0];
    if (!u) throw new Error('No encontramos ese usuario.');
    const sal = Utilities.getUuid();
    actualizar_('Usuarios', u._fila, { sal: sal, hash: hash_(sal, clave), intentos_fallidos: 0, bloqueado_hasta: '' });
    return true;
  });
}
function apiAdminActivar(token, id, activo) {
  const yo = sesion_(token, 'admin');
  if (yo.id === id) throw new Error('No podés desactivarte a vos mismo.');
  return conLock_(function () {
    const u = leer_('Usuarios').filter(function (x) { return x.id === id; })[0];
    if (!u) throw new Error('No encontramos ese usuario.');
    actualizar_('Usuarios', u._fila, { activo: activo ? 'TRUE' : 'FALSE' });
    return true;
  });
}
