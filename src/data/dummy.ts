// src/data/dummy.ts

export const EMPRESA = {
  nombre: "Arqteria Estudio",
  periodo: "Enero – Diciembre 2024",
  moneda: "EUR",
}

// ── P&G — CUENTA DE RESULTADOS ─────────────────────────────────

export const pygMensual = [
  { mes: "Ene", ingresos: 72400,  gastos: 58200,  resultado: 14200  },
  { mes: "Feb", ingresos: 68900,  gastos: 55400,  resultado: 13500  },
  { mes: "Mar", ingresos: 95300,  gastos: 67800,  resultado: 27500  },
  { mes: "Abr", ingresos: 88700,  gastos: 64200,  resultado: 24500  },
  { mes: "May", ingresos: 102400, gastos: 71300,  resultado: 31100  },
  { mes: "Jun", ingresos: 115800, gastos: 78900,  resultado: 36900  },
  { mes: "Jul", ingresos: 89200,  gastos: 66400,  resultado: 22800  },
  { mes: "Ago", ingresos: 45600,  gastos: 52100,  resultado: -6500  },
  { mes: "Sep", ingresos: 98700,  gastos: 69800,  resultado: 28900  },
  { mes: "Oct", ingresos: 112300, gastos: 74600,  resultado: 37700  },
  { mes: "Nov", ingresos: 108900, gastos: 72100,  resultado: 36800  },
  { mes: "Dic", ingresos: 134200, gastos: 88400,  resultado: 45800  },
]

export const pygResumen = {
  ingresosTotales:   1132400,
  gastosOperativos:  799200,
  resultadoOperativo: 333200,
  gastosFinancieros:  18400,
  resultadoAntes:    314800,
  impuestos:          78700,
  resultadoNeto:     236100,
  variacionVsAnterior: 18.4, // % vs 2023
}

export const pygDesglose = [
  { concepto: "Honorarios de proyectos",        importe: 1024800, tipo: "ingreso" },
  { concepto: "Trabajos de consultoría",         importe: 89600,   tipo: "ingreso" },
  { concepto: "Otros ingresos de explotación",  importe: 18000,   tipo: "ingreso" },
  { concepto: "Sueldos y salarios",              importe: 412300,  tipo: "gasto"   },
  { concepto: "Seguridad social empresa",        importe: 98200,   tipo: "gasto"   },
  { concepto: "Alquiler de oficinas",            importe: 64800,   tipo: "gasto"   },
  { concepto: "Servicios profesionales ext.",   importe: 88400,   tipo: "gasto"   },
  { concepto: "Amortizaciones",                 importe: 42600,   tipo: "gasto"   },
  { concepto: "Suministros y comunicaciones",   importe: 28900,   tipo: "gasto"   },
  { concepto: "Software y licencias",           importe: 34200,   tipo: "gasto"   },
  { concepto: "Seguros",                        importe: 18400,   tipo: "gasto"   },
  { concepto: "Otros gastos de explotación",    importe: 11400,   tipo: "gasto"   },
]

// ── BALANCE ────────────────────────────────────────────────────

export const balance = {
  activo: {
    corriente: [
      { cuenta: "Clientes y deudores",         importe: 198400 },
      { cuenta: "Tesorería y equivalentes",    importe: 124600 },
      { cuenta: "Inversiones financieras c/p", importe: 45000  },
      { cuenta: "Otros activos corrientes",    importe: 12300  },
    ],
    noCorriente: [
      { cuenta: "Inmovilizado material neto",  importe: 89400  },
      { cuenta: "Inmovilizado intangible",     importe: 34200  },
      { cuenta: "Depósitos y fianzas",         importe: 18000  },
    ],
  },
  pasivo: {
    corriente: [
      { cuenta: "Proveedores y acreedores",    importe: 87600  },
      { cuenta: "Deudas bancarias c/p",        importe: 45000  },
      { cuenta: "Hacienda pública acreedora",  importe: 62400  },
      { cuenta: "Otros pasivos corrientes",    importe: 18900  },
    ],
    noCorriente: [
      { cuenta: "Deudas bancarias l/p",        importe: 120000 },
      { cuenta: "Otras deudas a largo plazo",  importe: 24000  },
    ],
  },
  patrimonio: {
    partidas: [
      { cuenta: "Capital social",              importe: 50000  },
      { cuenta: "Reservas",                    importe: 78000  },
      { cuenta: "Resultado del ejercicio",     importe: 236100 },
    ],
  },
}

