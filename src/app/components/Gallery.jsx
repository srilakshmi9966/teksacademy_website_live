import GalleryImages from '@/app/components/GalleryImages';
  const galleryData = [
    { id: 1, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image3.webp" },
    { id: 2, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image4.webp" },
    { id: 3, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image5.webp" },
    { id: 4, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image6.webp" },
    { id: 5, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image7.webp" },
    { id: 6, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image8.webp" },
    { id: 7, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image9.webp" },
    { id: 8, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image10.webp" },
    { id: 9, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image11.webp" },
    { id: 10, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image12.webp" },
    { id: 11, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image41.webp" },
    { id: 12, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image14.webp" },
    { id: 13, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image15.webp" },
    { id: 14, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image16.webp" },
    { id: 15, name: "Teks Gallery", role: "Designer", imgsrc: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/gallery/image24.webp" },
  ];
export default function Gallery({galleryData}) {
  return <GalleryImages galleryData={galleryData} />;
}
