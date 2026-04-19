type RollsAccentProps = {
  label?: string
}

export default function RollsAccent({ label }: RollsAccentProps) {
  return (
    <div className="rolls-accent-wrap" aria-hidden="true">
      <div className="rolls-accent">
        <div className="rolls-accent-utensil utensil-left">
          <span className="utensil-handle" />
          <span className="utensil-head utensil-fork">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="rolls-accent-utensil utensil-right">
          <span className="utensil-handle" />
          <span className="utensil-head utensil-knife" />
        </div>

        <div className="rolls-accent-platter" />
        <div className="rolls-accent-butter">
          <span />
        </div>
        <div className="rolls-accent-roll roll-one" />
        <div className="rolls-accent-roll roll-two" />
        <div className="rolls-accent-roll roll-three" />
        <div className="rolls-accent-shadow" />
      </div>
      {label ? <span className="rolls-accent-label">{label}</span> : null}
    </div>
  )
}
