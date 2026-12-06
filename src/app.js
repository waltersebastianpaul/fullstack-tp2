import { ParteManager } from './js/ParteManager.js';
import { ParteUi } from './js/ParteUi.js';
import { Dialogo } from './js/Dialogo.js';

const parteManager = new ParteManager();
const dialogo = new Dialogo();
const parteUi = new ParteUi(parteManager, dialogo);

parteUi.renderPartes();
