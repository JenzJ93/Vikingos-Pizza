# Vikingos Pizza – Sistema Web de Pedidos (v2.0 Reingeniería)

Aplicación web modular para pedidos en línea de **Vikingos Pizza** (Soacha - Cundinamarca), desarrollada bajo principios de reingeniería de software (SWEBOK v3.0) para la asignatura **Mantenimiento de Software** (Corporación Universitaria Iberoamericana).

## Estructura Modular
- `index.html`: Estructura semántica HTML5 desacoplada.
- `css/styles.css`: Hoja de estilos corporativa (#050505 / #ff7a00) extraída del monolito v1.0.
- `js/menu.js`: Catálogo dinámico, filtro por categorías (HU-02) y personalización de tamaño/masa (HU-04).
- `js/cart.js`: Carrito lateral, cálculo de domicilio gratis desde $60.000 COP (HU-03) y control de cantidad mínima 1 (HU-05).
- `js/validation.js`: Validación preventiva de celular colombiano (10 dígitos) y dirección en checkout (HU-01).
- `js/app.js`: Inicialización de eventos, modales y orquestación general.