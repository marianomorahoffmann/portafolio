import { contacto, experiencia, habilidades, sistemas } from "./data";

export default function Page() {
  return (
    <div className="pagina">
      <header className="cab">
        <h1>Mariano Mora Hoffmann</h1>
        <div className="perfil">
          <p className="rol">Desarrollador full stack</p>
          <p>Ingeniería Civil en Computación, Universidad de Chile, 5° año</p>
          <p>Busco práctica profesional en desarrollo de software o análisis de datos.</p>
          <p className="acciones">
            <a className="boton" href={`mailto:${contacto.correo}`}>
              {contacto.correo}
            </a>
            <a href={contacto.github}>GitHub</a>
          </p>
        </div>
      </header>

      <main>
        <h2 className="oculto">Sistemas</h2>
        {sistemas.map((s) => (
          <article key={s.id} id={s.id} className="sistema" aria-labelledby={`t-${s.id}`}>
            <figure className="captura">
              <div className={s.captura.h > s.captura.w * 0.7 ? "escena vertical" : "escena"}>
                <img src={s.captura.src} alt={s.captura.alt} width={s.captura.w} height={s.captura.h} />
              </div>
              <figcaption>{s.captura.pie}</figcaption>
            </figure>

            <div className="ficha">
              <div className="ficha-cab">
                <h3 id={`t-${s.id}`}>{s.nombre}</h3>
                <p className="resuelve">{s.resuelve}</p>
                <dl className="meta">
                  <div>
                    <dt>Estado</dt>
                    <dd>
                      <span className="vivo" aria-hidden="true" />
                      {s.estado}
                    </dd>
                  </div>
                  <div>
                    <dt>Desde</dt>
                    <dd>{s.desde}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{s.stack}</dd>
                  </div>
                </dl>
              </div>

              <div className="ficha-cuerpo">
                {s.cifra && <p className="cifra">{s.cifra}</p>}
                <p className="texto">{s.texto}</p>
                <ul className="puntos">
                  {s.puntos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <h4>{s.recorrido.titulo}</h4>
                <ol className="pasos">
                  {s.recorrido.pasos.map((p, j) => (
                    <li key={p}>
                      <span className="n">{j + 1}</span>
                      {p}
                    </li>
                  ))}
                </ol>
                <p className="links">
                  {s.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>
            </div>
          </article>
        ))}

        <section className="bloque" aria-labelledby="h-enfoque">
          <h2 id="h-enfoque">Enfoque</h2>
          <div>
            <p className="enfoque">
              Mi enfoque está en los procesos: entender cómo funciona una operación, ordenarla y llevarla a sistemas
              simples de usar, tomando decisiones con datos concretos. Lo aplico tanto en el software como en la gestión
              cultural, de donde vengo.
            </p>
            <p className="enfoque-nota">
              Tres sistemas en uso real, diseñados desde cero a partir de cómo trabaja cada equipo.
            </p>
          </div>
        </section>

        <section className="bloque" aria-labelledby="h-exp">
          <h2 id="h-exp">Experiencia</h2>
          <ol className="exp">
            {experiencia.map((e) => (
              <li key={e.cargo}>
                <div className="exp-cab">
                  <h3>{e.cargo}</h3>
                  <span className="fecha">{e.fecha}</span>
                </div>
                <p className="org">{e.org}</p>
                <p className="detalle">{e.detalle}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bloque" aria-labelledby="h-hab">
          <h2 id="h-hab">Habilidades</h2>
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

      <footer className="pie">
        <h2>Disponible para práctica profesional</h2>
        <a className="correo-grande" href={`mailto:${contacto.correo}`}>
          {contacto.correo}
        </a>
        <p className="pie-links">
          <a href={contacto.github}>GitHub</a>
          <a href="https://tiendainvisible.cl">tiendainvisible.cl</a>
          <span>{contacto.ciudad}</span>
        </p>
      </footer>
    </div>
  );
}
