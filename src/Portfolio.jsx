import { useState } from 'react'
import { Link } from './router/Link.jsx'
import { projects } from './router/routes.js'
import { FinishSample } from './detail/Detail.jsx'
import { Shelf } from './gloss/Gloss.jsx'

function Preview({ project }) {
  const [mobile, setMobile] = useState(false)
  return (
    <article className="case">
      <div className={'device-stage ' + project.id}>
        <div className={'device ' + (mobile ? 'phone' : '')}>
          <div className="device-bar">{project.name}</div>
          {project.id === 'detail' ? <FinishSample /> : <Shelf />}
        </div>
      </div>
      <div className="case-head">
        <small>{project.type}</small>
        <div className="switch" aria-label="Peržiūros formatas" role="group">
          {['Kompiuteris', 'Telefonas'].map((name, i) => (
            <button
              key={name}
              aria-pressed={mobile === Boolean(i)}
              onClick={() => setMobile(Boolean(i))}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <h2>{project.name}</h2>
      <p>{project.summary}</p>
      <Link className="case-link" href={project.path}>
        Peržiūrėti projektą ↗
      </Link>
    </article>
  )
}

export function Portfolio({ home }) {
  return (
    <>
      {home ? (
        <section className="hero">
          <div className="wrap">
            <p className="eyebrow">PIESHIU.LT / Interneto svetainės</p>
            <h1>
              Kuriame svetaines,
              <br />
              kurios <em>augina verslą.</em>
            </h1>
            <p>
              Nuo pirmo paslaugų sąrašo iki paskutinės prekės krepšelyje. Dvi
              svetainės, du skirtingi keliai lankytojui.
            </p>
            <Link className="primary" href="/atlikti-darbai">
              Peržiūrėti darbus ↗
            </Link>
          </div>
        </section>
      ) : (
        <div className="wrap intro">
          <p className="eyebrow">PIESHIU.LT / Portfolio</p>
          <h1>Atlikti darbai</h1>
          <p>
            Paslaugų studija ir elektroninė parduotuvė. Pasirinkite projektą ir
            išbandykite jį.
          </p>
        </div>
      )}
      <section className="wrap gallery" aria-label="Projektai">
        {home && (
          <div className="section-title">
            <h2>Darbų atranka</h2>
            <span>01 / 02</span>
          </div>
        )}
        <div className="cases">
          {projects.map((project) => (
            <Preview key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  )
}
