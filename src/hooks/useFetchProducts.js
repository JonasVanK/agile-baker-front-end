import { useEffect, useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';

const useFetchProducts = (dayOfWeek, images = []) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const query = `
          query {
            getProductsByDayOfWeek(day_of_week: "${dayOfWeek}") {
              id
              product_name
              price
              day_of_week
            }
          }
        `;
        const data = await FetchWithToken(query);
        const productsWithImages = data.getProductsByDayOfWeek.map(
          (product, index) => ({
            ...product,
            image: images[index % images.length],
          })
        );
        setProducts(productsWithImages);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [dayOfWeek, images]);

  return { products, loading, error };
};

export default useFetchProducts;
