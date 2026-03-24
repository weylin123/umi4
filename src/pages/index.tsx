import { useEffect } from 'react';
import yayJpg from '../assets/yay.jpg';

export default function HomePage() {
  useEffect(() => {
    console.log('Hello umi!');
  }, []);
  const handleClick = () => {
    console.log('Click me!');
  };
  return (
    <div>
      <h2>Yay! Welcome to umi!</h2>
      <p>
        <img src={yayJpg} width="388" />
      </p>
      <p>
        To get started, edit <code>pages/index.tsx</code> and save to reload.
      </p>
    </div>
  );
}
