import Image, { StaticImageData } from "next/image";

interface LogoProps {
  img: StaticImageData;
}
const Logo = ({ img }: LogoProps) => {
  return (
    <div className="my-8">
      <Image src={img} alt="Logo" width={150} height={50} loading="lazy" />
    </div>
  );
};

export default Logo;
