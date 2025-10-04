// database.js

let data = [];

// Create
function create(item) {
  const createData = []
  data.push(item);
  createData.push(item);
  return {
    status: true,
    message: "Data created Successfully",
    data: createData
  };
}

// Read
function read() {
  return {
    status: true,
    message: "Data list",
    data: data
  };
}

// Update
function update(index, newItem) {
  if (index >= 0 && index < data.length) {
    data[index] = newItem;
    return newItem;
  } else {
    return null;
  }
}

// Delete
function remove(index) {
  if (index >= 0 && index < data.length) {
    const deletedItem = data.splice(index, 1);
    return deletedItem[0];
  } else {
    return null;
  }
}

module.exports = {
  create,
  read,
  update,
  remove,
};
