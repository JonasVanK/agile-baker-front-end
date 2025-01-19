import { useEffect, useState } from 'react';
import { FetchWithToken } from '../services/DataBaseConnection';
import { dayOfWeekToNumber } from '../utils/DayOfWeek';

const useFetchAllSites = () => {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchSites().then((r) => r);
  }, []);
  useEffect(() => {
    setSelectedSite(sites);
  }, [sites, selectedSite]);
  const fetchSites = async () => {
    try {
      setSites([]);
      const query = `query {getSites { id, name }}`;
      const data = await FetchWithToken(query);
      const sitesData = await Promise.all(
        data.getSites.map(async (site) => {
          try {
            const query = `query { getDefaultOrdersBySite(id: ${site.id}) { id, day_of_week, products { id, product_name, price, image, amount } } }`;
            const data = await FetchWithToken(query);
            const orderList = data.getDefaultOrdersBySite.map((order) => ({
              ...order,
              day_of_week: dayOfWeekToNumber(order.day_of_week),
            }));
            return {
              site_id: site.id,
              site_name: site.name,
              orderList,
            };
          } catch (e) {
            console.error(e);
            return {
              site_id: site.id,
              site_name: site.name,
              orderList: [],
            };
          }
        })
      );
      setSites(sitesData);
      setLoading(false);
    } catch (err) {
      setError(true);
      setLoading(false);
    }
  };

  return {
    sites,
    loading,
    error,
    selectedSite,
    fetchSites,
  };
};

export default useFetchAllSites;
