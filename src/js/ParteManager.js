import { ParteDiario } from './ParteDiario.js';

export class ParteManager {
  constructor() {
    this.partes = [
      {
        parteId: 1,
        fecha: '2026-12-01',
        equipo: 'Equipo A',
        sucursal: 'Sucursal 1',
        hsInicio: 20000,
        hsFin: 20158,
        hsTotales: 158,
        litros: 50,
        tipoCombustible: 'Nafta',
        observaciones: 'Datos precargados desde el array en ParteManager.js',
        estado: 'Visto',
      },
      {
        parteId: 2,
        fecha: '2026-12-02',
        equipo: 'Equipo B',
        sucursal: 'Sucursal 2',
        hsInicio: 20158,
        hsFin: 20200,
        hsTotales: 42,
        litros: 30,
        tipoCombustible: 'Nafta',
        observaciones: 'Datos precargados desde el array en ParteManager.js',
        estado: 'Visto',
      },
      {
        parteId: 3,
        fecha: '2026-12-03',
        equipo: 'Equipo B',
        sucursal: 'Sucursal 3',
        hsInicio: 20200,
        hsFin: 20300,
        hsTotales: 100,
        litros: 60,
        tipoCombustible: 'Diesel',
        observaciones: 'Datos precargados desde el array en ParteManager.js',
        estado: 'Pendiente',
      },
    ];
    this.nextId = 4;
  }

  buscarPartePorId(parteId) {
    return this.partes.find((p) => p.parteId === parteId);
  }

  agregarParte(fecha, equipo, sucursal, hsInicio, hsFin, hsTotales, litros, tipoCombustible, observaciones, estado) {
    const newParte = new ParteDiario(fecha, this.nextId, equipo, sucursal, hsInicio, hsFin, hsTotales, litros, tipoCombustible, observaciones, estado);
    this.nextId++;
    this.partes.push(newParte);
  }

  editarParte(parteId, fecha, equipo, sucursal, hsInicio, hsFin, hsTotales, litros, tipoCombustible, observaciones, estado) {
    const parte = this.buscarPartePorId(parteId);

    parte.fecha = fecha;
    parte.equipo = equipo;
    parte.sucursal = sucursal;
    parte.hsInicio = hsInicio;
    parte.hsFin = hsFin;
    parte.hsTotales = hsTotales;
    parte.litros = litros;
    parte.tipoCombustible = tipoCombustible;
    parte.observaciones = observaciones;
    parte.estado = estado;
  }

  eliminarParte(parteId) {
    this.partes = this.partes.filter((p) => p.parteId !== parteId);
  }

  marcarParteVisto(parteId) {
    const parte = this.buscarPartePorId(parteId);
    if (parte) {
      parte.estado = 'Visto';
    }
  }

  cambiarEstadoParte(parteId) {
    const parte = this.buscarPartePorId(parteId);
    if (parte.estado === 'Visto') {
      parte.estado = 'Pendiente';
    } else {
      parte.estado = 'Visto';
    }
    return parte ? !parte.estado : null;
  }

  obtenerEstadoParte(parteId) {
    const parte = this.buscarPartePorId(parteId);
    return parte ? parte.estado : null;
  }

  obtenerPartesPendientes() {
    return this.partes.filter((p) => p.estado !== 'Visto');
  }

  listarPartes() {
    return this.partes;
  }

  calcularHorasTotales(hsInicio, hsFin) {
    return hsFin - hsInicio;
  }
}