// Totales calculados
export const balanceTotales = {
  activoCorriente:    380300,
  activoNoCorriente:  141600,
  totalActivo:        521900,
  pasivoCorriente:    213900,
  pasivoNoCorriente:  144000,
  totalPasivo:        357900,
  totalPatrimonio:    364100,
  totalPasivoPatrimonio: 521900, // debe = totalActivo
}

// Comparativa vs año anterior (2023)
export const balanceComparativa = {
  totalActivo2023:     468200,
  totalPasivo2023:     334100,
  totalPatrimonio2023: 134100,
}

// ── CASH FLOW ─────────────────────────────────────────────────

export const cashFlowMensual = [
  { mes: "Ene", cobros: 68400,  pagos: 61200,  neto: 7200   },
  { mes: "Feb", cobros: 82100,  pagos: 58900,  neto: 23200  },
  { mes: "Mar", cobros: 91400,  pagos: 72300,  neto: 19100  },
  { mes: "Abr", cobros: 74800,  pagos: 68400,  neto: 6400   },
  { mes: "May", cobros: 108200, pagos: 74100,  neto: 34100  },
  { mes: "Jun", cobros: 98700,  pagos: 82300,  neto: 16400  },
  { mes: "Jul", cobros: 112400, pagos: 69800,  neto: 42600  },
  { mes: "Ago", cobros: 34200,  pagos: 54100,  neto: -19900 },
  { mes: "Sep", cobros: 78900,  pagos: 71200,  neto: 7700   },
  { mes: "Oct", cobros: 124600, pagos: 78400,  neto: 46200  },
  { mes: "Nov", cobros: 118300, pagos: 74900,  neto: 43400  },
  { mes: "Dic", cobros: 142800, pagos: 91200,  neto: 51600  },
]

export const cashFlowResumen = {
  cobrosTotal:          1134800,
  pagosTotal:           856800,
  flujoOperativo:       278000,
  flujoInversor:        -48400,
  flujoFinanciador:     -32000,
  flujoNeto:            197600,
  saldoInicioAnio:      -73000,
  saldoFinalAnio:       124600,
}

export const cashFlowAcumulado = cashFlowMensual.reduce((acc, mes, i) => {
  const anterior = i === 0 ? -73000 : acc[i - 1].saldo
  acc.push({ mes: mes.mes, saldo: anterior + mes.neto })
  return acc
}, [] as { mes: string; saldo: number }[])

// ── RATIOS ────────────────────────────────────────────────────

export const ratios = {
  margenBruto: {
    valor: 29.4,
    unidad: "%",
    descripcion: "Resultado neto / Ingresos totales",
    tendencia: [22.1, 24.8, 26.3, 28.9, 29.4],
    anos: ["2020", "2021", "2022", "2023", "2024"],
    variacion: +0.5,
    interpretacion: "positivo",
  },
  rentabilidad: {
    valor: 20.8,
    unidad: "%",
    descripcion: "Resultado operativo / Ingresos totales",
    tendencia: [14.2, 16.8, 18.1, 20.3, 20.8],
    anos: ["2020", "2021", "2022", "2023", "2024"],
    variacion: +0.5,
    interpretacion: "positivo",
  },
  liquidez: {
    valor: 1.78,
    unidad: "x",
    descripcion: "Activo corriente / Pasivo corriente",
    tendencia: [1.12, 1.34, 1.48, 1.61, 1.78],
    anos: ["2020", "2021", "2022", "2023", "2024"],
    variacion: +0.17,
    interpretacion: "positivo",
    referencia: "Saludable > 1.5",
  },
  endeudamiento: {
    valor: 68.6,
    unidad: "%",
    descripcion: "Pasivo total / Activo total",
    tendencia: [78.4, 74.2, 72.8, 71.4, 68.6],
    anos: ["2020", "2021", "2022", "2023", "2024"],
    variacion: -2.8,
    interpretacion: "positivo", // bajando es bueno
    referencia: "Objetivo < 65%",
  },
}
