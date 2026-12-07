export class ParteUi {
  constructor(parteManager, dialogo) {
    // Dependencias
    this.parteManager = parteManager;
    this.dialogo = dialogo;
    this.parteEditando = null;

    // Elementos del DOM
    this.historialPartesContainer = document.getElementById('historialPartesContainer');
    this.filtroHistorialContainer = document.getElementById('filtroHistorialContainer');
    this.vistaMisPartes = document.getElementById('vistaMisPartes');
    this.vistaDelEquipo = document.getElementById('vistaDelEquipo');
    this.historialVacio = document.getElementById('historialVacio');

    this.fechaInput = document.getElementById('fechaInput');
    this.parteId = document.getElementById('parteId');
    this.equipoInput = document.getElementById('equipoInput');
    this.sucursalInput = document.getElementById('sucursalInput');
    this.hsInicioInput = document.getElementById('hsInicioInput');
    this.hsFinInput = document.getElementById('hsFinInput');
    this.hsTotalesInput = document.getElementById('hsTotalesInput');
    this.combustibleNo = document.getElementById('combustibleNo');
    this.combustibleSi = document.getElementById('combustibleSi');
    this.bloqueCombustible = document.getElementById('bloqueCombustible');
    this.litrosInput = document.getElementById('litrosInput');
    this.tipoCombustibleInput = document.getElementById('tipoCombustibleInput');
    this.observacionesInput = document.getElementById('observacionesInput');
    this.estadoSelect = document.getElementById('estadoSelect');
    this.guardarParte = document.getElementById('guardarParte');
    this.limpiarParte = document.getElementById('limpiarForm');
    this.partesPendientes = document.getElementById('partesPendientes');

    // Eventos
    this.combustibleSi.addEventListener('change', () => {
      this.bloqueCombustible.classList.remove('d-none');
    });
    this.combustibleNo.addEventListener('change', () => {
      this.bloqueCombustible.classList.add('d-none');
      this.litrosInput.value = '';
      this.tipoCombustibleInput.value = '';
    });
    this.vistaMisPartes.addEventListener('change', () => this.renderPartes());
    this.vistaDelEquipo.addEventListener('change', () => this.renderPartes());
    this.equipoInput.addEventListener('change', () => {
      this.actualizarEstadoFiltroEquipo();
      this.renderPartes();
    });

    this.hsInicioInput.addEventListener('input', () => {
      console.log('hsInicioInput.value:', parseInt(this.hsInicioInput.value));
      const hsTotales = this.calcularHorasTotales(this.hsInicioInput.value, this.hsFinInput.value);
      this.hsTotalesInput.value = hsTotales;
    });

    this.hsFinInput.addEventListener('input', () => {
      console.log('hsInicioInput.value:', parseInt(this.hsInicioInput.value));
      const hsTotales = this.calcularHorasTotales(this.hsInicioInput.value, this.hsFinInput.value);
      this.hsTotalesInput.value = hsTotales;
    });

    this.guardarParte.addEventListener('click', () => this.handleGuardarParte());
    this.limpiarParte.addEventListener('click', () => this.limpiarFormulario());
    this.historialPartesContainer.addEventListener('click', (event) => {
      const accion = event.target.dataset.accion;
      const parteId = parseInt(event.target.dataset.id);

      if (accion === 'editar') {
        this.editarParte(parteId);
      } else if (accion === 'estado') {
        this.cambiarEstadoParte(parteId);
      } else if (accion === 'eliminar') {
        this.eliminarParte(parteId);
      }
    });

    this.actualizarEstadoFiltroEquipo();
  }

  actualizarEstadoFiltroEquipo() {
    const hayEquipoSeleccionado = this.equipoInput.value !== '';

    this.vistaDelEquipo.disabled = !hayEquipoSeleccionado;

    // Si se queda sin equipo, volver a "Mis partes".
    if (!hayEquipoSeleccionado && this.vistaDelEquipo.checked) {
      this.vistaMisPartes.checked = true;
    }
  }

  cambiarEstadoParte(parteId) {
    const estado = this.parteManager.cambiarEstadoParte(parteId);
    this.estadoSelect.value = estado;
    this.renderPartes();
  }

  obtenerEstadoParte(parteId) {
    const estadoParte = this.parteManager.obtenerEstadoParte(parteId);
    return estadoParte;
  }

  editarParte(parteId) {
    const parte = this.parteManager.buscarPartePorId(parteId);

    if (parte) {
      this.parteEditando = parte;
      this.fechaInput.value = parte.fecha;
      this.parteId.value = parte.parteId;
      this.equipoInput.value = parte.equipo;
      this.sucursalInput.value = parte.sucursal;
      this.hsInicioInput.value = parte.hsInicio;
      this.hsFinInput.value = parte.hsFin;
      this.hsTotalesInput.value = parte.hsTotales;
      if (parte.litros && parte.tipoCombustible) {
        this.combustibleSi.checked = true;
        this.bloqueCombustible.classList.remove('d-none');
        this.litrosInput.value = parte.litros;
        this.tipoCombustibleInput.value = parte.tipoCombustible;
      } else {
        this.combustibleNo.checked = true;
        this.bloqueCombustible.classList.add('d-none');
        this.litrosInput.value = '';
        this.tipoCombustibleInput.value = '';
      }
      this.observacionesInput.value = parte.observaciones;
      this.estadoSelect.value = parte.estado;
      this.guardarParte.textContent = 'Actualizar parte';
    }

    this.scrollToElement(this.fechaInput);
  }

  scrollToElement(element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  eliminarParte(parteId) {
    const parte = this.parteManager.buscarPartePorId(parteId);
    this.dialogo.abrir({
      titulo: 'Eliminar parte',
      mensaje: `Esta seguro de eliminar el parte del equipo ${parte.equipo.toUpperCase()}.`,
      tipo: 'danger',
      textoBtnPrimary: 'Aceptar',
      textoBtnSecondary: 'Cancelar',

      onConfirmar: () => {
        this.parteManager.eliminarParte(parteId);
        this.renderPartes();

        this.dialogo.abrir({
          titulo: 'Eliminación completada',
          mensaje: `Se ha eliminado el parte número ${parteId}.`,
          tipo: 'success',
          textoBtnPrimary: 'Aceptar',
        });
      },
    });
    this.renderPartes();
  }

  calcularHorasTotales(hsInicio, hsFin) {
    return this.parteManager.calcularHorasTotales(hsInicio, hsFin);
  }

  handleGuardarParte() {
    const fecha = this.fechaInput.value;
    const equipo = this.equipoInput.value;
    const sucursal = this.sucursalInput.value;
    const hsInicio = parseInt(this.hsInicioInput.value);
    const hsFin = parseInt(this.hsFinInput.value);
    const hsTotales = parseInt(this.hsTotalesInput.value);
    const litros = parseFloat(this.litrosInput.value);
    const tipoCombustible = this.tipoCombustibleInput.value;
    const observaciones = this.observacionesInput.value;
    const estado = this.estadoSelect.value;

    const validarCampo = this.validarCampos();

    const campos = {
      fecha: this.fechaInput,
      equipo: this.equipoInput,
      sucursal: this.sucursalInput,
      hsInicio: this.hsInicioInput,
      hsFin: this.hsFinInput,
      estado: this.estadoSelect,
    };

    if (validarCampo !== null) {
      this.dialogo.abrir({
        titulo: 'Campos incompletos',
        mensaje: `Debes completar el campo ${validarCampo.toUpperCase()}.`,
        tipo: 'warning',
        textoBtnPrimary: 'Aceptar',
      });
      this.scrollToElement(campos[validarCampo]);
      return;
    }

    if (this.parteEditando) {
      this.parteManager.editarParte(Number(this.parteId.value), fecha, equipo, sucursal, hsInicio, hsFin, hsTotales, litros, tipoCombustible, observaciones, estado);
      this.dialogo.abrir({
        titulo: 'Edición completada',
        mensaje: `Se ha editado con exito, el parte número ${this.parteId.value}.`,
        tipo: 'success',
        textoBtnPrimary: 'Aceptar',
      });
    } else {
      this.parteManager.agregarParte(fecha, equipo, sucursal, hsInicio, hsFin, hsTotales, litros, tipoCombustible, observaciones, estado);
      this.dialogo.abrir({
        titulo: 'Creación completada',
        mensaje: `Se ha creado un nuevo parte diario, para el equipo ${equipo.toUpperCase()}.`,
        tipo: 'success',
        textoBtnPrimary: 'Aceptar',
      });
    }

    this.limpiarFormulario();
    this.renderPartes();
  }

  validarCampos() {
    const campos = {
      fecha: this.fechaInput.value,
      equipo: this.equipoInput.value,
      sucursal: this.sucursalInput.value,
      hsInicio: this.hsInicioInput.value,
      hsFin: this.hsFinInput.value,
      estado: this.estadoSelect.value,
    };

    // return dentro de forEach() no termina la función externa.
    // return dentro de un for...of sí termina la función en la que está escrito.
    for (const [key, value] of Object.entries(campos)) {
      const vacio = String(value ?? '').trim() === '';

      if (vacio) {
        return key;
      }
    }

    return null;
  }

  limpiarFormulario() {
    this.parteEditando = null;
    this.fechaInput.value = '';
    this.parteId.value = '';
    this.equipoInput.value = '';
    this.sucursalInput.value = '';
    this.hsInicioInput.value = '';
    this.hsFinInput.value = '';
    this.hsTotalesInput.value = '';
    this.litrosInput.value = '';
    this.tipoCombustibleInput.value = '';
    this.observacionesInput.value = '';
    this.estadoSelect.value = 'Pendiente';
    this.guardarParte.textContent = 'Guardar parte';
  }

  renderPartes() {
    this.historialPartesContainer.innerHTML = ''; // Limpiar el contenedor antes de renderizar
    const vista = this.vistaMisPartes.checked ? 'vistaMisPartes' : 'vistaDelEquipo';
    const partes = this.listarVistaHistorial(vista);
    partes.forEach((parte) => {
      this.historialPartesContainer.append(this.crearParteItem(parte));
    });

    this.partesPendientes.textContent = `Partes pendientes: ${this.parteManager.obtenerPartesPendientes().length}`;

    this.estado;
  }

  listarVistaHistorial(vista) {
    const equipoSeleccionado = this.equipoInput.value; // Obtener el valor del input de equipo
    return this.parteManager.listarPartes().filter((p) => {
      if (vista === 'vistaMisPartes') {
        return p;
      } else if (vista === 'vistaDelEquipo') {
        return p.equipo === equipoSeleccionado; // Filtrar por equipo seleccionado en el input
      }
      return false;
    });
  }

  crearParteItem(parte) {
    const parteItem = document.createElement('div');
    parteItem.classList.add('card', 'shadow-sm');
    parteItem.dataset.id = parte.parteId;

    const detalle = this.crearInfoDetalle(parte);
    parteItem.appendChild(detalle);

    //this.limpiarFormulario();
    return parteItem;
  }

  crearInfoDetalle(parte) {
    const detalleContainer = document.createElement('div');
    detalleContainer.classList.add('card', 'shadow-sm');
    detalleContainer.id = `detalle-${parte.parteId}`;
    detalleContainer.innerHTML = `
      
            <div class="card-body">
              <div class="d-flex justify-content-between">
                <div>
                  <div class="fw-bold">${parte.fecha}</div>
                  <div class="text-muted small">${parte.equipo}</div>
                </div>

                <div class="d-flex align-items-start gap-2">
                  <span class="badge text-bg-warning">${parte.estado}</span>

                  <div class="dropdown">
                    <button class="btn btn-sm btn-light" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                      <i class="bi bi-three-dots-vertical"></i>
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end">
                      <li>
                        <button 
                          class="dropdown-item" 
                          data-accion="editar" 
                          data-id="${parte.parteId}"
                        >
                          Editar
                        </button>
                      </li>
                      <li>
                        <button 
                          class="dropdown-item" 
                          data-accion="estado" 
                          data-id="${parte.parteId}"
                        >
                          Marcar ${parte.estado === 'Visto' ? 'Pendiente' : 'Visto'}
                        </button>
                      </li>
                      <li>
                        <button
                          class="dropdown-item text-danger"
                          data-accion="eliminar"
                          data-id="${parte.parteId}"
                        >
                          Eliminar
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="text-muted small mt-2">Combustible: ${parte.litros ? `${parte.litros} L` : 'No registrado'} &middot; Hs: ${parte.hsTotales}</div>

              <div class="text-muted small mt-2">Observaciones: ${parte.observaciones ? parte.observaciones : 'No registrado'}</div>
            </div>
          
    `;
    return detalleContainer;
  }
}
