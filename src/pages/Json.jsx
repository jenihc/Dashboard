import dados from '../data/dados.json';
import React, { useReducer } from 'react';

export default function Json() {

    const comodos = dados.residencia;

    const estadoInicial = {};

    Object.entries(comodos).forEach(([chaveComodo, comodo]) => {
        comodo.dispositivos.forEach((dispositivo) => {
            estadoInicial[dispositivo.id] = dispositivo.estado.ligado;
        });
    });

    function reducer(state, action) {
        switch (action.type) {
            case 'TOGGLE_DISPOSITIVO':
                return {
                    ...state,
                    [action.payload]: !state[action.payload],
                };
            default:
                return state;
        }
    }

    const [estadoDispositivos, dispatch] = useReducer(reducer, estadoInicial);

    return (
        <div>
            <h1>Página JSON com useReducer</h1>
            <br />
            <h5>Residência</h5>
            <ul>
                {Object.entries(comodos).map(([chaveComodo, comodo]) => (
                    <div key={chaveComodo}>
                        <h2>{comodo.nome}</h2>
                        {comodo.dispositivos.map((dispositivo) => (
                            <div key={dispositivo.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
                                <h3>{dispositivo.nome}</h3>
                                <p>Tipo: {dispositivo.tipo}</p>
                                <p>Estado: {estadoDispositivos[dispositivo.id] ? 'Ligado' : 'Desligado'}</p>
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'TOGGLE_DISPOSITIVO', payload: dispositivo.id })
                                    }
                                >
                                    {estadoDispositivos[dispositivo.id] ? 'Desligar' : 'Ligar'}
                                </button>
                            </div>
                        ))}
                    </div>
                ))}
            </ul>
        </div>
    );
}
