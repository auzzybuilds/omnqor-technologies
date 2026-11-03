export function HexField({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 opacity-[0.14]"
        viewBox="0 0 800 800"
        fill="none"
      >
        <g stroke="#E8EAED" strokeWidth="1">
          <path d="M400 80 L560 170 V350 L400 440 L240 350 V170 Z" />
          <path d="M400 160 L500 218 V334 L400 392 L300 334 V218 Z" />
          <path d="M400 230 L450 259 V317 L400 346 L350 317 V259 Z" />
        </g>
        <g stroke="#007AFF" strokeWidth="1.2" className="omnqor-hex-pulse">
          <path d="M400 250 L430 267 V301 L400 318 L370 301 V267 Z" />
        </g>
        <g fill="#E8EAED">
          <circle cx="400" cy="160" r="2.5" />
          <circle cx="500" cy="218" r="2" />
          <circle cx="500" cy="334" r="2" />
          <circle cx="400" cy="392" r="2.5" />
          <circle cx="300" cy="334" r="2" />
          <circle cx="300" cy="218" r="2" />
        </g>
        <g
          className="origin-center animate-omnqor-orbit"
          style={{ transformOrigin: "400px 400px" }}
        >
          <circle cx="400" cy="110" r="3" fill="#007AFF" />
          <circle cx="545" cy="455" r="2.5" fill="#E8EAED" />
          <circle cx="255" cy="455" r="2.5" fill="#E8EAED" />
        </g>
        <g stroke="rgba(232,234,237,0.25)" strokeWidth="0.8">
          <path d="M160 250 L240 200" />
          <path d="M640 250 L560 200" />
          <path d="M180 520 L280 450" />
          <path d="M620 520 L520 450" />
          <path d="M400 440 L400 560" />
        </g>
      </svg>
    </div>
  );
}
