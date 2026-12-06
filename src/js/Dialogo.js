export class Dialogo {
  constructor() {
    this.dialogo = document.getElementById('dialogoPersonalizado');
    this.dialogoHeader = document.getElementById('dialogoHeader');
    this.dialogoBody = document.getElementById('dialogoBody');
    this.dialogoBtnPrimary = document.getElementById('dialogoBtnPrimary');
    this.dialogoBtnSecondary = document.getElementById('dialogoBtnSecondary');

    // Eventos
    this.dialogoBtnPrimary.addEventListener('click', () => {
      this.cerrar();
    });
    this.dialogoBtnPrimary.addEventListener('click', () => {
      this.cerrar();

      if (this.onConfirmar) {
        this.onConfirmar();
        this.onConfirmar = null;
      }
    });

    this.dialogoBtnSecondary.addEventListener('click', () => {
      this.onConfirmar = null;
      this.cerrar();
    });
  }

  onConfirmar() {}

  abrir({ titulo, mensaje, tipo, textoBtnPrimary, textoBtnSecondary, onConfirmar = null }) {
    this.dialogoHeader.classList.remove('bg-danger', 'bg-success', 'bg-info', 'text-white', 'bg-warning', 'bg-primary', 'bg-secondary');
    this.dialogoBtnPrimary.classList.remove('btn-danger', 'btn-success', 'btn-info', 'btn-warning', 'btn-primary', 'btn-secondary');
    this.dialogoBtnSecondary.classList.remove('d-none');
    this.onConfirmar = onConfirmar;

    this.dialogoHeader.textContent = titulo;
    this.dialogoBody.textContent = mensaje;
    this.dialogoBtnPrimary.textContent = textoBtnPrimary;
    this.dialogoBtnSecondary.textContent = textoBtnSecondary;

    if (tipo === 'error') {
      this.dialogoHeader.classList.add('bg-danger', 'text-white');
      this.dialogoBtnPrimary.classList.add('btn-danger');
      this.dialogoBtnSecondary.classList.add('d-none');
    } else if (tipo === 'success') {
      this.dialogoHeader.classList.add('bg-success', 'text-white');
      this.dialogoBtnPrimary.classList.add('btn-success');
      this.dialogoBtnSecondary.classList.add('d-none');
    } else if (tipo === 'info') {
      this.dialogoHeader.classList.add('bg-info', 'text-white');
      this.dialogoBtnPrimary.classList.add('btn-info');
    } else if (tipo === 'warning') {
      this.dialogoHeader.classList.add('bg-warning', 'text-white');
      this.dialogoBtnPrimary.classList.add('btn-warning');
      this.dialogoBtnSecondary.classList.add('d-none');
    } else if (tipo === 'danger') {
      this.dialogoHeader.classList.add('bg-danger', 'text-white');
      this.dialogoBtnPrimary.classList.add('btn-danger');
    } else if (tipo === 'confirm') {
      this.dialogoHeader.classList.add('bg-primary', 'text-white');
    } else {
      this.dialogoHeader.classList.add('bg-secondary', 'text-white');
      this.dialogoBtnPrimary.classList.add('btn-secondary');
    }

    this.dialogo.classList.add('activo');
  }

  cerrar() {
    this.dialogo.classList.remove('activo');
  }
}
