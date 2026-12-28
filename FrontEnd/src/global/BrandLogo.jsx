function BrandLogo({ className = '' }) {
  return (
    <img
      src="/icons/rah-icon.svg"
      alt=""
      aria-hidden="true"
      className={`block shrink-0 object-contain ${className}`}
    />
  )
}

export default BrandLogo
