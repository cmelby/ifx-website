export default function IFXLogo({ className = "w-10 h-10", fill = "currentColor" }: { className?: string, fill?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer Top Left */}
      <line x1="58" y1="12" x2="12" y2="58" stroke={fill} strokeWidth="8" strokeLinecap="square"/>
      {/* Outer Bottom Left */}
      <line x1="12" y1="62" x2="58" y2="108" stroke={fill} strokeWidth="8" strokeLinecap="square"/>
      {/* Outer Top Right */}
      <line x1="62" y1="12" x2="90" y2="40" stroke={fill} strokeWidth="8" strokeLinecap="square"/>
      {/* Outer Bottom Right */}
      <line x1="62" y1="108" x2="90" y2="80" stroke={fill} strokeWidth="8" strokeLinecap="square"/>

      {/* Inner Top Left */}
      <line x1="58" y1="28" x2="28" y2="58" stroke={fill} strokeWidth="8" strokeLinecap="square"/>
      {/* Inner Bottom Left */}
      <line x1="28" y1="62" x2="58" y2="92" stroke={fill} strokeWidth="8" strokeLinecap="square"/>
      {/* Inner Top Right */}
      <line x1="62" y1="28" x2="75" y2="41" stroke={fill} strokeWidth="8" strokeLinecap="square"/>
      {/* Inner Bottom Right */}
      <line x1="62" y1="92" x2="75" y2="79" stroke={fill} strokeWidth="8" strokeLinecap="square"/>

      <text x="56" y="74" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="42" fill={fill} letterSpacing="1">IFX</text>
    </svg>
  );
}
