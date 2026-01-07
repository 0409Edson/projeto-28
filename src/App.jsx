import { useState, useMemo } from 'react'
import './App.css'

function App() {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')

  const imcData = [
    { min: 0, max: 18.5, label: 'Abaixo do peso', class: 'under' },
    { min: 18.5, max: 24.9, label: 'Peso normal', class: 'normal' },
    { min: 25, max: 29.9, label: 'Sobrepeso', class: 'over' },
    { min: 30, max: 34.9, label: 'Obesidade Grau I', class: 'obese' },
    { min: 35, max: 39.9, label: 'Obesidade Grau II', class: 'obese' },
    { min: 40, max: Infinity, label: 'Obesidade Grau III', class: 'obese' },
  ]

  const imcResult = useMemo(() => {
    const w = parseFloat(weight)
    const h = parseFloat(height)
    if (w > 0 && h > 0) {
      const value = w / (h * h)
      const classification = imcData.find(item => value >= item.min && value <= item.max)
      return { value: value.toFixed(2), classification }
    }
    return null
  }, [weight, height])

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      <p className="subtitle">Calcule seu Índice de Massa Corporal instantaneamente</p>

      <div className="form">
        <div className="input-group">
          <label>Peso (kg)</label>
          <input
            type="number"
            placeholder="Ex: 75"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Altura (m)</label>
          <input
            type="number"
            step="0.01"
            placeholder="Ex: 1.75"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>
      </div>

      {imcResult && (
        <div className="result-card">
          <p>Seu IMC é:</p>
          <div className={`imc-value ${imcResult.classification?.class}`}>
            {imcResult.value}
          </div>
          <p className={`classification ${imcResult.classification?.class}`}>
            {imcResult.classification?.label}
          </p>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>IMC</th>
              <th>Classificação</th>
            </tr>
          </thead>
          <tbody>
            {imcData.map((item, index) => (
              <tr 
                key={index} 
                className={imcResult?.classification?.label === item.label ? 'active' : ''}
              >
                <td>{item.min === 40 ? 'Maior que 40' : `${item.min} - ${item.max === Infinity ? '' : item.max}`}</td>
                <td className={item.class}>{item.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
