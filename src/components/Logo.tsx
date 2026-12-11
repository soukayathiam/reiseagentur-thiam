// Bildmarke: gelber Kreis mit zwei gegenläufigen Jets. Quelle: public/logo-mark.svg
export default function Logo({ size = 44 }: { size?: number }) {
  return <img src="/logo-mark.svg" width={size} height={size} alt="" aria-hidden="true" className="shrink-0" />;
}
