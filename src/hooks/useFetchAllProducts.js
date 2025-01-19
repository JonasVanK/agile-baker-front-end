import { useEffect, useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';
import { dayOfWeekToNumber } from '../utils/DayOfWeek';

const useFetchAllProducts = () => {
  const [products, setProducts] = useState([]);
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchProducts().then((r) => r);
  }, []);
  useEffect(() => {
    setSelectedProducts(
      products.filter((e) => {
        return e.day_of_week + '' === dayOfWeek + '';
      })
    );
  }, [dayOfWeek, products]);
  const fetchProducts = async () => {
    try {
      const query = `
        query {
          getProducts {
            id
            product_name
            image
            price
            day_of_week
          }
        }
      `;
      const data = await FetchWithToken(query);
      let productsWithImages = data.getProducts.map((product) => ({
        ...product,
        day_of_week: dayOfWeekToNumber(product.day_of_week),
      }));
      productsWithImages = productsWithImages.sort(
        (e, c) => e.product_name.length - c.product_name.length
      );
      setProducts(productsWithImages);
      setLoading(false);
    } catch (err) {
      setError(true);
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    setDayOfWeek,
    dayOfWeek,
    selectedProducts,
    fetchProducts,
  };
};

export default useFetchAllProducts;
