import products from "./products.json";

export const getProducts = async () => {
  const productData = new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 800);
  });
  return productData;
};
