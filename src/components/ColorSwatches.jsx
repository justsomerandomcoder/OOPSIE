// Reusable color picker: preset swatches + native custom color input.
export default function ColorSwatches({ value, onChange, colors, label }) {
  return (
    <div className="swatches" role="radiogroup" aria-label={label}>
      {colors.map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={value.toLowerCase() === c.toLowerCase()}
          aria-label={`Color ${c}`}
          className={`swatch ${value.toLowerCase() === c.toLowerCase() ? 'selected' : ''}`}
          style={{ background: c }}
          onClick={() => onChange(c)}
        />
      ))}
      <label className="swatch swatch-custom" title="Custom color">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`Custom ${label}`} />
        <span aria-hidden="true">+</span>
      </label>
    </div>
  );
}
