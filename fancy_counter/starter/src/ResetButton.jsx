import { ResetIcon } from '@radix-ui/react-icons';

export default function ResetButton({ onClick }) {
  return (
    // <button className="reset-btn" onClick={onClick}>
    //   <ResetIcon className="reset-btn-icon" />
    // </button>
    <button
      className='cursor-pointer opacity-30 transition-all duration-400 hover:opacity-50 focus:opacity-50'
      onClick={onClick}
    >
      <ResetIcon className='text-count-text h-10 w-10' />
    </button>
  );
}
