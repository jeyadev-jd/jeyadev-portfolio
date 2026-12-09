// JD monogram, traced from the brand PNG into a vector so it stays sharp at any size.
export default function Logo({ size = 40, className, title }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id="jd-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2a2e" />
          <stop offset="1" stopColor="#0b0b0c" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="url(#jd-bg)" />
      <path fill="#fff" fillRule="evenodd" transform="translate(18.00 25.91) scale(0.05839)" d="M992,57 L968,40 L941,25 L905,11 L872,3 L846,0 L704,1 L677,59 L642,141 L370,823 L846,823 L865,821 L898,814 L922,806 L960,788 L999,762 L1038,724 L1056,700 L1077,661 L1086,636 L1094,597 L1094,252 L1085,201 L1067,152 L1053,126 L1038,104 L1022,85Z M649,204 L786,203 L809,207 L825,214 L844,228 L855,241 L865,259 L871,282 L871,563 L864,586 L855,600 L840,615 L825,624 L800,631 L650,631 L648,629Z M652,0 L213,0 L115,194 L352,195 L352,525 L349,541 L344,555 L336,570 L324,586 L309,600 L285,614 L256,621 L205,621 L203,527 L0,527 L0,668 L158,823 L276,824 L327,822 L411,613 L582,171Z" />
    </svg>
  )
}
