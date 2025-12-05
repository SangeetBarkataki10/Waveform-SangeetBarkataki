import Image, { StaticImageData } from "next/image";

interface LogoProps {
  img: StaticImageData;
}
const Logo = ({ img }: LogoProps) => {
  return (
    <div className="">
      <Image src={img} alt="Logo" width={200} height={200} loading="lazy" />
    </div>
  );
};

export default Logo;
