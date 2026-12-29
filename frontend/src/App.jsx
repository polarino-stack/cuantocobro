
function App() {
  return (
    <form>
      <label htmlFor='bruto'>Salario bruto anual (€)</label>
      <input id='bruto' type='number' min='0' />
      <button type='submit'>Calcular</button>
    </form>
  )
}

export default App
