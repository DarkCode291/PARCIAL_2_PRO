const ProductoView = {

  renderTabla(productos) {
    const container = document.getElementById("tablaContainer");

    if (productos.length === 0) {
      container.innerHTML = `<p class="empty">Aún no hay productos registrados.</p>`;
      return;
    }

    const descMap = { A: "5%", L: "8%", T: "10%", R: "15%" };

    const filas = productos.map((p) => {
      const precioFinal = p.calculaPrecioFinal().toFixed(2);

      const extraInfo =
        p.tipo === "Alimento"
          ? `<br/><small>Vence: ${p.fechaVencimiento || "N/A"}</small>`
          : p.tipo === "Tecnologia"
          ? `<br/><small>Garantía: ${p.garantiaMeses} meses</small>`
          : "";

      return `
        <tr>
          <td>${p.codigoProducto}</td>
          <td>${p.nombreProducto}${extraInfo}</td>
          <td>${p.tipo}</td>
          <td>${p.categoriaProducto} — ${descMap[p.categoriaProducto]}</td>
          <td>${p.stock}</td>
          <td>$${p.precioUnitario.toFixed(2)}</td>
          <td><strong>$${precioFinal}</strong></td>
          <td>
            <button onclick="AppController.eliminarProducto('${p.codigoProducto}')">
              Eliminar
            </button>
          </td>
        </tr>`;
    }).join("");

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Tipo</th>
            <th>Categoría</th>
            <th>Stock</th>
            <th>Precio Unit.</th>
            <th>Precio Final</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>`;
  },

  renderStats(productos, totalInventario) {
    document.getElementById("stat-total").textContent = productos.length;
    document.getElementById("stat-ali").textContent   = productos.filter((p) => p.tipo === "Alimento").length;
    document.getElementById("stat-tec").textContent   = productos.filter((p) => p.tipo === "Tecnologia").length;
    document.getElementById("stat-inv").textContent   = "$" + totalInventario.toFixed(2);
    document.getElementById("totalInventario").textContent = "$" + totalInventario.toFixed(2);
  },

  actualizarCamposExtra(tipo) {
    document.getElementById("camposAlimento").style.display  = tipo === "Alimento"   ? "block" : "none";
    document.getElementById("camposTecnologia").style.display = tipo === "Tecnologia" ? "block" : "none";
  },

  mostrarToast(mensaje, esExito = false) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.className   = "toast show" + (esExito ? " success" : "");
    setTimeout(() => (toast.className = "toast"), 2800);
  },

  limpiarFormulario() {
    ["codigo", "nombre", "proveedor", "stock", "precio",
     "fechaVenc", "garantia"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    document.getElementById("tipoProd").value  = "Producto";
    document.getElementById("categoria").value = "A";
    this.actualizarCamposExtra("Producto");
  },
};
