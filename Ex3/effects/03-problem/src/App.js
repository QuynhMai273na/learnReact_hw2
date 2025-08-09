import { useEffect, useRef, useState } from 'react';

// Open the Modal when isOpen is true
export default function App() {
  const [isOpen, setOpen] = useState(false);

  function openModal() {
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
  }

  return (
    <>
      <button onClick={openModal}>Open modal</button>
      <Modal isOpen={isOpen} onClose={closeModal}>
        <h1 className='pb-2 text-lg font-bold'>Modal is open!</h1>
        <button onClick={closeModal}>Close</button>
      </Modal>
    </>
  );
}

function Modal({ children, isOpen, onClose }) {
  // ref.showModal()
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);
  return (
    <dialog ref={dialogRef} className='border-2 border-black p-4'>
      {children}
    </dialog>
  );
}
