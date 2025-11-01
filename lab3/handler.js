'use strict';

module.exports.operaciones = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    const { operacion, a, b } = body;

    if (typeof a !== 'number' || typeof b !== 'number') {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Debes enviar dos números válidos: a y b' }),
      };
    }

    let resultado;

    switch (operacion) {
      case 'suma':
        resultado = a + b;
        break;
      case 'resta':
        resultado = a - b;
        break;
      case 'multiplicacion':
        resultado = a * b;
        break;
      case 'division':
        resultado = b !== 0 ? a / b : 'Error: división por cero';
        break;
      default:
        return {
          statusCode: 400,
          body: JSON.stringify({ error: 'Operación no válida. Usa: suma, resta, multiplicacion o division.' }),
        };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ resultado }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error procesando la solicitud', detalle: error.message }),
    };
  }
};
