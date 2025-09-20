import GiftWrap from '../GiftWrap';

export default function GiftWrapExample() {
  return (
    <GiftWrap 
      onUnwrap={() => console.log('Gift unwrapped!')} 
    />
  );
}