import loader from '../../../public/loader.gif';
import loadinggif from '../../../public/loadinggif.gif'
import Image from 'next/image';


export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image src={loader} alt="Loading..." height={80} width={80} />
    </div>
  );
}
