const ProductoAPI = {
  KEY: "mercareed_inventario",

  getAll() {
    const raw = localStorage.getItem(this.KEY);
    if (!raw) return [];
    const objetos = JSON.parse(raw);
    return objetos.map((o) => ProductoAPI.fromObject(o));
  },

  fromObject(o) {
    if (o.tipo === "Alimento")
      return new Alimento(
        o.codigoProducto, o.nombreProducto, o.proveedor,
        o.stock, o.precioUnitario, o.categoriaProducto, o.fechaVencimiento
      );
    if (o.tipo === "Tecnologia")
      return new Tecnologia(
        o.codigoProducto, o.nombreProducto, o.proveedor,
        o.stock, o.precioUnitario, o.categoriaProducto, o.garantiaMeses
      );
    return new Producto(
      o.codigoProducto, o.nombreProducto, o.proveedor,
      o.stock, o.precioUnitario, o.categoriaProducto
    );
  },

  _guardar(lista) {
    localStorage.setItem(this.KEY, JSON.stringify(lista.map((p) => p.toObject())));
  },

  agregar(producto) {
    const lista = this.getAll();
    const existe = lista.find((p) => p.codigoProducto === producto.codigoProducto);
    if (existe) return false;
    lista.push(producto);
    this._guardar(lista);
    return true;
  },

  eliminar(codigo) {
    const lista = this.getAll().filter((p) => p.codigoProducto !== codigo);
    this._guardar(lista);
  },

  hallarTotalInventario() {
    return this.getAll().reduce((suma, p) => suma + p.hallarTotalInventario(), 0);
  },
};
