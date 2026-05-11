const AppController = {

  init() {
    this.refrescar();
  },

  refrescar() {
    const productos       = ProductoAPI.getAll();
    const totalInventario = ProductoAPI.hallarTotalInventario();
    ProductoView.renderTabla(productos);
    ProductoView.renderStats(productos, totalInventario);
  },

  cambiarTipo() {
    const tipo = document.getElementById("tipoProd").value;
    ProductoView.actualizarCamposExtra(tipo);
    if (tipo === "Alimento")   document.getElementById("categoria").value = "A";
    if (tipo === "Tecnologia") document.getElementById("categoria").value = "T";
  },

  agregarProducto() {
    const tipo      = document.getElementById("tipoProd").value;
    const codigo    = document.getElementById("codigo").value.trim();
    const nombre    = document.getElementById("nombre").value.trim();
    const proveedor = document.getElementById("proveedor").value.trim();
    const stock     = document.getElementById("stock").value;
    const precio    = document.getElementById("precio").value;
    const cat       = document.getElementById("categoria").value;

    if (!codigo || !nombre || !proveedor || !stock || !precio) {
      ProductoView.mostrarToast("⚠ Completa todos los campos obligatorios.");
      return;
    }
    if (parseFloat(precio) <= 0 || parseInt(stock) < 0) {
      ProductoView.mostrarToast("⚠ Precio debe ser mayor a 0 y stock no negativo.");
      return;
    }

    let producto;
    if (tipo === "Alimento") {
      const fecha = document.getElementById("fechaVenc").value;
      producto = new Alimento(codigo, nombre, proveedor, stock, precio, cat, fecha);
    } else if (tipo === "Tecnologia") {
      const garantia = document.getElementById("garantia").value || 0;
      producto = new Tecnologia(codigo, nombre, proveedor, stock, precio, cat, garantia);
    } else {
      producto = new Producto(codigo, nombre, proveedor, stock, precio, cat);
    }

    const guardado = ProductoAPI.agregar(producto);
    if (!guardado) {
      ProductoView.mostrarToast(`⚠ Ya existe un producto con el código "${codigo}".`);
      return;
    }

    ProductoView.mostrarToast(`✓ "${nombre}" agregado correctamente.`, true);
    ProductoView.limpiarFormulario();
    this.refrescar();
  },

  eliminarProducto(codigo) {
    if (!confirm(`¿Eliminar el producto con código "${codigo}"?`)) return;
    ProductoAPI.eliminar(codigo);
    ProductoView.mostrarToast("Producto eliminado.", true);
    this.refrescar();
  },
};

document.addEventListener("DOMContentLoaded", () => AppController.init());
