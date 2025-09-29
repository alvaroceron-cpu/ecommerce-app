// ordersController.js
function crearPedido(pedido) {
  if (!pedido.producto || !pedido.cantidad) {
    throw new Error("Datos del pedido incompletos");
  }
  console.log("Pedido creado:", pedido);
}

module.exports = { crearPedido };
