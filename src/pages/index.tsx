import { useEffect, useState } from 'react';
import yayJpg from '../assets/yay.jpg';

export default function HomePage() {
  const [data, setData] = useState('2');
   useEffect(() => {
    console.log('2');
   
  }, [data]);
  useEffect(() => {
    console.log('1');
    handleClick('-----------------');
  }, []);
   
  const handleClick = (data) => {
    console.log(data);
  };
  return (
    <div>
      <h2 onClick={() => setData('3')}>Yay! Welcome to umi!</h2>
      <p>
        <img src={yayJpg} width="388" />
      </p>
      <p>
        To get started, edit <code>pages/index.tsx</code> and save to reload.
      </p>
    </div>
  );
}
