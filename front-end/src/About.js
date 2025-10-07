import { useState, useEffect } from 'react';
import axios from 'axios';

const About = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5002/about')
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h1>{data.name}</h1>
      <img src={data.imageUrl} alt={data.name} width={200} />
      <p>{data.bio}</p>
    </div>
  );
};

export default About;