/** Case-study section title. */
export default function SectionHeading({ children }: { readonly children: React.ReactNode }) {
  return (
    <h2 className="text-[25px] sm:text-[31px] font-semibold leading-[115%] tracking-[-0.015em] text-white font-display">
      {children}
    </h2>
  );
}
