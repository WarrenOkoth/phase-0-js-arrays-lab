// Task 2: Create the product inventory array
const products = ["Laptop", "Phone", "Headphones", "Monitor"];

// Task 3: Access and log the first product
function logFirstProduct() {
  console.log(products[0]);
}

// Task 4: Add a product to the end of the array
function addProduct(productName) {
  products.push(productName);
}

// Task 5: Update the name of a product at a given position
function updateProductName(index, newName) {
  products[index] = newName;
}

// Task 6: Remove the last product from the array
function removeLastProduct() {
  products.pop();
}

module.exports = {
  products,
  logFirstProduct,
  updateProductName,
  removeLastProduct,
  addProduct,
};
