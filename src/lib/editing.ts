/** Os painéis de edição só aparecem com ?editar no endereço. */
export const isEditing = new URLSearchParams(window.location.search).has('editar')
