import Image from "next/image";

/** 이미지 자리. src가 없으면 무엇이 들어갈지 글로 보여 준다. 크기와 글자는 className으로 정한다 */
export function PictureSlot({
  placeholder,
  src,
  className,
  loading,
}: {
  placeholder: string;
  src?: string;
  className: string;
  loading?: "eager";
}) {
  return (
    <div
      className={`relative flex aspect-video items-center justify-center overflow-hidden bg-toggle text-center text-muted ${className}`}
    >
      {src ? <Image src={src} alt="" fill sizes="160px" loading={loading} className="object-cover" /> : placeholder}
    </div>
  );
}
