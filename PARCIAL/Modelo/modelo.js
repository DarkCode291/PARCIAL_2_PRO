class Producto {
  constructor(codigoProducto, nombreProducto, proveedor, stock, precioUnitario, categoriaProducto) {
    this.codigoProducto    = codigoProducto;
    this.nombreProducto    = nombreProducto;
    this.proveedor         = proveedor;
    this.stock             = parseInt(stock);
    this.precioUnitario    = parseFloat(precioUnitario);
    this.categoriaProducto = categoriaProducto;
    this.tipo              = "Producto";
  }

  calculaPrecioFinal() {
    const descuentos = { A: 0.05, L: 0.08, T: 0.10, R: 0.15 };
    const desc = descuentos[this.categoriaProducto] || 0;
    const subtotal = this.precioUnitario * this.stock;
    return subtotal - subtotal * desc;
  }

  hallarTotalInventario() {
    return this.calculaPrecioFinal();
  }

  toObject() {
    return {
      tipo:              this.tipo,
      codigoProducto:    this.codigoProducto,
      nombreProducto:    this.nombreProducto,
      proveedor:         this.proveedor,
      stock:             this.stock,
      precioUnitario:    this.precioUnitario,
      categoriaProducto: this.categoriaProducto,
    };
  }
}

class Alimento extends Producto {
  constructor(codigoProducto, nombreProducto, proveedor, stock, precioUnitario, categoriaProducto, fechaVencimiento) {
    super(codigoProducto, nombreProducto, proveedor, stock, precioUnitario, categoriaProducto);
    this.fechaVencimiento = fechaVencimiento;
    this.tipo = "Alimento";
  }

  calculaPrecioFinal() {
    return super.calculaPrecioFinal();
  }

  toObject() {
    return { ...super.toObject(), tipo: "Alimento", fechaVencimiento: this.fechaVencimiento };
  }
}

class Tecnologia extends Producto {
  constructor(codigoProducto, nombreProducto, proveedor, stock, precioUnitario, categoriaProducto, garantiaMeses) {
    super(codigoProducto, nombreProducto, proveedor, stock, precioUnitario, categoriaProducto);
    this.garantiaMeses = parseInt(garantiaMeses);
    this.tipo = "Tecnologia";
  }

  calculaPrecioFinal() {
    return super.calculaPrecioFinal();
  }

  toObject() {
    return { ...super.toObject(), tipo: "Tecnologia", garantiaMeses: this.garantiaMeses };
  }
}
