import { MinusIcon, PlusIcon } from '@radix-ui/react-icons';

export default function CountButton({ type, onClick, disabled }) {
  const isPlus = type === 'plus';
  return (
    // <button
    //   className={`count-btn ${isPlus ? "count-btn--plus" : ""}`}
    //   onClick={onClick}
    //   disabled={disabled}
    // >
    //   {isPlus ? (
    //     <PlusIcon className="count-btn-icon" />
    //   ) : (
    //     <MinusIcon className="count-btn-icon" />
    //   )}
    // </button>
    <button
      className={`flex-1 flex justify-center items-center cursor-pointer
      ${
        isPlus
          ? 'border-l border-btn-border-strong'
          : 'border-r border-btn-border'
      }
      hover:bg-btn-hover
      focus:outline-none focus:ring-0
      transition-colors duration-300 ease-linear
    `}
      onClick={onClick}
      disabled={disabled}
    >
      {isPlus ? (
        <PlusIcon className='text-btn-icon opacity-90 h-10 w-10' />
      ) : (
        <MinusIcon className='text-btn-icon opacity-90 h-10 w-10' />
      )}
    </button>
  );
}
