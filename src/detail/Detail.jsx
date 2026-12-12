const services = [
  [
    'Išorės plovimas',
    '45',
    'Rankomis plauname kėbulą, nuvalome ratlankius ir pašaliname kelio apnašas.',
  ],
  [
    'Salono valymas',
    '90',
    'Valome tekstilę, odą ir plastiko paviršius. Darbų apimtį parenkame pagal salono būklę.',
  ],
  [
    'Lako poliravimas',
    '180',
    'Įvertiname lako būklę. Smulkiems įbrėžimams parenkame vieno arba kelių etapų korekciją.',
  ],
  [
    'Keraminė apsauga',
    '290',
    'Paruošiame paviršių, padengiame apsaugine danga ir aptariame tolesnę priežiūrą.',
  ],
]

export function FinishSample() {
  return (
    <div className="finish" aria-hidden="true">
      <div className="surface" />
      <span>DL / 04</span>
      <strong>LAKO PJŪVIS</strong>
    </div>
  )
}

export function Detail() {
  return (
    <div className="studio">
      <div className="wrap">
        <p className="eyebrow">DetailLab / Estetikos studija</p>
        <h1>Automobilio paviršiaus priežiūra</h1>
        <FinishSample />
        <div className="section-title">
          <h2>Studijos paslaugos</h2>
          <span>01 — 04</span>
        </div>
        {services.map(([title, price, description], i) => (
          <details key={title} className="service">
            <summary>
              <small>0{i + 1}</small>
              <b>{title}</b>
              <span>nuo {price} €</span>
            </summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
