export const duplicateChargeCase = `
Cliente: "Ayer a las 21:13 intenté pagar en Carrefour, falló una vez, repetí y ahora veo dos consumos de ARS 48.200.
Estoy preocupado porque no sé si fue error o fraude. Mi transacción es txn_001 y mi cliente cust_001."
`.trim();

export const fraudCase = `
Cliente: "No reconozco una compra internacional en USD 420. Nunca viajé y además recibí un SMS de validación que no aprobé.
Mi cliente es cust_002 y la transacción es txn_893."
`.trim();

export const debtCase = `
Cliente: "Tengo una deuda vencida hace 18 días y necesito saber si ya fui derivado o si existe algún plan de pago.
Mi cliente es cust_300."
`.trim();
