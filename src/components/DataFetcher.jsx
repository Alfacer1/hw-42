import React, { useState, useEffect } from 'react';

const mockData = [
  'Молоко',
  'Хліб',
  'Яйця',
  'Сир',
  'Кава'
];

const DataFetcher = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockData);

      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', border: '1px dashed gray' }}>
        *Завантаження даних...*
      </div>
    );
  }

  return (
    <div>
      <h3>Список покупок:</h3>
      {data && data.length > 0 ? (
        <ul>
          {data.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>Список порожній.</p>
      )}
    </div>
  );
};

export default DataFetcher;