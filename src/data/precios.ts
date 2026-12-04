// src/data/precios.ts
// Única fuente de verdad para honorarios profesionales de divorcios.ar

export const PRECIOS = {
  mutuoCuotas: {
    valor: 125000,
    formateado: '$125.000',
    conPeriodo: '12 cuotas de $125.000',
    total12Cuotas: '$1.500.000',
    lista: '$150.000',
    ahorro: '$25.000',
  },
  mutuoContado: {
    valor: 949000,
    formateado: '$949.000',
    tachado: '$1.500.000',
    ahorro: '$551.000',
  },
  unilateralCuotas: {
    valor: 149900,
    formateado: '$149.900',
    conPeriodo: '12 cuotas de $149.900',
    total12Cuotas: '$1.788.000',
    lista: '$189.000',
    ahorro: '$39.100',
  },
  unilateralContado: {
    valor: 1249000,
    formateado: '$1.249.000',
    tachado: '$1.780.000',
    ahorro: '$531.000',
  },
} as const;
