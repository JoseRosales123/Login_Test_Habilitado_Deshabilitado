import {deshabilitar, habilitar} from '../components/login';

test ('boton deshabilitado', ()=> {
    expect(deshabilitar('','paula123')).toBe(true);
});

test ('boton habilitado', ()=> {
    expect(habilitar('paula123','paula123')).toBe(true);
});