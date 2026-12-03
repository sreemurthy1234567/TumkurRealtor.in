interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-10 h-10' }: BrandMarkProps) {
  return (
    <img
      src="/assets/aistudio/Tumkur_Realtors_Logo_803dcdb4.png"
      alt="Tumkur Realtors"
      className={`${className} object-contain rounded-lg bg-white p-0.5 select-none`}
      decoding="async"
    />
  );
}
