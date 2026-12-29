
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
      <button type='submit'>Calcular</button>
    </form>
  )
}

export default App
