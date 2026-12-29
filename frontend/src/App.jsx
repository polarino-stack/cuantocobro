
function App() {

  const comunidades = ['Andalucía', 'Aragón', 'Asturias', 'Baleares', 'Canarias', 'Cantabria',
    'Castilla y León', 'Castilla-La Mancha', 'Cataluña', 'Comunidad Valenciana',
    'Extremadura', 'Galicia', 'La Rioja', 'Madrid', 'Murcia']

  return (
    <form>
      <label htmlFor='bruto'>Salario bruto anual (€)</label>
      <input id='bruto' type='number' min='0' />
      <label htmlFor="pagas">Número de pagas</label>
      <select id="pagas">
        <option value="12">12</option>
        <option value="14">14</option>
      </select>
      <label htmlFor="comunidad">Comunidad autónoma</label>
      <select id="comunidad">
        {comunidades.map((nombre) => (
          <option key={nombre} value={nombre}>{nombre}</option>
        ))}
      </select>
      <label htmlFor="hijos">Hijos a cargo</label>
      <select id="hijos">
        <option value="0">Ninguno</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3 o más</option>
      </select>
      <button type='submit'>Calcular</button>
    </form>
  )
}

export default App
