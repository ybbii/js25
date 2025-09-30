import { useEffect } from 'react';

export default function Body() {
  useEffect(() => {
    console.log('컴포넌가 처음 마운트됨');

    return () => {
      console.log('컴포넌가 언마운트될 때 실행됨');
    };
  }, []);
  return (
    <>
      <h1>body</h1>
    </>
  );
}
