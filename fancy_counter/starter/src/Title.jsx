export default function Title({ text }) {
  // return <h1 className="title" dangerouslySetInnerHTML={{ __html: text }} />;\
  return (
    <h1
      className='opacity-60 uppercase tracking-[1px] w-[200px] text-center leading-[0.9] font-medium text-[32px] mt-[60px] max-[680px]:mt-[100px]'
      dangerouslySetInnerHTML={{ __html: text }}
    />
  );
}
