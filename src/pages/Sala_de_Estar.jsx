import dados from '../data/dados.json'
import React, { useReducer } from 'react'

export default function Sala_de_Estar() {
  const sala = dados.residencia.sala_de_estar

  function criarEstadoInicial() {
    const salvo = localStorage.getItem('estadoDispositivosSala')
    if (salvo) {
      return JSON.parse(salvo)
    }
    const inicial = {}
    sala.dispositivos.forEach((d) => {
      inicial[d.id] = { ...d.estado }
    })
    return inicial
  }

  function reducer(state, action) {
    let novoEstado
    switch (action.type) {
      case 'TOGGLE_DISPOSITIVO':
        novoEstado = {
          ...state,
          [action.payload]: {
            ...state[action.payload],
            ligado: !state[action.payload].ligado
          }
        }
        break
      case 'SET_INTENSIDADE':
        novoEstado = {
          ...state,
          [action.payload.id]: {
            ...state[action.payload.id],
            intensidade: action.payload.valor
          }
        }
        break
      case 'SET_COR':
        novoEstado = {
          ...state,
          [action.payload.id]: {
            ...state[action.payload.id],
            cor: action.payload.valor
          }
        }
        break
      case 'SET_VOLUME':
        novoEstado = {
          ...state,
          [action.payload.id]: {
            ...state[action.payload.id],
            volume: action.payload.valor
          }
        }
        break
      case 'SET_TEMPERATURA':
        novoEstado = {
          ...state,
          [action.payload.id]: {
            ...state[action.payload.id],
            temperatura: action.payload.valor
          }
        }
        break
      case 'SET_MODO':
        novoEstado = {
          ...state,
          [action.payload.id]: {
            ...state[action.payload.id],
            modo: action.payload.valor
          }
        }
        break
      default:
        return state
    }
    
    localStorage.setItem('estadoDispositivosSala', JSON.stringify(novoEstado))
    return novoEstado
  }

  const [estadoDispositivos, dispatch] = useReducer(
    reducer,
    {},
    criarEstadoInicial
  )

  
  function renderControles(dispositivo, estado) {
    const controles = []

    
    controles.push(
      <button
        key="toggle"
        onClick={() =>
          dispatch({ type: 'TOGGLE_DISPOSITIVO', payload: dispositivo.id })
        }
        style={{
          backgroundColor: estado.ligado ? '#f44336' : '#4CAF50',
          color: 'white',
          padding: '5px 10px',
          marginBottom: '8px',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {estado.ligado ? 'Desligar' : 'Ligar'}
      </button>
    )

    
    if (dispositivo.tipo === 'luz' && dispositivo.config?.dimmerizavel) {
      controles.push(
        <div key="intensidade">
          <label>Intensidade: {estado.intensidade}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={estado.intensidade}
            onChange={(e) =>
              dispatch({
                type: 'SET_INTENSIDADE',
                payload: { id: dispositivo.id, valor: parseInt(e.target.value) }
              })
            }
          />
        </div>
      )
    }

    
    if (dispositivo.tipo === 'luz' && dispositivo.config?.suportaCor) {
      controles.push(
        <div key="cor">
          <label>Cor: </label>
          <input
            type="color"
            value={estado.cor}
            onChange={(e) =>
              dispatch({
                type: 'SET_COR',
                payload: { id: dispositivo.id, valor: e.target.value }
              })
            }
          />
        </div>
      )
    }

    
    if (dispositivo.tipo === 'smart_tv') {
      controles.push(
        <div key="volume">
          <label>Volume: {estado.volume}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={estado.volume}
            onChange={(e) =>
              dispatch({
                type: 'SET_VOLUME',
                payload: { id: dispositivo.id, valor: parseInt(e.target.value) }
              })
            }
          />
        </div>
      )
    }

    
    if (dispositivo.tipo === 'ar_condicionado') {
      controles.push(
        <div key="temperatura">
          <label>Temperatura: {estado.temperatura}°C</label>
          <input
            type="range"
            min="16"
            max="30"
            value={estado.temperatura}
            onChange={(e) =>
              dispatch({
                type: 'SET_TEMPERATURA',
                payload: { id: dispositivo.id, valor: parseInt(e.target.value) }
              })
            }
          />
        </div>
      )
      controles.push(
        <div key="modo">
          <label>Modo: </label>
          <select
            value={estado.modo}
            onChange={(e) =>
              dispatch({
                type: 'SET_MODO',
                payload: { id: dispositivo.id, valor: e.target.value }
              })
            }
          >
            <option value="refrigerar">Refrigerar</option>
            <option value="aquecer">Aquecer</option>
            <option value="ventilar">Ventilar</option>
          </select>
        </div>
      )
    }

    return controles
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>{sala.nome}</h1>
      {sala.dispositivos.map((dispositivo) => {
        const estado = estadoDispositivos[dispositivo.id]
        return (
          <div
            key={dispositivo.id}
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              marginBottom: '10px',
              backgroundColor: estado?.ligado ? '#ffeaea' : '#eaffea'
            }}
          >
            <h3>{dispositivo.nome}</h3>
            <p>Tipo: {dispositivo.tipo}</p>
            <p>Consumo: {estado?.consumoWatts}W</p>
            {estado && renderControles(dispositivo, estado)}
          </div>
        )
      })}
    </div>
  )
}
