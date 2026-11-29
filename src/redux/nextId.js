// Donne le prochain id disponible d'une liste (plus grand id + 1)
export default function nextId(list) {
  return list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
