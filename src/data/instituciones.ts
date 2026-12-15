// Instituciones que emiten trámites. Cada una tiene su propia página:
// /instituciones/<slug>/

export interface Institucion {
  slug: string;
  nombre: string;
  nombreCompleto: string;
  descripcion: string;
  sitioOficial: string;
  /** Slugs de trámites relacionados (deben existir en la colección o taxonomía). */
  tramites: string[];
}

export const INSTITUCIONES: Institucion[] = [
  {
    slug: 'sat',
    nombre: 'SAT',
    nombreCompleto: 'Servicio de Administración Tributaria',
    descripcion:
      'Autoridad fiscal de México. Administra el RFC, la facturación electrónica, la e.firma y las declaraciones de impuestos.',
    sitioOficial: 'https://www.sat.gob.mx/',
    tramites: ['rfc', 'constancia-de-situacion-fiscal', 'firma-electronica', 'opinion-de-cumplimiento', 'declaracion-anual', 'buzon-tributario', 'devolucion-impuestos-sat', 'facturar-cfdi', 'resico-sat', 'rfc-menores-de-edad', 'cfdi-nomina', 'cambio-de-domicilio-fiscal-sat', 'suspension-de-actividades-sat', 'contrasena-sat', 'cita-sat'],
  },
  {
    slug: 'imss',
    nombre: 'IMSS',
    nombreCompleto: 'Instituto Mexicano del Seguro Social',
    descripcion:
      'Brinda seguridad social a los trabajadores: NSS, atención médica, semanas cotizadas, pensiones e incapacidades.',
    sitioOficial: 'https://www.imss.gob.mx/',
    tramites: ['nss', 'semanas-cotizadas-imss', 'vigencia-de-derechos-imss', 'correccion-datos-asegurado-imss', 'aclaracion-semanas-cotizadas-imss', 'constancia-no-derechohabiencia-imss', 'cita-medica-imss', 'pension-imss', 'incapacidad-imss', 'consultar-incapacidades-imss', 'registrar-cuenta-bancaria-incapacidad-imss', 'alta-patronal-imss', 'cambio-clinica-imss', 'pension-viudez-orfandad-imss', 'seguro-de-salud-para-la-familia', 'modalidad-40-imss', 'registrar-hijo-imss', 'guarderias-imss', 'imss-trabajadores-independientes', 'registrar-conyuge-imss', 'registrar-padres-imss', 'prorroga-estudios-imss', 'reimprimir-cartilla-imss', 'reporte-personalizado-cotizacion-imss'],
  },
  {
    slug: 'renapo',
    nombre: 'RENAPO',
    nombreCompleto: 'Registro Nacional de Población',
    descripcion:
      'Dependiente de la Secretaría de Gobernación, administra la CURP, las actas del registro civil y el registro de identidad de la población.',
    sitioOficial: 'https://www.gob.mx/segob',
    tramites: ['curp', 'acta-de-nacimiento', 'acta-de-matrimonio', 'acta-de-defuncion', 'acta-de-divorcio', 'correccion-de-actas', 'registro-de-nacimiento'],
  },
  {
    slug: 'sre',
    nombre: 'SRE',
    nombreCompleto: 'Secretaría de Relaciones Exteriores',
    descripcion: 'Emite el pasaporte mexicano y atiende trámites para mexicanos en el extranjero.',
    sitioOficial: 'https://www.gob.mx/sre',
    tramites: ['pasaporte', 'pasaporte-menores', 'doble-nacionalidad', 'cita-consulado-mexicano', 'matricula-consular'],
  },
  {
    slug: 'ine',
    nombre: 'INE',
    nombreCompleto: 'Instituto Nacional Electoral',
    descripcion: 'Emite la credencial para votar (INE), la identificación oficial más usada en México.',
    sitioOficial: 'https://www.ine.mx/',
    tramites: ['ine', 'reposicion-ine'],
  },
  {
    slug: 'sep',
    nombre: 'SEP',
    nombreCompleto: 'Secretaría de Educación Pública',
    descripcion: 'Atiende cédulas profesionales, certificados de estudios y revalidaciones.',
    sitioOficial: 'https://www.gob.mx/sep',
    tramites: ['cedula-profesional', 'revalidacion-estudios-sep', 'duplicado-certificado-primaria-secundaria', 'consultar-rvoe-sep', 'consultar-calificaciones-sep-siged', 'consultar-cct-escuela-sep', 'validar-certificado-estudios-sep'],
  },
  {
    slug: 'consar',
    nombre: 'CONSAR',
    nombreCompleto: 'Comisión Nacional del Sistema de Ahorro para el Retiro',
    descripcion:
      'Regula el sistema de ahorro para el retiro (Afores). Permite localizar tu Afore y consultar tu cuenta individual.',
    sitioOficial: 'https://www.gob.mx/consar',
    tramites: ['afore', 'retiro-afore-desempleo', 'retiro-afore-por-matrimonio', 'cambio-de-afore', 'unificacion-de-cuentas-afore'],
  },
  {
    slug: 'infonavit',
    nombre: 'Infonavit',
    nombreCompleto: 'Instituto del Fondo Nacional de la Vivienda para los Trabajadores',
    descripcion:
      'Administra el ahorro para vivienda de los trabajadores y otorga créditos hipotecarios. Aquí consultas tu saldo, puntos y precalificación.',
    sitioOficial: 'https://www.infonavit.org.mx/',
    tramites: ['infonavit', 'devolucion-saldo-infonavit', 'precalificacion-infonavit', 'infonavit-vs-credito-bancario', 'mejoravit'],
  },
  {
    slug: 'sspc',
    nombre: 'SSPC',
    nombreCompleto: 'Secretaría de Seguridad y Protección Ciudadana',
    descripcion:
      'A través del OADPRS emite la constancia federal de antecedentes penales y coordina la prevención y reinserción social a nivel federal.',
    sitioOficial: 'https://www.gob.mx/sspc',
    tramites: ['antecedentes-no-penales', 'repuve'],
  },
  {
    slug: 'gobiernos-estatales',
    nombre: 'Gobiernos estatales',
    nombreCompleto: 'Gobiernos de las entidades federativas',
    descripcion:
      'Emiten trámites locales: licencia de conducir, placas, tenencia, verificación y predial. Cada estado tiene su propia autoridad y tarifas.',
    sitioOficial: 'https://www.gob.mx/tramites',
    tramites: ['licencia-de-conducir', 'licencia-digital', 'placas', 'tarjeta-de-circulacion', 'tenencia', 'verificacion-vehicular', 'holograma-00', 'pagar-multa-transito', 'baja-de-placas', 'apostilla-de-documentos', 'testamento', 'predial', 'cambio-de-propietario-vehicular', 'pension-alimenticia', 'matrimonio-civil-edomex', 'aclaracion-acta-edomex', 'constancia-no-registro-nacimiento-edomex', 'registro-extemporaneo-nacimiento-edomex', 'transcribir-acta-nacimiento-extranjera-edomex', 'escrituracion', 'divorcio', 'registro-de-nacimiento-morelos', 'registro-extemporaneo-nacimiento-morelos', 'constancia-inexistencia-nacimiento-morelos', 'captura-acta-morelos', 'inscribir-nacimiento-eeuu-morelos'],
  },
  {
    slug: 'sedena',
    nombre: 'SEDENA',
    nombreCompleto: 'Secretaría de la Defensa Nacional',
    descripcion:
      'Administra el Servicio Militar Nacional y, a través de las Juntas Municipales de Reclutamiento, la emisión de la cartilla militar.',
    sitioOficial: 'https://www.gob.mx/sedena',
    tramites: ['cartilla-militar'],
  },
  {
    slug: 'bienestar',
    nombre: 'Bienestar',
    nombreCompleto: 'Secretaría del Bienestar',
    descripcion:
      'Opera los programas sociales del Gobierno de México, como la Pensión para el Bienestar de las Personas Adultas Mayores.',
    sitioOficial: 'https://www.gob.mx/bienestar',
    tramites: ['pension-bienestar', 'mujeres-con-bienestar', 'pension-bienestar-discapacidad'],
  },
  {
    slug: 'becas-bienestar',
    nombre: 'Becas Bienestar',
    nombreCompleto: 'Coordinación Nacional de Becas para el Bienestar Benito Juárez',
    descripcion:
      'Coordina las Becas para el Bienestar Benito Juárez: educación básica (Rita Cetina), media superior y superior.',
    sitioOficial: 'https://www.gob.mx/becasbenitojuarez',
    tramites: ['becas-benito-juarez'],
  },
  {
    slug: 'stps',
    nombre: 'STPS',
    nombreCompleto: 'Secretaría del Trabajo y Previsión Social',
    descripcion:
      'Rectora de la política laboral en México. Opera el programa Jóvenes Construyendo el Futuro y atiende temas de trabajo y previsión social.',
    sitioOficial: 'https://www.gob.mx/stps',
    tramites: ['jovenes-construyendo-el-futuro', 'finiquito-liquidacion', 'aguinaldo', 'vacaciones-por-ley', 'jornada-laboral-40-horas', 'dias-de-descanso-obligatorio'],
  },
  {
    slug: 'fonacot',
    nombre: 'Fonacot',
    nombreCompleto: 'Instituto del Fondo Nacional para el Consumo de los Trabajadores',
    descripcion:
      'Otorga créditos en efectivo a las personas que trabajan formalmente en empresas afiliadas, con descuento vía nómina.',
    sitioOficial: 'https://www.fonacot.gob.mx/',
    tramites: ['fonacot'],
  },
  {
    slug: 'embajada-eua',
    nombre: 'Embajada de EE. UU.',
    nombreCompleto: 'Embajada y Consulados de Estados Unidos en México',
    descripcion:
      'Tramita las visas estadounidenses (como la B1/B2) para quienes viajan desde México a Estados Unidos.',
    sitioOficial: 'https://mx.usembassy.gov/',
    tramites: ['visa-americana'],
  },
  {
    slug: 'inapam',
    nombre: 'INAPAM',
    nombreCompleto: 'Instituto Nacional de las Personas Adultas Mayores',
    descripcion:
      'Emite la credencial INAPAM y promueve los derechos y beneficios de las personas adultas mayores.',
    sitioOficial: 'https://www.gob.mx/inapam',
    tramites: ['inapam'],
  },
  {
    slug: 'issste',
    nombre: 'ISSSTE',
    nombreCompleto: 'Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado',
    descripcion:
      'Brinda seguridad social a los trabajadores del Estado: atención médica, citas, derechohabiencia y pensiones.',
    sitioOficial: 'https://www.gob.mx/issste',
    tramites: ['issste', 'prestamos-issste'],
  },
  {
    slug: 'salud',
    nombre: 'Secretaría de Salud',
    nombreCompleto: 'Secretaría de Salud (federal y estatales)',
    descripcion:
      'Coordina la salud pública en México. Junto con las secretarías estatales, el IMSS y el IMSS-Bienestar brinda servicios como la interrupción legal del embarazo.',
    sitioOficial: 'https://www.gob.mx/salud',
    tramites: ['aborto-legal'],
  },
  {
    slug: 'sict',
    nombre: 'SICT',
    nombreCompleto: 'Secretaría de Infraestructura, Comunicaciones y Transportes',
    descripcion:
      'Rectora del autotransporte federal. Emite la licencia federal de conducir (hoy digital) para operadores de carga, pasaje y turismo en carreteras federales.',
    sitioOficial: 'https://www.gob.mx/sict',
    tramites: ['licencia-federal-de-conducir'],
  },
  {
    slug: 'inm',
    nombre: 'INM',
    nombreCompleto: 'Instituto Nacional de Migración',
    descripcion:
      'Autoridad migratoria de México. Emite las tarjetas de residente temporal y permanente, y atiende los trámites migratorios de las personas extranjeras en el país.',
    sitioOficial: 'https://www.gob.mx/inm',
    tramites: ['residencia-temporal-mexico', 'permiso-salida-de-menores', 'forma-migratoria-multiple', 'visa-de-trabajo-mexico', 'residencia-permanente-mexico'],
  },
  {
    slug: 'dif',
    nombre: 'DIF',
    nombreCompleto: 'Sistema Nacional para el Desarrollo Integral de la Familia',
    descripcion:
      'Opera el Registro Nacional de Obligaciones Alimentarias (RNOA), que concentra la información de personas deudoras y acreedoras de pensión alimenticia.',
    sitioOficial: 'https://www.gob.mx/difnacional',
    tramites: ['constancia-no-deudor-alimentario'],
  },
  {
    slug: 'buen-gobierno',
    nombre: 'Buen Gobierno',
    nombreCompleto: 'Secretaría Anticorrupción y Buen Gobierno',
    descripcion:
      'Antes Secretaría de la Función Pública (SFP). Emite la constancia federal de no inhabilitación, que acredita que una persona no tiene una sanción vigente para trabajar en el servicio público.',
    sitioOficial: 'https://www.gob.mx/buengobierno',
    tramites: ['constancia-de-no-inhabilitacion'],
  },
  {
    slug: 'atdt',
    nombre: 'ATDT',
    nombreCompleto: 'Agencia de Transformación Digital y Telecomunicaciones',
    descripcion:
      'Encabeza la digitalización de trámites del Gobierno de México. Administra Llave MX, la cuenta única para entrar a trámites, becas y servicios en línea.',
    sitioOficial: 'https://www.gob.mx/atdt',
    tramites: ['llave-mx'],
  },
  {
    slug: 'impi',
    nombre: 'IMPI',
    nombreCompleto: 'Instituto Mexicano de la Propiedad Industrial',
    descripcion:
      'Autoridad en propiedad industrial. Registra marcas, avisos comerciales, nombres comerciales y patentes, y otorga el derecho exclusivo de usarlos en México.',
    sitioOficial: 'https://www.gob.mx/impi',
    tramites: ['registro-de-marca-impi'],
  },
  {
    slug: 'imss-bienestar',
    nombre: 'IMSS-Bienestar',
    nombreCompleto: 'Servicios de Salud del Instituto Mexicano del Seguro Social para el Bienestar',
    descripcion:
      'Da atención médica, medicamentos y estudios gratuitos a las personas sin seguridad social en los estados adheridos a este modelo.',
    sitioOficial: 'https://imssbienestar.gob.mx/',
    tramites: ['imss-bienestar'],
  },
  {
    slug: 'gobierno-canada',
    nombre: 'Gobierno de Canadá (IRCC)',
    nombreCompleto: 'Immigration, Refugees and Citizenship Canada (IRCC)',
    descripcion:
      'Dependencia del Gobierno de Canadá que emite las visas de visitante y las autorizaciones electrónicas de viaje (eTA) para quienes viajan desde México.',
    sitioOficial: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
    tramites: ['visa-canadiense'],
  },
  {
    slug: 'union-europea',
    nombre: 'Unión Europea',
    nombreCompleto: 'Unión Europea (Comisión Europea)',
    descripcion:
      'Administra el registro de entradas y salidas (EES) en las fronteras del espacio Schengen y el futuro permiso de viaje ETIAS para quienes no necesitan visa.',
    sitioOficial: 'https://travel-europe.europa.eu/etias',
    tramites: ['etias-viajar-a-europa'],
  },
  {
    slug: 'conavi',
    nombre: 'Conavi',
    nombreCompleto: 'Comisión Nacional de Vivienda',
    descripcion:
      'Opera el programa Vivienda para el Bienestar, para familias sin casa propia ni acceso a crédito de vivienda.',
    sitioOficial: 'https://www.gob.mx/conavi',
    tramites: ['vivienda-para-el-bienestar'],
  },
  {
    slug: 'fovissste',
    nombre: 'FOVISSSTE',
    nombreCompleto: 'Fondo de la Vivienda del ISSSTE',
    descripcion:
      'Da créditos de vivienda a las personas que trabajan para el Estado y aportan a la Subcuenta de Vivienda del ISSSTE.',
    sitioOficial: 'https://www.gob.mx/fovissste',
    tramites: ['credito-fovissste'],
  },
  {
    slug: 'crt',
    nombre: 'CRT',
    nombreCompleto: 'Comisión Reguladora de Telecomunicaciones',
    descripcion:
      'Regula las telecomunicaciones en México. Emitió las reglas para vincular cada línea celular con una persona o empresa y publicó el calendario por último dígito.',
    sitioOficial: 'https://www.gob.mx/crt',
    tramites: ['registro-linea-celular'],
  },
  {
    slug: 'profeco',
    nombre: 'Profeco',
    nombreCompleto: 'Procuraduría Federal del Consumidor',
    descripcion:
      'Atiende las quejas de consumidores contra tiendas y proveedores, y busca un arreglo mediante conciliación.',
    sitioOficial: 'https://www.gob.mx/profeco',
    tramites: ['queja-profeco'],
  },
  {
    slug: 'condusef',
    nombre: 'Condusef',
    nombreCompleto: 'Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros',
    descripcion:
      'Orienta y defiende a los usuarios de bancos, aseguradoras y otras instituciones financieras, y alerta sobre fraudes.',
    sitioOficial: 'https://www.gob.mx/condusef',
    tramites: ['reporte-buro-de-credito'],
  },
  {
    slug: 'cfe',
    nombre: 'CFE',
    nombreCompleto: 'Comisión Federal de Electricidad',
    descripcion:
      'Suministra la energía eléctrica en el país. En su portal y en su app se consulta y se paga el recibo de luz.',
    sitioOficial: 'https://www.cfe.mx/',
    tramites: ['recibo-de-luz-cfe', 'contrato-de-luz-cfe', 'reportar-falla-de-luz-cfe', 'cambio-titular-cfe', 'reconexion-de-luz-cfe', 'revision-medidor-cfe', 'reclamar-danos-aparatos-cfe'],
  },
  {
    slug: 'banjercito',
    nombre: 'Banjercito',
    nombreCompleto: 'Banco Nacional del Ejército, Fuerza Aérea y Armada',
    descripcion:
      'Expide los permisos de importación temporal para vehículos, casas rodantes y embarcaciones con placas extranjeras.',
    sitioOficial: 'https://www.gob.mx/banjercito',
    tramites: ['importacion-temporal-de-vehiculos'],
  },
];

export function getInstitucion(slug: string): Institucion | undefined {
  return INSTITUCIONES.find((i) => i.slug === slug);
}
