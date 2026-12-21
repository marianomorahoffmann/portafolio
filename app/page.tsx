import { contacto, experiencia, habilidades, sistemas } from "./data";

export default function Page() {
  return (
    <>
      <header className="cab hoja">
        <h1>Mariano Mora Hoffmann</h1>
        <dl className="datos">
          <div>
            <dt>Rol</dt>
            <dd>Desarrollador full stack</dd>
          </div>
          <div>
            <dt>Estudios</dt>
            <dd>Ingeniería Civil en Computación, Universidad de Chile, 5° año</dd>
          </div>
          <div>
            <dt>Busca</dt>
            <dd>
              Práctica profesional en desarrollo de software o análisis de datos
            </dd>
          </div>
          <div>
            <dt>Contacto</dt>
            <dd>
              <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a> ·{" "}
              <a href={contacto.github}>GitHub</a>
            </dd>
          </div>
        </dl>
        <p className="enfoque enfoque-cab">
          Mi enfoque está en los procesos: entender cómo funciona una operación, ordenarla y llevarla a sistemas
          simples de usar, tomando decisiones con datos concretos. Lo aplico tanto en el software como en la gestión
          cultural, de donde vengo.
        </p>
      </header>

      <main>
        <section className="hoja" aria-labelledby="h-sistemas">
          <div className="titulo">
            <h2 id="h-sistemas">Sistemas</h2>
            <p>Tres sistemas en uso real, diseñados desde cero a partir de cómo trabaja cada equipo.</p>
          </div>
          <div className="cols" aria-hidden="true">
            <span>Sistema</span>
            <span>Qué resuelve</span>
            <span>Stack</span>
            <span>Estado</span>
            <span>Desde</span>
            <span />
          </div>
          {sistemas.map((s, i) => (
            <details key={s.id} id={s.id} name="sistema" className="fila" open={i === 0}>
              <summary>
                <span className="nom">{s.nombre}</span>
                <span className="c">
                  <b>Qué resuelve</b>
                  {s.resuelve}
                </span>
                <span className="c">
                  <b>Stack</b>
                  {s.stack}
                </span>
                <span className="c">
                  <b>Estado</b>
                  <mark>{s.estado}</mark>
                </span>
                <span className="c num">
                  <b>Desde</b>
                  {s.desde}
                </span>
                <span className="sig" aria-hidden="true" />
              </summary>
              <div className="abierto">
                <figure>
                  <img src={s.captura.src} alt={s.captura.alt} width={s.captura.w} height={s.captura.h} />
                  <figcaption>{s.captura.pie}</figcaption>
                </figure>
                <div className="info">
                  <p className="stack-m">
                    <b>Stack:</b> {s.stack}
                  </p>
                  <p>{s.texto}</p>
                  {s.cifra && <p className="cifra">{s.cifra}</p>}
                  {s.nota && <p className="nota">{s.nota}</p>}
                  <ul>
                    {s.puntos.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <h3>{s.recorrido.titulo}</h3>
                  <ol className="pasos">
                    {s.recorrido.pasos.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                  <p className="links">
                    {s.links.map((l) => (
                      <a key={l.href + l.label} href={l.href}>
                        {l.label}
                      </a>
                    ))}
                  </p>
                </div>
              </div>
            </details>
          ))}
          <p className="enfoque enfoque-m">
            Mi enfoque está en los procesos: entender cómo funciona una operación, ordenarla y llevarla a sistemas
          simples de usar, tomando decisiones con datos concretos. Lo aplico tanto en el software como en la gestión
          cultural, de donde vengo.
          </p>
        </section>

        <section className="hoja" aria-labelledby="h-exp">
          <div className="titulo">
            <h2 id="h-exp">Experiencia</h2>
          </div>
          <div className="cols exp" aria-hidden="true">
            <span>Fecha</span>
            <span>Cargo</span>
            <span>Detalle</span>
          </div>
          {experiencia.map((e) => (
            <div key={e.cargo} className="job">
              <p className="num">{e.fecha}</p>
              <div>
                <h3>{e.cargo}</h3>
                <p className="org">{e.org}</p>
              </div>
              <p>{e.detalle}</p>
            </div>
          ))}
        </section>

        <section className="hoja" aria-labelledby="h-hab">
          <div className="titulo">
            <h2 id="h-hab">Habilidades</h2>
          </div>
          <dl className="hab">
            {habilidades.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="hoja pie" id="contacto">
        <h2>Disponible para práctica profesional</h2>
        <p className="correo">
          <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
        </p>
        <p className="links">
          <a href={contacto.github}>GitHub</a>
          <a href="https://tiendainvisible.cl">tiendainvisible.cl</a>
          <span>{contacto.ciudad}</span>
        </p>
      </footer>
    </>
  );
}
