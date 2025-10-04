// database.js

let items = [];
let idCounter = 0;

function read() {
  return items;
}

function create(item) {
  const newItem = { id: idCounter++, ...item };
  items.push(newItem);
  return newItem;
}

function update(id, updatedItem) {
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    const updated = { id, ...updatedItem };
    items[index] = updated;
    return updated;
  }
  return null;
}

function remove(id) {
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    const deletedItem = items[index];
    items.splice(index, 1);
    return deletedItem;
  }
  return null;
}

// module.exports = {
//   readItems,
//   createItem,
//   updateItem,
//   removeItem
// };

module.exports = {
  create,
  read,
  update,
  remove,
};
