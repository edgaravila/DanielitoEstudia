const patrones = [
  // Patrón 1: ax + b = c
  {
    nombre: "ax + b = c",
    generar: () => {
      const a = rand(1, 10), b = rand(1, 10), x = rand(1, 10);
      const c = a * x + b;
      return {
        a, b, c, solucion: x,
        pasos: [
          {
            accion: `Restar ${b} a ambos lados`,
            actualizar: (e) => { e.c -= e.b; e.b = null; }
          },
          {
            accion: `Dividir ambos lados por ${a}`,
            actualizar: (e) => { e.c /= e.a; e.a = 1; }
          }
        ],
        render: (e) => `${e.a}x${e.b !== null ? ' + ' + e.b : ''} = ${e.c}`
      };
    }
  },

  // Patrón 2: ax - b = c
  {
    nombre: "ax - b = c",
    generar: () => {
      const a = rand(1, 10), b = rand(1, 10), x = rand(1, 10);
      const c = a * x - b;
      return {
        a, b, c, solucion: x,
        pasos: [
          {
            accion: `Sumar ${b} a ambos lados`,
            actualizar: (e) => { e.c += e.b; e.b = null; }
          },
          {
            accion: `Dividir ambos lados por ${a}`,
            actualizar: (e) => { e.c /= e.a; e.a = 1; }
          }
        ],
        render: (e) => `${e.a}x${e.b !== null ? ' - ' + e.b : ''} = ${e.c}`
      };
    }
  },

  // Patrón 3: (x + a)/b = c
  {
    nombre: "(x + a)/b = c",
    generar: () => {
      const a = rand(1, 10), b = rand(2, 5), x = rand(1, 10);
      const c = (x + a) / b;
      return {
        a, b, c, solucion: x,
        pasos: [
          {
            accion: `Multiplicar ambos lados por ${b}`,
            actualizar: (e) => { e.c *= e.b; e.b = 1; }
          },
          {
            accion: `Restar ${a} a ambos lados`,
            actualizar: (e) => { e.c -= e.a; e.a = null; }
          }
        ],
        render: (e) => `(x${e.a !== null ? ' + ' + e.a : ''}) / ${e.b} = ${e.c}`
      };
    }
  },

  // Patrón 4: ax + b = dx + e
  {
    nombre: "ax + b = dx + e",
    generar: () => {
      let a, d, x, b, e;
      do {
        a = rand(1, 5);
        d = rand(1, 5);
        x = rand(1, 10);
        b = rand(0, 5);
        e = a * x + b - d * x;
      } while (a === d && b === 0 && e === 0);

      return {
        a, b, d, e, solucion: x,
        pasos: [
          {
            accion: `Restar ${d}x de ambos lados`,
            actualizar: (e) => { e.a -= e.d; e.d = 0; }
          },
          {
            accion: `Restar ${b} a ambos lados`,
            actualizar: (e) => { e.e -= e.b; e.b = null; }
          },
          {
            accion: `Dividir ambos lados por ${e.a}`,
            actualizar: (e) => { e.e /= e.a; e.a = 1; }
          }
        ],
        render: (e) => `${e.a}x${e.b !== null ? ' + ' + e.b : ''} = ${e.d}x + ${e.e}`
      };
    }
  },

  // Patrón 5: (x - a)/b = c
  {
    nombre: "(x - a)/b = c",
    generar: () => {
      const a = rand(1, 10), b = rand(2, 5), x = rand(1, 10);
      const c = (x - a) / b;
      return {
        a, b, c, solucion: x,
        pasos: [
          {
            accion: `Multiplicar ambos lados por ${b}`,
            actualizar: (e) => { e.c *= e.b; e.b = 1; }
          },
          {
            accion: `Sumar ${a} a ambos lados`,
            actualizar: (e) => { e.c += e.a; e.a = null; }
          }
        ],
        render: (e) => `(x${e.a !== null ? ' - ' + e.a : ''}) / ${e.b} = ${e.c}`
      };
    }
  },

  // Patrón 6: x - a = c
  {
    nombre: "x - a = c",
    generar: () => {
      const a = rand(1, 10), x = rand(1, 10);
      const c = x - a;
      return {
        a, c, solucion: x,
        pasos: [
          {
            accion: `Sumar ${a} a ambos lados`,
            actualizar: (e) => { e.c += e.a; e.a = null; }
          }
        ],
        render: (e) => `x${e.a !== null ? ' - ' + e.a : ''} = ${e.c}`
      };
    }
  },

  // Patrón 7: x + a = c
  {
    nombre: "x + a = c",
    generar: () => {
      const a = rand(1, 10), x = rand(1, 10);
      const c = x + a;
      return {
        a, c, solucion: x,
        pasos: [
          {
            accion: `Restar ${a} a ambos lados`,
            actualizar: (e) => { e.c -= e.a; e.a = null; }
          }
        ],
        render: (e) => `x${e.a !== null ? ' + ' + e.a : ''} = ${e.c}`
      };
    }
  },

  // Patrón 8: x/a = c
  {
    nombre: "x/a = c",
    generar: () => {
      const a = rand(2, 10), x = rand(1, 10);
      const c = x / a;
      return {
        a, c, solucion: x,
        pasos: [
          {
            accion: `Multiplicar ambos lados por ${a}`,
            actualizar: (e) => { e.c *= e.a; e.a = 1; }
          }
        ],
        render: (e) => `x / ${e.a} = ${e.c}`
      };
    }
  },

  // Patrón 9: x/a + b = c
  {
    nombre: "x/a + b = c",
    generar: () => {
      const a = rand(2, 10), b = rand(1, 10), x = rand(1, 10);
      const c = x / a + b;
      return {
        a, b, c, solucion: x,
        pasos: [
          {
            accion: `Restar ${b} a ambos lados`,
            actualizar: (e) => { e.c -= e.b; e.b = null; }
          },
          {
            accion: `Multiplicar ambos lados por ${a}`,
            actualizar: (e) => { e.c *= e.a; e.a = 1; }
          }
        ],
        render: (e) => `x / ${e.a}${e.b !== null ? ' + ' + e.b : ''} = ${e.c}`
      };
    }
  },

  // Patrón 10: a(x + b) = c
  {
    nombre: "a(x + b) = c",
    generar: () => {
      const a = rand(1, 10), b = rand(1, 10), x = rand(1, 10);
      const c = a * (x + b);
      return {
        a, b, c, solucion: x,
        pasos: [
          {
            accion: `Dividir ambos lados por ${a}`,
            actualizar: (e) => { e.c /= e.a; e.a = 1; }
          },
          {
            accion: `Restar ${b} a ambos lados`,
            actualizar: (e) => { e.c -= e.b; e.b = null; }
          }
        ],
        render: (e) => `${e.a}(x${e.b !== null ? ' + ' + e.b : ''}) = ${e.c}`
      };
    }
  }
];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
