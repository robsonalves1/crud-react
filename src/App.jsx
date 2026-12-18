import { useRef, useState } from 'react'


function App() {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [editingId, setEditingId] = useState(null)
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = name.trim();
    if (!trimmed) return;

    if (editingId !== null) {
      updateItem(trimmed);
    } else {
      addItem(trimmed);
    }
  }

  function addItem(itemName) {
    const newItem = { id: Date.now(), name: itemName }
    setItems([...items, newItem]);
    setName('');
  }

  // Chamada ao clicar em "Editar": coloca o item no input
  function editItem(item) {
    setEditingId(item.id);
    setName(item.name);

    window.scrollTo({top: 0, behavior: 'smooth'});
    inputRef.current.focus({ preventScroll: true })
  }

  // Chamada ao enviar o formulário durante a edição: salva a alteração
  function updateItem(newName) {
    setItems(
      items.map((item) =>
        item.id === editingId ? { ...item, name: newName } : item
      )
    )
    cancelEdit()
  }

  function cancelEdit() {
    setEditingId(null);
    setName('');
  }

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id));

    // Se o item removido estava sendo editado, limpa o formulário
    if (id === editingId) cancelEdit();
  }

  return (
    <>
      <h1>Gerenciador de items</h1>
      <div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="item-name">Nome</label>
          <div>
            <input
              ref={inputRef}
              id="item-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite o nome do objeto"
            />
            <button type="submit">
              {editingId !== null ? 'Salvar' : 'Adicionar'}
            </button>
            {editingId !== null && (
              <button type="button" onClick={cancelEdit}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        <ul>
          {items.length === 0 && <li>Nenhum item cadastrado.</li>}

          {items.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <button type="button" onClick={() => editItem(item)}>
                Editar
              </button>
              <button type="button" onClick={() => removeItem(item.id)}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App