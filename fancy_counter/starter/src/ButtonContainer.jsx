import CountButton from './CountButton';

export default function ButtonContainer({
  onIncrease,
  onDecrease,
  disablePlus,
  disableMinus,
}) {
  return (
    // <div className="button-container">
    //   <CountButton type="minus" onClick={onDecrease} disabled={disableMinus} />
    //   <CountButton type="plus" onClick={onIncrease} disabled={disablePlus} />
    // </div>
    <div className='bg-bg-dark h-[116px] w-full mt-auto rounded-b-lg flex max-[680px]:rounded-b-none'>
      <CountButton type='minus' onClick={onDecrease} disabled={disableMinus} />
      <CountButton type='plus' onClick={onIncrease} disabled={disablePlus} />
    </div>
  );
}
