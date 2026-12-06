/*

fecha - date
parteId - number
equipo - string
sucursal - string
hsInicio - number
hsFin - number
hsTotales - number
litros - number
tipoCombustible - string
observaciones - string
estado - string
*/

export class ParteDiario {
  constructor(
    fecha,
    parteId,
    equipo,
    sucursal,
    hsInicio,
    hsFin,
    hsTotales,
    litros,
    tipoCombustible,
    observaciones,
    estado,
  ) {
    this.fecha = fecha;
    this.parteId = parteId;
    this.equipo = equipo;
    this.sucursal = sucursal;
    this.hsInicio = hsInicio;
    this.hsFin = hsFin;
    this.hsTotales = hsTotales;
    this.litros = litros;
    this.tipoCombustible = tipoCombustible;
    this.observaciones = observaciones;
    this.estado = estado;
  }
}
