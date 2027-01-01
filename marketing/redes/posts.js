// Publicaciones de Konte para Instagram y LinkedIn. Cada una sale como carrusel (2 a 4 diapositivas) o imagen suelta (1).
// Se añaden SIEMPRE al final: el número de orden forma parte del nombre de las imágenes.
//
// Cada publicación: archivo (nombre corto), pilar, diapositivas, ig (párrafos de Instagram), li (párrafos de LinkedIn), hashtags (3 a 5).
// Diapositivas (las reglas están en comun.mjs):
//   { tipo: 'portada', titulo, sub?, etiqueta?, foto?, pantalla? }  9 palabras como mucho; foto: archivo de fotos/ (blanco y negro,
//                                                          sale velada); pantalla: teléfono asomando (citas crm stock panel ticket fichaje)
//   { tipo: 'movil', titulo, pantalla, datos }             el teléfono con la pantalla y 2 o 3 datos al lado: [['Título', 'detalle'], …]
//   { tipo: 'texto', titulo, texto }
//   { tipo: 'lista', titulo, items, mal?, numerada? }      2 a 4 puntos
//   { tipo: 'comparar', titulo, a, b, filas }              así no / así sí
//   { tipo: 'cierre', titulo, texto? }                     la última si hay más de una
// En los textos, *así* sale resaltado en azul. Honestidad: nada de cifras de resultados, testimonios ni clientes inventados
// presentados como reales. Precios: solo los de sistemas sobre Google (300 € a 8.000 €, 0 €/mes); la nube, sin cifras.
const POSTS = [
  // 1
  { archivo: 'excel-que-nadie-entiende', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'El Excel que *solo entiende* una persona', foto: 'socios.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Señales de que ya no da más', items: ['Tres versiones del mismo archivo', 'Fórmulas que nadie se atreve a tocar', 'Si esa persona falta, todo para'] },
      { tipo: 'texto', titulo: 'Qué hacer', texto: 'Apunta qué datos entran, quién los toca y qué informe sale. Con eso ya tienes *el plano* de un sistema que no depende de una sola persona.' },
      { tipo: 'cierre', titulo: 'Convertimos tu Excel en un sistema de verdad' }
    ],
    ig: ['Casi todas las pymes tienen un Excel así: funciona, pero solo lo entiende quien lo hizo.', '¿Tienes uno? Cuéntanos en comentarios qué controla.'],
    li: ['En casi todas las pymes hay una hoja de cálculo crítica que solo entiende una persona. Mientras esa persona está, todo funciona. Cuando se va de vacaciones, empiezan los problemas.', 'El primer paso para salir de ahí no es comprar un programa: es apuntar qué datos entran, quién los toca y qué informe tiene que salir. Ese plano es la base de cualquier sistema.', '¿En tu empresa hay un archivo así?'],
    hashtags: ['#pymes', '#excel', '#gestionempresarial', '#digitalizacion'] },

  // 2
  { archivo: 'crm-a-medida-que-incluye', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Qué debería hacer *tu CRM*', sub: 'Lo mínimo para que el equipo comercial lo use de verdad.', pantalla: 'crm' },
      { tipo: 'lista', titulo: 'Lo imprescindible', items: ['Ficha de cada cliente', 'Embudo de ventas visual', 'Avisos de seguimiento', 'Presupuesto en PDF en un clic'] },
      { tipo: 'texto', titulo: 'Lo que marca la diferencia', texto: 'Que los contactos de tu web y tus anuncios *entren solos* y se asignen al comercial que toca. Si hay que copiarlos a mano, alguno se pierde.' },
      { tipo: 'cierre', titulo: 'Un CRM hecho con tus etapas y tus nombres' }
    ],
    ig: ['Un CRM no sirve si el equipo no lo abre. Por eso conviene empezar por lo que de verdad se usa cada día.', 'Guárdalo para cuando revises tu forma de seguir a los clientes.'],
    li: ['Muchos CRM se compran con decenas de funciones y acaban abandonados a los tres meses.', 'Lo que hace que un equipo comercial lo use es lo básico bien resuelto: la ficha del cliente, un embudo claro, avisos de seguimiento y presupuestos rápidos. Y, sobre todo, que los contactos de la web y de los anuncios entren solos.', 'En Konte hacemos CRM a medida con las etapas y los nombres que ya usa tu equipo.'],
    hashtags: ['#crm', '#ventas', '#pymes', '#softwareamedida'] },

  // 3
  { archivo: 'turnero-gratis', pilar: 'gratis',
    diapositivas: [
      { tipo: 'portada', etiqueta: 'Gratis · sin instalar', titulo: 'Un turnero *gratis* para tu negocio', sub: 'Tu TV llama los turnos y los anuncia por voz.', foto: 'tienda.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'Cómo se usa', items: ['Abres el enlace en el ordenador', 'Pones la pantalla en la TV', 'Llamas el turno con un clic'] },
      { tipo: 'cierre', titulo: 'Pruébalo hoy en konte.es', texto: 'Busca «turnero online gratis» en la web. Sin descargar nada.' }
    ],
    ig: ['Para carnicerías, farmacias, talleres o cualquier mostrador con cola: un turnero en el navegador que se ve en la TV.', 'Lo tienes en konte.es, en herramientas gratis. Envíaselo a quien tenga cola en su negocio.'],
    li: ['Hemos publicado un turnero online gratuito: se abre en el navegador, se muestra en una TV de la sala de espera y anuncia cada turno por voz.', 'No hay que instalar nada ni comprar pantallas especiales. Está pensado para comercios y consultas pequeñas que hoy llaman los turnos a voz.', 'Lo encontrarás en konte.es, en la sección de herramientas gratis.'],
    hashtags: ['#turnero', '#comercio', '#herramientasgratis', '#atencionalcliente'] },

  // 4
  { archivo: 'mito-software-a-medida-caro', pilar: 'mito',
    diapositivas: [
      { tipo: 'portada', titulo: 'Mito: el software a medida es *carísimo*', foto: 'gerente.jpg' },
      { tipo: 'texto', titulo: 'Depende de dónde se monte', texto: 'Un sistema sobre Google Sheets y Apps Script cuesta *entre 300 € y 8.000 €*, con 0 € al mes. Uno en la nube va con pago único más una cuota mensual.' },
      { tipo: 'comparar', titulo: 'Lo que de verdad cuesta', a: 'Programa genérico', b: 'A medida', filas: [['Pagas por usuario cada mes', 'Pagas lo que se construye'], ['Te adaptas tú', 'Se adapta a ti']] },
      { tipo: 'cierre', titulo: 'Te decimos qué opción encaja con tu caso' }
    ],
    ig: ['«A medida» no siempre significa caro. Depende de qué necesitas y de dónde se monta.', '¿Qué precio pensabas que tenía? Te leemos en comentarios.'],
    li: ['Uno de los motivos por los que muchas pymes no se plantean un sistema propio es que dan por hecho que es carísimo.', 'No siempre es así. Un sistema sobre Google Sheets y Apps Script va de 300 € a 8.000 €, sin cuota mensual. Cuando hace falta más (muchos usuarios, app móvil, pagos), lo montamos en la nube con pago único más una cuota.', 'Lo importante es comparar con lo que ya pagas cada mes por licencias que solo usas a medias.'],
    hashtags: ['#softwareamedida', '#pymes', '#googlesheets', '#digitalizacion'] },

  // 5
  { archivo: 'citas-por-whatsapp', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'Das las citas por *WhatsApp*', sub: 'Y a final de semana nadie sabe quién vino.', foto: 'clinica.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Lo que se pierde', items: ['Mensajes sin contestar de noche', 'Citas duplicadas', 'Ausencias sin aviso'] },
      { tipo: 'movil', pantalla: 'citas', titulo: 'La *alternativa*', datos: [['Reserva sola', 'El cliente elige el hueco libre.'], ['Recordatorio', 'Llega el día antes, sin escribir tú.'], ['Cambios', 'El hueco se libera y se ofrece a otro.']] },
      { tipo: 'cierre', titulo: 'Sistemas de citas con tu agenda y tus servicios' }
    ],
    ig: ['WhatsApp está bien para hablar con clientes, pero como agenda se queda corto.', '¿Cuántos mensajes de citas contestas al día? Cuéntanoslo.'],
    li: ['Clínicas, centros de estética, talleres y entrenadores gestionan buena parte de sus citas por WhatsApp. Funciona mientras hay pocas; con volumen aparecen las duplicadas, los mensajes sin contestar y las ausencias sin aviso.', 'Un sistema de reservas con recordatorios automáticos y cambios en autoservicio libera ese tiempo y deja la agenda siempre al día.'],
    hashtags: ['#citaprevia', '#reservasonline', '#clinicas', '#pymes'] },

  // 6
  { archivo: 'antes-de-pedir-presupuesto', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: '4 cosas antes de pedir *un presupuesto* de software', foto: 'socios.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'Prepara esto', items: ['Qué tarea te quita más horas', 'Quién lo va a usar', 'Qué usas hoy (Excel, papel…)', 'Qué informe quieres ver'] },
      { tipo: 'texto', titulo: 'Por qué ayuda', texto: 'Con esas cuatro respuestas el presupuesto se ajusta a *tu problema*, no a una lista de funciones que quizá nunca uses.' },
      { tipo: 'cierre', titulo: 'Te ayudamos a ordenarlo en una llamada' }
    ],
    ig: ['Pedir presupuesto sin tener claro esto es como ir al médico y decir «me duele algo».', 'Guárdalo para la próxima vez que pidas uno.'],
    li: ['Antes de pedir presupuesto para un software, vale la pena responder cuatro preguntas: qué tarea te quita más horas, quién lo va a usar, qué herramientas usas hoy y qué informe necesitas ver.', 'Con eso cualquier proveedor serio puede proponerte algo ajustado a tu problema, y tú puedes comparar propuestas con el mismo criterio.'],
    hashtags: ['#softwareamedida', '#pymes', '#transformaciondigital', '#gestion'] },

  // 7
  { archivo: 'entradas-qr-sin-comisiones', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Entradas con QR *sin comisiones* de terceros' },
      { tipo: 'lista', titulo: 'Cómo funciona', items: ['Venta en tu propia web', 'QR único en cada entrada', 'Escaneo con cualquier móvil', 'Funciona sin cobertura'] },
      { tipo: 'texto', titulo: 'Y al terminar', texto: 'Ves cuántos entraron, a qué hora y quién no vino. *Los datos son tuyos*, no de la plataforma.' },
      { tipo: 'cierre', titulo: 'Tu sistema de entradas, con tu marca' }
    ],
    ig: ['Si organizas eventos, cada entrada vendida en una plataforma externa deja una comisión y los datos del cliente fuera de tu alcance.', 'Envíaselo a quien organice eventos.'],
    li: ['Organizadores de eventos, salas y clubes pagan comisiones por cada entrada vendida en plataformas de terceros, y además no se quedan con los datos de sus asistentes.', 'Un sistema propio permite vender en tu web, enviar entradas con QR único, validarlas con cualquier móvil (incluso sin cobertura) y tener el informe de asistencia al terminar.'],
    hashtags: ['#eventos', '#entradas', '#codigoqr', '#organizaciondeeventos'] },

  // 8
  { archivo: 'google-sheets-o-nube', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: '¿Google Sheets o *la nube*?', sub: 'Cuándo conviene cada una.' },
      { tipo: 'comparar', titulo: 'Depende de esto', a: 'Google Sheets', b: 'Nube', filas: [['Equipo pequeño', 'Muchos usuarios a la vez'], ['0 € al mes', 'Cuota mensual'], ['Uso interno', 'Clientes que entran a la app']] },
      { tipo: 'texto', titulo: 'La buena noticia', texto: 'Se puede *empezar en Google* y pasar a la nube cuando el negocio lo pida, sin perder los datos.' },
      { tipo: 'cierre', titulo: 'Hacemos las dos cosas, y te decimos cuál' }
    ],
    ig: ['No todos los sistemas necesitan un servidor. Muchos negocios funcionan perfectamente sobre Google.', 'Guárdalo para decidir con criterio.'],
    li: ['Una duda frecuente: ¿monto el sistema sobre Google Sheets o necesito algo en la nube?', 'Para equipos pequeños y uso interno, Google Sheets con Apps Script suele bastar y no tiene cuota mensual. Cuando hay muchos usuarios a la vez, clientes que entran a la aplicación o pagos online, la nube es la opción.', 'Y no es una decisión para siempre: se puede empezar en Google y migrar después.'],
    hashtags: ['#googlesheets', '#appsscript', '#cloud', '#pymes'] },

  // 9
  { archivo: 'stock-que-no-cuadra', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'El stock del sistema *no cuadra* con el almacén', foto: 'almacen.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Casi siempre es por', items: ['Salidas que no se apuntan', 'Recuentos en papel', 'Traspasos entre sedes'] },
      { tipo: 'movil', pantalla: 'stock', titulo: 'Cómo *se arregla*', datos: [['Escanear', 'Cada movimiento, en el momento.'], ['Por ubicación', 'Pasillo, sede o furgoneta.'], ['Avisos', 'Cuando algo baja del mínimo.']] },
      { tipo: 'cierre', titulo: 'Inventario con escáner desde el móvil' }
    ],
    ig: ['Si apuntar una salida cuesta más que hacerla, nadie la apunta. Ahí empieza el descuadre.', '¿Cada cuánto hacéis recuento? Cuéntanos.'],
    li: ['El descuadre entre el stock del sistema y el real casi nunca es un problema de software: es un problema de cuándo y cómo se registra cada movimiento.', 'Cuando registrar una salida, una entrada o un traspaso cuesta un segundo (escanear con el móvil), se registra. Cuando hay que ir al ordenador, se deja para luego.'],
    hashtags: ['#inventario', '#almacen', '#logistica', '#stock'] },

  // 10
  { archivo: 'plantilla-crm-gratis', pilar: 'gratis',
    diapositivas: [
      { tipo: 'portada', etiqueta: 'Descarga gratis', titulo: 'Una *plantilla de CRM* para empezar hoy', sub: 'Clientes, oportunidades y seguimientos en una hoja.' },
      { tipo: 'lista', titulo: 'Qué trae', items: ['Lista de clientes', 'Embudo por etapas', 'Fechas de seguimiento'] },
      { tipo: 'cierre', titulo: 'Descárgala en konte.es', texto: 'Busca «plantilla CRM gratis». Y cuando se te quede corta, hablamos.' }
    ],
    ig: ['Si todavía llevas los clientes en la cabeza o en libretas, esta plantilla es un buen primer paso.', 'Está gratis en konte.es. Guárdalo para descargarla luego.'],
    li: ['Hemos dejado gratis en nuestra web una plantilla de CRM en hoja de cálculo: lista de clientes, embudo por etapas y fechas de seguimiento.', 'Es un buen punto de partida para equipos que todavía no tienen nada. Cuando el volumen crece, el siguiente paso es un CRM que avise solo y reciba los contactos de la web.'],
    hashtags: ['#crm', '#plantillagratis', '#ventas', '#pymes'] },

  // 11
  { archivo: 'fichaje-obligatorio', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Fichar *sin papel* y sin máquinas caras', pantalla: 'fichaje' },
      { tipo: 'lista', titulo: 'Tres formas de fichar', items: ['Desde el móvil', 'Con un QR en el centro', 'En una tableta en la entrada'] },
      { tipo: 'texto', titulo: 'Y además', texto: 'Vacaciones y ausencias se piden desde la app y el informe mensual sale *solo*, listo para revisar.' },
      { tipo: 'cierre', titulo: 'Control horario adaptado a tus turnos' }
    ],
    ig: ['El registro de jornada no tiene por qué ser una hoja que se rellena el viernes de memoria.', 'Envíaselo a quien lleve personal en tu empresa.'],
    li: ['El registro de jornada es una obligación para las empresas, y muchas lo siguen llevando en papel o en hojas que se completan a final de semana.', 'Un sistema de fichaje desde el móvil, con QR o en tableta, con vacaciones y ausencias integradas, resuelve la obligación y además da información útil sobre horas y turnos.'],
    hashtags: ['#controlhorario', '#fichaje', '#recursoshumanos', '#pymes'] },

  // 12
  { archivo: 'automatizar-tareas-repetidas', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: '3 tareas que puedes *automatizar* esta semana', foto: 'gerente.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'Empieza por aquí', items: ['Formulario web que llega a una hoja', 'Aviso por email al vencer algo', 'Informe semanal que se envía solo'] },
      { tipo: 'texto', titulo: 'La regla', texto: 'Si haces lo mismo *más de una vez por semana* y siempre igual, probablemente se puede automatizar.' },
      { tipo: 'cierre', titulo: 'Automatizamos Google Sheets con Apps Script' }
    ],
    ig: ['Automatizar no siempre es un gran proyecto. A veces son tres tareas pequeñas que te roban horas cada semana.', '¿Cuál repites tú? Déjala en comentarios.'],
    li: ['Antes de pensar en grandes sistemas, conviene mirar las tareas pequeñas que se repiten cada semana: copiar formularios a una hoja, avisar cuando vence un contrato, preparar el mismo informe.', 'Con Google Sheets y Apps Script muchas de ellas se automatizan en días, sin cuota mensual.'],
    hashtags: ['#automatizacion', '#googlesheets', '#appsscript', '#productividad'] },

  // 13
  { archivo: 'incidencias-por-email', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'Las incidencias llegan por email *y se pierden*', pantalla: 'ticket' },
      { tipo: 'comparar', titulo: 'La diferencia', a: 'Bandeja de email', b: 'Sistema de tickets', filas: [['¿Quién se encarga?', 'Asignado a un técnico'], ['¿Cuánto lleva abierta?', 'Aviso antes del plazo'], ['El cliente llama a preguntar', 'El cliente ve el estado']] },
      { tipo: 'cierre', titulo: 'Tickets de soporte con tus plazos y tus técnicos' }
    ],
    ig: ['Cuando el soporte vive en una bandeja de entrada compartida, lo urgente y lo olvidado se mezclan.', 'Envíaselo a quien lleve el servicio técnico.'],
    li: ['Empresas de mantenimiento, instaladores y servicios técnicos suelen recibir las incidencias por email o teléfono. El resultado: nadie sabe quién se encarga de cada una ni cuánto tiempo lleva abierta.', 'Un sistema de tickets asigna cada incidencia, avisa antes de que venza el plazo y permite al cliente consultar el estado sin llamar.'],
    hashtags: ['#serviciotecnico', '#soporte', '#mantenimiento', '#atencionalcliente'] },

  // 14
  { archivo: 'mito-programa-generico', pilar: 'mito',
    diapositivas: [
      { tipo: 'portada', titulo: 'Mito: «Ya hay un programa *para eso*»', foto: 'tienda.jpg' },
      { tipo: 'texto', titulo: 'A veces es verdad', texto: 'Si tu proceso es estándar, un programa del mercado puede bastar. Pero si cada semana haces *apaños en Excel* para cubrir lo que no hace, no encaja.' },
      { tipo: 'lista', titulo: 'Señales de que no encaja', items: ['Exportas para rehacer informes', 'Pagas usuarios que no lo usan', 'Llevas lo importante aparte'] },
      { tipo: 'cierre', titulo: 'Te decimos con sinceridad si te hace falta' }
    ],
    ig: ['No siempre hace falta algo a medida. Pero si cada semana haces apaños fuera del programa, algo falla.', '¿Te pasa? Cuéntanos con qué programa.'],
    li: ['«Ya hay un programa para eso» es cierto muchas veces. Si tu proceso es estándar, un software del mercado puede ser la mejor opción.', 'La señal de alarma es otra: exportar datos para rehacer informes en Excel, pagar usuarios que no lo usan o llevar lo importante por fuera. En esos casos, el programa trabaja para su fabricante, no para ti.'],
    hashtags: ['#softwareamedida', '#pymes', '#gestion', '#digitalizacion'] },

  // 15
  { archivo: 'panel-de-direccion', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Tus números del mes *en el móvil*', sub: 'Sin esperar a que alguien prepare el informe.', foto: 'gerente.jpg' },
      { tipo: 'lista', titulo: 'Lo que suele pedir un gerente', items: ['Ventas y previsión', 'Cobros pendientes', 'Margen por producto', 'Producción del día'] },
      { tipo: 'movil', pantalla: 'panel', titulo: 'Un panel *así*', datos: [['Al día', 'Con lo que tu equipo ya introduce.'], ['En el móvil', 'Sin esperar a fin de mes.'], ['Alertas', 'Cobros vencidos a la vista.']] },
      { tipo: 'cierre', titulo: 'Cuadros de mando con tus indicadores' }
    ],
    ig: ['Si para saber cómo va el mes tienes que pedir un informe, llegas tarde.', '¿Qué número miras primero cada mañana?'],
    li: ['Muchos gerentes de pyme se enteran de cómo va el mes cuando alguien les prepara un informe, a veces semanas después.', 'Un cuadro de mando que se alimenta de los datos que el equipo ya introduce (ventas, cobros, producción) permite verlo en tiempo real desde el móvil, sin trabajo extra.'],
    hashtags: ['#dashboard', '#gestionempresarial', '#datos', '#pymes'] },

  // 16
  { archivo: 'gimnasio-sin-papel', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Gimnasios y entrenadores: *menos papeles*', foto: 'gimnasio.jpg' },
      { tipo: 'lista', titulo: 'Lo que se puede llevar en una app', items: ['Reservas de clases', 'Cuotas y bonos', 'Rutinas de cada alumno', 'Asistencia'] },
      { tipo: 'texto', titulo: 'Para el alumno', texto: 'Reserva desde el móvil, ve su rutina y recibe un aviso si se libera plaza. *Menos mensajes* para ti.' },
      { tipo: 'cierre', titulo: 'Apps para gimnasios y entrenadores personales' }
    ],
    ig: ['Entrenar es lo tuyo. Perseguir cuotas y contestar mensajes de reservas, no tanto.', 'Envíaselo a tu entrenador.'],
    li: ['Gimnasios pequeños y entrenadores personales dedican mucho tiempo a reservas, cobros de cuotas y envío de rutinas por mensajes.', 'Una app propia reúne todo eso: el alumno reserva, consulta su rutina y paga; el entrenador ve asistencia y cuotas en un solo sitio.'],
    hashtags: ['#gimnasio', '#entrenadorpersonal', '#fitness', '#reservasonline'] },

  // 17
  { archivo: 'presupuestos-que-no-se-siguen', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'Mandas el presupuesto *y no vuelves a llamar*', foto: 'socios.jpg' },
      { tipo: 'texto', titulo: 'Pasa en casi todas las empresas', texto: 'El presupuesto sale, el cliente no contesta y nadie se acuerda de insistir. No es falta de ganas: es que *nada te avisa*.' },
      { tipo: 'movil', pantalla: 'crm', titulo: 'Lo que *ayuda*', datos: [['Fecha de seguimiento', 'Al enviar cada presupuesto.'], ['Aviso', 'El día que toca llamar.'], ['A la vista', 'El estado de cada uno, para todos.']] },
      { tipo: 'cierre', titulo: 'CRM que te recuerda cada seguimiento' }
    ],
    ig: ['Muchos presupuestos no se pierden por precio: se pierden porque nadie volvió a llamar.', '¿Cuántos tienes ahora sin respuesta?'],
    li: ['En muchas empresas, los presupuestos enviados quedan en una carpeta y el seguimiento depende de la memoria de cada comercial.', 'Basta con fijar una fecha de seguimiento al enviarlo y que el sistema avise ese día para que ningún presupuesto se quede olvidado.'],
    hashtags: ['#ventas', '#crm', '#presupuestos', '#seguimientocomercial'] },

  // 18
  { archivo: 'produccion-trazabilidad', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: '¿Sabes *qué lote* lleva cada pedido?', foto: 'produccion.jpg' },
      { tipo: 'texto', titulo: 'Por qué importa', texto: 'Si un cliente reclama, necesitas saber en minutos qué materia prima se usó, quién lo fabricó y *a quién más* se envió ese lote.' },
      { tipo: 'lista', titulo: 'Qué registrar', items: ['Lote de cada materia prima', 'Orden de fabricación', 'Quién y cuándo', 'Pedido de destino'] },
      { tipo: 'cierre', titulo: 'Producción y trazabilidad, desde la planta' }
    ],
    ig: ['La trazabilidad no se nota hasta el día que hace falta. Y ese día hace falta rápido.', 'Guárdalo si trabajas en producción.'],
    li: ['En alimentación, química o cualquier fabricación por lotes, una reclamación obliga a responder rápido: qué materia prima se usó, quién lo fabricó y a qué clientes llegó ese lote.', 'Si esa información está repartida en papeles y hojas sueltas, la respuesta tarda días. Registrándola en la planta, en el momento, tarda minutos.'],
    hashtags: ['#trazabilidad', '#produccion', '#industria', '#calidad'] },

  // 19
  { archivo: 'formulario-web-que-no-llega', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: '¿Sabes adónde llega *el formulario* de tu web?' },
      { tipo: 'texto', titulo: 'Más común de lo que parece', texto: 'Formularios que van a un email que nadie mira, a una cuenta antigua o a la carpeta de spam. El cliente escribió *y nadie contestó*.' },
      { tipo: 'lista', numerada: true, titulo: 'Compruébalo hoy', items: ['Rellena tu formulario', 'Mira dónde llega y cuánto tarda', 'Decide quién contesta'] },
      { tipo: 'cierre', titulo: 'Contactos de la web directos a tu CRM' }
    ],
    ig: ['Haz la prueba hoy: rellena el formulario de tu web como si fueras un cliente.', 'Cuéntanos si llegó.'],
    li: ['Una prueba sencilla que recomendamos a cualquier empresa: rellenar el formulario de contacto de su propia web y comprobar dónde llega y cuánto tarda alguien en verlo.', 'Es sorprendente cuántos contactos acaban en un buzón que nadie revisa. Conectar el formulario a una hoja o a un CRM con aviso evita perderlos.'],
    hashtags: ['#marketingdigital', '#leads', '#paginaweb', '#pymes'] },

  // 20
  { archivo: 'como-trabajamos', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Cómo hacemos *un sistema* a medida', foto: 'socios.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'Paso a paso', items: ['Llamada para entender el problema', 'Propuesta y precio cerrado', 'Primera versión para probar', 'Ajustes y puesta en marcha'] },
      { tipo: 'texto', titulo: 'Por fases', texto: 'Empezamos por *lo que más duele* y añadimos el resto después, sin tirar nada de lo hecho.' },
      { tipo: 'cierre', titulo: 'Cuéntanos tu caso, sin compromiso' }
    ],
    ig: ['Sin jerga técnica: así es el proceso para tener un sistema hecho para tu empresa.', '¿Qué parte te genera más dudas?'],
    li: ['Nos preguntan a menudo cómo es el proceso de desarrollar un sistema a medida.', 'Empieza con una llamada para entender el problema, sigue con una propuesta cerrada, una primera versión para probar con datos reales y los ajustes antes de ponerlo en marcha. Siempre por fases: primero lo que más duele.'],
    hashtags: ['#softwareamedida', '#desarrolloweb', '#pymes', '#barcelona'] },

  // 21
  { archivo: 'ia-o-automatizacion', pilar: 'mito',
    diapositivas: [
      { tipo: 'portada', titulo: '¿Necesitas IA o solo *automatizar*?' },
      { tipo: 'comparar', titulo: 'No es lo mismo', a: 'Automatizar', b: 'IA', filas: [['Reglas fijas', 'Interpreta texto o imágenes'], ['Siempre igual', 'Puede equivocarse'], ['Barato de mantener', 'Coste por uso']] },
      { tipo: 'texto', titulo: 'Nuestro consejo', texto: 'Primero *automatiza* lo repetitivo. Usa IA solo donde hay que leer, resumir o clasificar algo que cambia.' },
      { tipo: 'cierre', titulo: 'Te ayudamos a elegir lo que de verdad necesitas' }
    ],
    ig: ['La IA está en todas partes, pero muchos problemas de una pyme se resuelven con una automatización simple.', 'Guárdalo antes de tu próxima reunión sobre IA.'],
    li: ['Con todo el ruido alrededor de la inteligencia artificial, muchas pymes sienten que tienen que «meter IA» en algún sitio.', 'Nuestra experiencia: la mayoría de las tareas que hacen perder tiempo son repetitivas y se resuelven con reglas fijas. La IA aporta cuando hay que interpretar texto, documentos o imágenes que cambian cada vez.'],
    hashtags: ['#inteligenciaartificial', '#automatizacion', '#pymes', '#productividad'] },

  // 22
  { archivo: 'clinicas-y-talleres', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Clínicas y talleres: *el historial* de cada cliente', foto: 'taller.jpg' },
      { tipo: 'texto', titulo: 'Lo que pide el cliente', texto: 'Que sepas qué le hiciste la última vez sin preguntarle. En una clínica es el tratamiento; en un taller, *la última revisión*.' },
      { tipo: 'lista', titulo: 'Y lo que ganas tú', items: ['Avisos de próxima revisión', 'Presupuestos con historial', 'Menos llamadas perdidas'] },
      { tipo: 'cierre', titulo: 'CRM para clínicas y talleres' }
    ],
    ig: ['El cliente que vuelve espera que te acuerdes de él. Un buen historial lo hace por ti.', 'Envíaselo a quien tenga una clínica o un taller.'],
    li: ['En clínicas y talleres la relación con el cliente es recurrente: revisiones, tratamientos, mantenimientos.', 'Tener el historial a mano en cada visita y avisar automáticamente de la próxima revisión mejora la atención y llena la agenda sin depender de la memoria de nadie.'],
    hashtags: ['#clinicas', '#talleres', '#crm', '#fidelizacion'] },

  // 23
  { archivo: 'datos-en-cinco-sitios', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'El mismo dato *escrito en cinco sitios*', foto: 'tienda.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Un pedido típico', items: ['Email del cliente', 'Excel de pedidos', 'Albarán en papel', 'Programa de facturas'] },
      { tipo: 'texto', titulo: 'El coste oculto', texto: 'Cada copia es tiempo y una ocasión para *equivocarse*. Un sistema único escribe el dato una vez y lo usa en todas partes.' },
      { tipo: 'cierre', titulo: 'ERP a medida, por módulos' }
    ],
    ig: ['Cuenta cuántas veces se escribe el mismo pedido en tu empresa. Seguro que más de una.', '¿Cuántas te salen?'],
    li: ['Un ejercicio útil: seguir un pedido desde que llega hasta que se factura y contar cuántas veces se escriben los mismos datos.', 'En muchas pymes la respuesta es cuatro o cinco. Cada copia es tiempo y un riesgo de error. Un ERP a medida, por módulos, permite escribir el dato una vez y usarlo en todo el proceso.'],
    hashtags: ['#erp', '#gestionempresarial', '#pymes', '#eficiencia'] },

  // 24
  { archivo: 'latinoamerica-remoto', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Desde Barcelona *para toda Latinoamérica*', sub: 'Proyectos en remoto, en tu idioma y en tu horario.' },
      { tipo: 'lista', titulo: 'Cómo trabajamos a distancia', items: ['Videollamadas en tu horario', 'Pruebas con tus datos reales', 'Soporte por WhatsApp'] },
      { tipo: 'cierre', titulo: 'Escríbenos desde cualquier país' }
    ],
    ig: ['Trabajamos con empresas de España y de Latinoamérica. La distancia no cambia el proceso.', '¿Desde qué país nos lees?'],
    li: ['Konte está en Barcelona, pero buena parte de nuestros proyectos son en remoto con empresas de Latinoamérica.', 'Videollamadas en el horario del cliente, pruebas con sus datos reales y soporte por WhatsApp hacen que la distancia no sea un problema.'],
    hashtags: ['#latinoamerica', '#softwareamedida', '#trabajoremoto', '#pymes'] },

  // 25
  { archivo: 'recordatorios-ausencias', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: 'Menos ausencias con *un buen recordatorio*', foto: 'clinica.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'Cómo debería ser', items: ['Llega el día antes', 'Dice hora, sitio y servicio', 'Permite cambiar con un clic'] },
      { tipo: 'movil', pantalla: 'citas', titulo: 'El detalle que *más ayuda*', datos: [['Cambiar es fácil', 'Más fácil que no presentarse.'], ['Hueco libre', 'Lo aprovecha la lista de espera.']] },
      { tipo: 'cierre', titulo: 'Recordatorios automáticos en tu sistema de citas' }
    ],
    ig: ['Una ausencia sin aviso es un hueco que ya no vas a llenar.', 'Guárdalo si trabajas con citas.'],
    li: ['Las ausencias sin aviso son uno de los costes más invisibles de cualquier negocio con citas.', 'Un recordatorio el día antes, con la información clara y un enlace para cambiar la cita, convierte muchas ausencias en huecos que otro cliente puede aprovechar.'],
    hashtags: ['#citaprevia', '#recordatorios', '#clinicas', '#peluquerias'] },

  // 26
  { archivo: 'apps-script-que-es', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: 'Qué es *Apps Script* y por qué te interesa' },
      { tipo: 'texto', titulo: 'En una frase', texto: 'Es el lenguaje que trae Google para *programar* Sheets, Gmail, Drive y Calendar. Viene incluido en tu cuenta.' },
      { tipo: 'lista', titulo: 'Qué se puede hacer', items: ['Enviar emails desde una hoja', 'Crear PDF con tus datos', 'Formularios y paneles propios'] },
      { tipo: 'cierre', titulo: 'Sistemas sobre Google, sin cuota mensual' }
    ],
    ig: ['Si tu empresa ya usa Google, tienes una herramienta de automatización incluida y probablemente sin usar.', 'Guárdalo para recordarlo.'],
    li: ['Apps Script es el lenguaje de programación que Google incluye en cualquier cuenta de Workspace o Gmail. Permite conectar Sheets, Gmail, Drive y Calendar y automatizar lo que hoy se hace a mano.', 'Para muchas pymes es la forma más económica de tener un sistema propio: sin servidores y sin cuota mensual.'],
    hashtags: ['#appsscript', '#googlesheets', '#googleworkspace', '#automatizacion'] },

  // 27
  { archivo: 'una-pregunta-para-empezar', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: '¿Qué tarea *repites cada semana* y odias?', sub: 'Por ahí empieza casi todo sistema que funciona.', foto: 'gerente.jpg' }
    ],
    ig: ['Pregunta sencilla: ¿qué tarea repites cada semana y te gustaría no volver a hacer?', 'Respóndenos en comentarios. Las más repetidas, las explicamos en próximos posts.'],
    li: ['Una pregunta para empezar la semana: ¿qué tarea repites cada semana y te gustaría no volver a hacer?', 'Casi todos los sistemas que mejor funcionan empezaron por una respuesta a esta pregunta. Te leemos en comentarios.'],
    hashtags: ['#productividad', '#pymes', '#automatizacion'] },

  // 28
  { archivo: 'soporte-tecnico-movil', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'El parte de trabajo, *desde el móvil*', foto: 'taller.jpg' },
      { tipo: 'lista', titulo: 'Lo que el técnico apunta allí', items: ['Fotos del antes y el después', 'Materiales usados', 'Horas', 'Firma del cliente'] },
      { tipo: 'movil', pantalla: 'ticket', titulo: 'Y en la *oficina*', datos: [['Al momento', 'El parte llega cuando se cierra.'], ['Listo para facturar', 'Sin descifrar letras.']] },
      { tipo: 'cierre', titulo: 'Partes y tickets para equipos técnicos' }
    ],
    ig: ['Si los partes llegan en papel el viernes, la factura sale la semana siguiente.', 'Envíaselo a quien gestione técnicos.'],
    li: ['Instaladores, empresas de mantenimiento y servicios técnicos suelen facturar tarde por un motivo simple: el parte de trabajo llega en papel días después.', 'Con el parte en el móvil (fotos, materiales, horas y firma) la oficina lo recibe al momento y puede facturar ese mismo día.'],
    hashtags: ['#serviciotecnico', '#mantenimiento', '#instaladores', '#partesdetrabajo'] },

  // 29
  { archivo: 'restaurantes-reservas-telefono', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Restaurantes: el teléfono suena *en pleno servicio*', foto: 'tienda.jpg' },
      { tipo: 'lista', titulo: 'Decide esto antes de abrir reservas', items: ['Mesas que dejas para quien pasa', 'Cuánto dura cada turno', 'Hasta qué hora se puede cancelar', 'A partir de cuántos hay que llamar'] },
      { tipo: 'texto', titulo: 'Con eso, la reserva va sola', texto: 'La web ofrece solo las mesas que quedan, el recordatorio lleva un enlace para cancelar y todo acaba en *una sola lista*, venga por teléfono o por internet.' },
      { tipo: 'cierre', titulo: 'Reservas con tus turnos y tus mesas' }
    ],
    ig: ['Antes de poner reservas online, decide cuatro cosas: mesas libres, duración del turno, límite para cancelar y grupos.', 'Guárdalo y envíaselo a quien coge el teléfono en tu restaurante.'],
    li: ['En muchos restaurantes, el teléfono suena justo cuando nadie puede atenderlo. Abrir las reservas online ayuda, pero solo si antes se fijan las reglas.', 'Son cuatro decisiones: cuántas mesas se guardan para quien entra sin reserva, cuánto dura cada turno, hasta cuándo se puede cancelar y a partir de cuántas personas hay que llamar.', 'Con esas reglas claras, el sistema ofrece solo los huecos reales y el equipo trabaja con una única lista.'],
    hashtags: ['#restaurantes', '#hosteleria', '#reservasonline', '#gestionrestaurantes'] },

  // 30
  { archivo: 'limpiar-lista-de-clientes', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: 'Limpia tu lista de clientes *antes de migrarla*', foto: 'gerente.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'En este orden', items: ['Haz una copia y no toques el original', 'Un dato por columna', 'Teléfonos con el mismo formato', 'Busca duplicados por email y teléfono'] },
      { tipo: 'texto', titulo: 'El error habitual', texto: 'Buscar duplicados *por nombre*. «Talleres Ruiz» y «Ruiz Talleres SL» parecen dos clientes. El teléfono, el email o el NIF los delatan.' },
      { tipo: 'cierre', titulo: 'Pasamos tus datos al sistema nuevo contigo' }
    ],
    ig: ['Un sistema nuevo con datos viejos y duplicados empieza mal. Limpiar la lista antes ahorra mucho trabajo después.', 'Guárdalo para el día que cambies de programa.'],
    li: ['Al cambiar de sistema, lo que más se subestima no es el programa: es el estado de los datos que se van a pasar.', 'Un orden que funciona: copia de seguridad, un dato por columna, teléfonos con el mismo formato y, al final, duplicados. Y mejor buscarlos por email, teléfono o NIF, porque el nombre de una misma empresa suele estar escrito de varias maneras.', '¿Cuándo fue la última vez que alguien revisó vuestra lista de clientes?'],
    hashtags: ['#basededatos', '#crm', '#excel', '#pymes'] },

  // 31
  { archivo: 'mito-equipo-no-lo-usara', pilar: 'mito',
    diapositivas: [
      { tipo: 'portada', titulo: '*Mito:* «Mi equipo no lo va a usar»', foto: 'socios.jpg' },
      { tipo: 'comparar', titulo: 'Depende de cómo se implante', a: 'Así no', b: 'Así sí', filas: [['Se anuncia el último día', 'El equipo lo prueba antes'], ['Todo de golpe', 'Una tarea primero'], ['El Excel sigue abierto', 'Fecha para cerrar el Excel']] },
      { tipo: 'texto', titulo: 'La pregunta que ayuda', texto: 'Pregunta a quien lo va a usar: *¿qué te ahorraría trabajo?* Si el sistema solo sirve para que el jefe vea informes, lo rellenarán sin ganas.' },
      { tipo: 'cierre', titulo: 'Lo diseñamos con quien lo va a usar' }
    ],
    ig: ['Cuando un equipo no usa el programa nuevo, pocas veces es por cabezonería. Suele ser porque les da más trabajo que antes.', '¿Te ha pasado? Cuéntanos qué programa acabó abandonado.'],
    li: ['«Mi equipo no lo va a usar» es una de las dudas más razonables antes de cambiar de sistema. Pero casi siempre depende de la implantación, no de las personas.', 'Ayuda que lo prueben antes de que esté terminado, empezar por una sola tarea y poner fecha para cerrar el Excel antiguo. Mientras los dos convivan, ganará el de siempre.', 'Y una pregunta a tiempo: ¿qué te ahorraría trabajo a ti?'],
    hashtags: ['#gestiondelcambio', '#equipos', '#digitalizacion', '#pymes'] },

  // 32
  { archivo: 'producto-que-caduca', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: 'Lo encontraste en el estante *ya caducado*', foto: 'almacen.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Por qué pasa', items: ['Lo nuevo se coloca delante', 'La fecha solo está en la caja', 'Nadie revisa hasta el recuento'] },
      { tipo: 'lista', numerada: true, titulo: 'Cómo corregirlo', items: ['Apunta la caducidad al recibir', 'Lo que caduca antes, delante', 'Revisa cada semana lo más próximo', 'Decide antes qué harás con ello'] },
      { tipo: 'cierre', titulo: 'Inventario con caducidades y avisos' }
    ],
    ig: ['Lo que caduca primero tiene que salir primero. Parece obvio, hasta que llega un palé y se coloca delante del anterior.', 'Guárdalo si trabajas con alimentación, cosmética o farmacia.'],
    li: ['El producto caducado rara vez es un problema de compras. Suele empezar en la recepción: la fecha se queda en la caja y nadie la registra.', 'Apuntar la caducidad al recibir, colocar delante lo que vence antes y revisar cada semana lo más próximo ya cambia mucho, incluso con una hoja de cálculo. Cuando hay muchas referencias, conviene que el sistema avise con margen para poder actuar.'],
    hashtags: ['#caducidades', '#almacen', '#alimentacion', '#inventario'] },

  // 33
  { archivo: 'inmobiliarias-cruzar-interesados', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Inmobiliarias: ¿a quién llamas *primero*?', sub: 'Acaba de entrar un piso nuevo.', pantalla: 'crm' },
      { tipo: 'lista', titulo: 'Qué apuntar de cada interesado', items: ['Zona y presupuesto máximo', 'Habitaciones que necesita', 'Lo que descarta seguro', 'Para cuándo lo busca'] },
      { tipo: 'texto', titulo: 'Por qué así', texto: 'Si está en campos separados, puedes *filtrar en segundos*. Si está en una nota de texto, dependes de que alguien se acuerde de esa persona.' },
      { tipo: 'cierre', titulo: 'CRM que cruza inmuebles con interesados' }
    ],
    ig: ['El comprador de tu próximo piso puede estar ya en tu agenda. La cuestión es si puedes encontrarlo.', 'Envíaselo a quien trabaje en una inmobiliaria.'],
    li: ['Cuando entra un inmueble nuevo, muchas agencias publican el anuncio y esperan, aunque ya tengan en su agenda a personas que buscaban algo parecido.', 'La diferencia está en cómo se guardó la información. Zona, presupuesto, habitaciones y plazo en campos separados permiten filtrar. En una nota libre, todo depende de la memoria del agente.', '¿Cómo lo hacéis en vuestra agencia?'],
    hashtags: ['#inmobiliarias', '#crminmobiliario', '#agentesinmobiliarios', '#ventas'] },

  // 34
  { archivo: 'codigos-de-producto', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: '*Códigos* de producto que no dan problemas', foto: 'tienda.jpg' },
      { tipo: 'comparar', titulo: 'Los fallos más comunes', a: 'Así no', b: 'Así sí', filas: [['Camiseta azul nueva', 'CAM-AZU-M'], ['El precio en el código', 'El precio en su campo'], ['Reutilizar códigos viejos', 'Uno nuevo, siempre']] },
      { tipo: 'lista', titulo: 'Tres reglas', items: ['Corto y siempre igual de largo', 'Sin espacios, tildes ni eñes', 'Sin confundir la O con el cero'] },
      { tipo: 'cierre', titulo: 'Catálogo e inventario bien ordenados' }
    ],
    ig: ['Un buen código de producto se entiende, no cambia nunca y no se repite. Con eso evitas muchos líos de inventario.', 'Guárdalo antes de crear el próximo artículo.'],
    li: ['Antes de instalar cualquier sistema de inventario conviene resolver algo muy básico: cómo se llama cada producto.', 'Un código útil es corto, tiene siempre la misma estructura y no incluye datos que cambian, como el precio o el proveedor. Y cuando un artículo se retira, su código no se reutiliza, porque mezclaría el historial de dos productos distintos.'],
    hashtags: ['#inventario', '#comercio', '#catalogo', '#sku'] },

  // 35
  { archivo: 'area-de-clientes', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: '*¿Cómo va* lo mío?', sub: 'La llamada que un área de clientes puede ahorrarte.', foto: 'gerente.jpg' },
      { tipo: 'movil', pantalla: 'ticket', titulo: 'El cliente *lo mira solo*', datos: [['Estado', 'En qué punto está lo que pidió.'], ['Historial', 'Lo anterior, sin buscar emails.'], ['Mensajes', 'Cada duda, junto a su caso.']] },
      { tipo: 'lista', titulo: 'Empieza por lo que más preguntan', items: ['¿Cuándo estará listo?', '¿Me reenvías la factura?', '¿Qué documento falta?'] },
      { tipo: 'cierre', titulo: 'Áreas de clientes con tu marca' }
    ],
    ig: ['Apunta durante una semana qué te preguntan los clientes por teléfono. Las tres preguntas más repetidas son tu área de clientes.', '¿Cuál es la que más escuchas? Déjala en comentarios.'],
    li: ['Buena parte de las llamadas que recibe una pyme no son consultas nuevas: son clientes que quieren saber cómo va lo suyo, una factura que no encuentran o un documento pendiente.', 'Un área de clientes resuelve eso sin que nadie tenga que buscar y contestar. No hace falta que lo tenga todo: basta con empezar por las tres preguntas que más se repiten.'],
    hashtags: ['#atencionalcliente', '#areadeclientes', '#plataformaweb', '#pymes'] },

  // 36
  { archivo: 'constructoras-gastos-por-obra', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Reformas: ¿esta obra *da dinero*?', pantalla: 'panel' },
      { tipo: 'lista', titulo: 'Cada gasto, con su obra', items: ['Material, también los tiques pequeños', 'Horas de cada persona', 'Subcontratas', 'Extras que pide el cliente'] },
      { tipo: 'texto', titulo: 'Lo que más se escapa', texto: 'Los *extras de palabra*. «Ya que estás, cámbiame esto» se hace, no se apunta y no se cobra. Foto, precio y visto bueno antes de empezar.' },
      { tipo: 'cierre', titulo: 'Control de costes por obra, desde el móvil' }
    ],
    ig: ['Saber si una obra dejó dinero cuando ya está cerrada sirve de poco. Hay que verlo mientras aún se puede corregir.', 'Envíaselo a quien lleve obras o reformas.'],
    li: ['En construcción y reformas es habitual conocer el resultado de una obra cuando ya ha terminado, al juntar facturas, tiques y horas.', 'Asignar cada gasto a su obra en el momento permite comparar con el presupuesto mientras todavía hay margen. Y hay una partida que merece atención especial: los extras acordados de palabra, que se ejecutan y muchas veces no llegan a la factura.'],
    hashtags: ['#construccion', '#reformas', '#controldecostes', '#obras'] },

  // 37
  { archivo: 'rutina-lunes-plantilla-crm', pilar: 'gratis',
    diapositivas: [
      { tipo: 'portada', etiqueta: 'Con plantilla gratis', titulo: 'La rutina del lunes *para tus ventas*', pantalla: 'crm' },
      { tipo: 'lista', numerada: true, titulo: 'Cuatro pasos', items: ['Filtra los seguimientos de la semana', 'Cambia de etapa lo que avanzó', 'Cierra lo que ya no va a salir', 'Pon fecha a todo lo que quede'] },
      { tipo: 'texto', titulo: 'La regla', texto: 'Ninguna oportunidad abierta *sin próxima fecha*. Si no sabes cuándo vuelves a hablar con alguien, todavía no es un seguimiento.' },
      { tipo: 'cierre', titulo: 'Descarga la plantilla en konte.es', texto: 'Busca «plantilla CRM gratis». Es una hoja de cálculo.' }
    ],
    ig: ['Una lista de clientes solo ayuda si alguien la mira. Esta rutina de lunes funciona con una simple hoja de cálculo.', 'Guárdalo y descarga la plantilla gratis en konte.es.'],
    li: ['Tener una plantilla de CRM es la mitad del trabajo. La otra mitad es el hábito de revisarla.', 'Proponemos una rutina para los lunes: ver los seguimientos de la semana, actualizar etapas, cerrar lo que ya no va a salir y poner fecha a todo lo demás. Una oportunidad abierta sin próxima fecha acaba olvidada.', 'La plantilla es gratuita y está en konte.es.'],
    hashtags: ['#ventas', '#plantillagratis', '#crm', '#organizacion'] },

  // 38
  { archivo: 'todos-ven-todo', pilar: 'problema',
    diapositivas: [
      { tipo: 'portada', titulo: '*Cualquiera* puede borrar todo en tu empresa', foto: 'socios.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Revisa si te pasa', items: ['Una contraseña para todo el equipo', 'Exempleados que aún tienen acceso', 'Carpetas abiertas a quien tenga enlace'] },
      { tipo: 'lista', numerada: true, titulo: 'Arréglalo en una tarde', items: ['Haz una lista de quién entra adónde', 'Quita a quien ya no está', 'Un usuario por persona', 'Editar, solo quien lo necesita'] },
      { tipo: 'cierre', titulo: 'Sistemas con permisos para cada puesto' }
    ],
    ig: ['No hace falta mala intención: basta con que alguien borre una fila sin querer y nadie sepa quién fue.', 'Guárdalo y dedica una tarde a revisar los accesos.'],
    li: ['Los permisos son una de esas cosas que nadie revisa hasta que algo desaparece. Contraseñas compartidas, antiguos empleados que siguen teniendo acceso, carpetas abiertas a cualquiera con el enlace.', 'La primera revisión se puede hacer en una tarde: lista de accesos, bajas pendientes, un usuario por persona y permiso de edición solo para quien lo necesita.', '¿Sabes quién puede ver hoy tu lista de clientes?'],
    hashtags: ['#seguridad', '#protecciondedatos', '#pymes', '#googledrive'] },

  // 39
  { archivo: 'academias-recuperar-clases', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Academias: el lío de *recuperar clases*', sub: 'Se arregla con una norma escrita, no con más mensajes.' },
      { tipo: 'lista', titulo: 'Escribe la norma', items: ['Con cuánta antelación hay que avisar', 'Cuántas clases se recuperan al mes', 'En qué grupos hay sitio', 'Cuándo caduca la recuperación'] },
      { tipo: 'texto', titulo: 'Después, que se aplique sola', texto: 'Si la norma es clara, la familia puede *elegir grupo con plaza* sin escribirte, y tú dejas de llevar la cuenta en una libreta.' },
      { tipo: 'cierre', titulo: 'Grupos, plazas y asistencia en un sitio' }
    ],
    ig: ['«El martes no puede venir, ¿cuándo la recupera?» Si contestas esto varias veces por semana, te falta una norma escrita.', 'Envíaselo a quien lleve una academia.'],
    li: ['En academias de idiomas, música o refuerzo, las recuperaciones consumen mucho más tiempo del que parece: mensajes, huecos por grupo y excepciones que nadie recuerda.', 'El primer paso no es técnico. Es escribir la norma: antelación, límite mensual, grupos disponibles y caducidad. Una vez escrita, un sistema puede aplicarla y mostrar a cada familia los grupos con plaza.'],
    hashtags: ['#academias', '#formacion', '#escuelasdemusica', '#gestiondealumnos'] },

  // 40
  { archivo: 'mito-cuando-crezcamos', pilar: 'mito',
    diapositivas: [
      { tipo: 'portada', titulo: '*Mito:* «Ya nos organizaremos cuando crezcamos»', foto: 'produccion.jpg' },
      { tipo: 'texto', titulo: 'Suele ser al revés', texto: 'Con más pedidos hay menos tiempo para ordenar y más datos que pasar. *El desorden crece* al mismo ritmo que la empresa.' },
      { tipo: 'lista', titulo: 'Lo mínimo, aunque seáis tres', items: ['Una sola lista de clientes', 'Pedidos numerados', 'Cada tarea con un responsable'] },
      { tipo: 'cierre', titulo: 'Empieza pequeño y añade módulos después' }
    ],
    ig: ['No hace falta un gran sistema para una empresa de tres personas. Sí hace falta una lista de clientes que no esté en tres móviles.', '¿Cuál de las tres os falta? Te leemos.'],
    li: ['«Ya nos organizaremos cuando crezcamos» suena prudente, pero el momento de más trabajo suele ser el peor para ordenar.', 'Para un equipo pequeño basta con poco: una única lista de clientes, pedidos numerados y un responsable por tarea. Puede empezar en una hoja de cálculo. Lo importante es que los datos estén en un solo sitio cuando haga falta dar el siguiente paso.'],
    hashtags: ['#emprendedores', '#pymes', '#organizacion', '#gestionempresarial'] },

  // 41
  { archivo: 'distribuidoras-pedidos-por-audio', pilar: 'sector',
    diapositivas: [
      { tipo: 'portada', titulo: 'Distribuidoras: «Mándame *lo de siempre*»', foto: 'almacen.jpg' },
      { tipo: 'lista', mal: true, titulo: 'Un pedido por audio deja dudas', items: ['¿Cajas o unidades?', '¿Con qué tarifa?', '¿Queda stock?'] },
      { tipo: 'movil', pantalla: 'stock', titulo: 'Un catálogo *para pedir*', datos: [['Repetir pedido', 'Lo de siempre, pero por escrito.'], ['Su tarifa', 'Cada cliente ve sus precios.'], ['Stock a la vista', 'Antes de confirmar, no después.']] },
      { tipo: 'cierre', titulo: 'Pedidos de clientes directos al almacén' }
    ],
    ig: ['«Lo de siempre» es muy cómodo para quien pide y un acertijo para quien prepara el pedido.', '¿Cuál es el pedido más confuso que te han mandado? Cuéntanos.'],
    li: ['En distribución, muchos pedidos siguen llegando por audio, foto o mensaje. Alguien los interpreta, los copia y llama para resolver dudas: cajas o unidades, qué tarifa, si queda stock.', 'Un catálogo de pedidos con la tarifa de cada cliente y la opción de repetir el pedido anterior mantiene la comodidad de «lo de siempre», pero por escrito y sin que nadie tenga que copiarlo.'],
    hashtags: ['#distribucion', '#mayoristas', '#pedidosonline', '#logistica'] },

  // 42
  { archivo: 'cuadrante-de-turnos', pilar: 'solucion',
    diapositivas: [
      { tipo: 'portada', titulo: 'Turnos sin discusiones: *el cuadrante*', foto: 'clinica.jpg' },
      { tipo: 'lista', numerada: true, titulo: 'Hazlo en este orden', items: ['Cuánta gente hace falta por franja', 'Vacaciones y ausencias ya aprobadas', 'Fines de semana, repartidos', 'Publícalo siempre el mismo día'] },
      { tipo: 'movil', pantalla: 'fichaje', titulo: 'Y luego, *en el móvil*', datos: [['Una versión', 'No una foto antigua en el grupo.'], ['Cambios', 'Se piden y se aprueban allí.'], ['Horas', 'Lo previsto, junto a lo fichado.']] },
      { tipo: 'cierre', titulo: 'Turnos y fichaje en el mismo sistema' }
    ],
    ig: ['Casi todas las discusiones por turnos vienen de dos cosas: se publica tarde o hay varias versiones dando vueltas.', 'Guárdalo para el próximo cuadrante.'],
    li: ['Hacer el cuadrante empezando por los nombres suele acabar en parches. Funciona mejor empezar por la necesidad: cuántas personas hacen falta en cada franja.', 'Después se colocan las vacaciones aprobadas, se reparten los fines de semana y se publica siempre el mismo día. Si además se consulta desde el móvil, desaparece la duda de cuál es la última versión.'],
    hashtags: ['#turnos', '#recursoshumanos', '#cuadrante', '#controlhorario'] },

  // 43
  { archivo: 'asesorias-pedir-documentos', pilar: 'guia',
    diapositivas: [
      { tipo: 'portada', titulo: 'Asesorías: pide los documentos *una sola vez*', foto: 'gerente.jpg' },
      { tipo: 'comparar', titulo: 'El mensaje cambia todo', a: 'Así no', b: 'Así sí', filas: [['«Mándame lo del trimestre»', 'Lista exacta de documentos'], ['«Cuando puedas»', 'Una fecha límite'], ['Por email, WhatsApp y papel', 'Un único sitio para subirlos']] },
      { tipo: 'texto', titulo: 'Y el recordatorio', texto: 'Que salga solo y *solo a quien le falta algo*, diciendo qué le falta. Quien ya lo entregó todo no debería recibir otro aviso.' },
      { tipo: 'cierre', titulo: 'Recogida de documentos con avisos automáticos' }
    ],
    ig: ['Si cada trimestre persigues a los mismos clientes por los mismos papeles, prueba a cambiar cómo los pides.', 'Envíaselo a quien trabaje en una asesoría o gestoría.'],
    li: ['En asesorías y gestorías, cada cierre de trimestre trae la misma escena: emails, llamadas y mensajes para conseguir los documentos que faltan.', 'Tres cambios ayudan: una lista exacta en lugar de «lo del trimestre», una fecha límite y un único sitio para subirlo todo. A partir de ahí, el recordatorio puede enviarse solo y únicamente a quien tiene algo pendiente, indicando qué le falta.'],
    hashtags: ['#asesorias', '#gestorias', '#automatizacion', '#documentos'] },
];
