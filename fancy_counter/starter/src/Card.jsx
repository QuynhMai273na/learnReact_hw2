import { useState } from 'react';
import Title from './Title';
import ResetButton from './ResetButton';
import ButtonContainer from './ButtonContainer';

export default function Card() {
  const MIN = 0;
  const MAX = 5;
  const DEFAULT = 1;

  const [count, setCount] = useState(DEFAULT);

  const handleIncrease = () => {
    if (count < MAX) setCount((prev) => prev + 1);
  };

  const handleDecrease = () => {
    if (count > MIN) setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(DEFAULT);
  };

  const titleText =
    count === MAX
      ? 'Limit! Buy <strong>Pro</strong> for &gt;5'
      : 'Fancy Counter';

  return (
    // <div className={`card ${count === MAX ? "card--limit" : ""}`}>
    //   <Title text={titleText} />
    //   <p className="count">{count}</p>
    //   <ResetButton onClick={handleReset} />
    //   <ButtonContainer
    //     onIncrease={handleIncrease}
    //     onDecrease={handleDecrease}
    //     disablePlus={count === MAX}
    //     disableMinus={count === MAX}
    //   />
    // </div>
    <div
      className={`${
        count === MAX ? 'bg-lime-dark' : 'bg-lime-light'
      } w-[476px] h-[615px] rounded-xl shadow-card flex flex-col items-center transition-all duration-400
    max-[680px]:w-full max-[680px]:h-full max-[680px]:rounded-none`}
    >
      <Title text={titleText} />
      <p className='text-count-text text-[200px] font-semibold mt-[10px]'>
        {count}
      </p>
      <ResetButton onClick={handleReset} />
      <ButtonContainer
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        disablePlus={count === MAX}
        disableMinus={count === MIN || count === MAX}
      />
    </div>
  );
}
