"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const ASSET = "/assets/";

const navigation = [
  { label: "PROGRAMAÇÃO", href: "#programacao" },
  { label: "CONFERENCISTAS", href: "#conferencistas" },
  { label: "TRABALHOS CIENTÍFICOS", href: "#trabalhos-cientificos" },
  { label: "LOCAL", href: "#local" },
  { label: "INSCRIÇÃO", href: "#inscricao" }
];

const schedule = [
  {
    day: "09",
    icon: "icon-biblia.png",
    text: "Credenciamento e abertura cultural."
  },
  {
    day: "10",
    icon: "icon-cerimonial.png",
    text: "Cerimonial de abertura, conferência principal, mesa-redonda, comunicações científicas, missa e apresentação cultural."
  },
  {
    day: "11",
    icon: "icon-oracao-conferencia.png",
    text: "Oração, conferência, debate, mesa-redonda, comunicações científicas, missa e apresentação cultural."
  },
  {
    day: "12",
    icon: "icon-conferencia-mesa.png",
    text: "Conferência, mesa-redonda, comunicações científicas, missa e programação cultural."
  },
  {
    day: "13",
    icon: "icon-missa.png",
    text: "Missa, conferência de encerramento, Carta de Trindade e visita guiada ao Santuário."
  }
];

const speakers = [
  {
    image: "speaker-jose-tolentino.png",
    name: "Cardeal José Tolentino de Mendonça"
  },
  {
    image: "speaker-maria-clara.png",
    name: "Prof.ª Maria Clara Lucchetti Bingemer"
  },
  {
    image: "speaker-oscar-rodriguez.png",
    name: "Cardeal Óscar Rodriguez Maradiaga"
  },
  {
    image: "speaker-joao-justino.png",
    name: "Dom João Justino de Medeiros Silva"
  },
  {
    image: "speaker-frei-sidney.png",
    name: "Frei Sidney Damasio Machado"
  }
];

function useRevealAnimations() {
  useEffect(() => {
    const animated = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reveal = (element: Element) => {
      element.classList.add("is-visible");
    };
    const isInViewport = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    animated.forEach((element) => {
      if (isInViewport(element)) {
        reveal(element);
      } else {
        observer.observe(element);
      }
    });

    const fallback = window.setTimeout(() => {
      animated.forEach((element) => {
        if (isInViewport(element)) reveal(element);
      });
    }, 500);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useRevealAnimations();

  useEffect(() => {
    document.body.classList.toggle("no-scroll", modalOpen || menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [modalOpen, menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const openModal = () => setModalOpen(true);

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} closeMenu={closeMenu} />
      <main>
        <Hero openModal={openModal} />
        <Programacao />
        <Conferencistas />
        <LocalEvento />
        <Inscricao openModal={openModal} />
      </main>
      <Footer />
      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

function Header({
  menuOpen,
  setMenuOpen,
  closeMenu
}: {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  closeMenu: () => void;
}) {
  return (
    <header className="site-header" data-reveal>
      <a href="#inicio" className="header-logo" aria-label="Paternidade de Deus">
        <img src={`${ASSET}logo-header.png`} alt="I Congresso Internacional sobre Paternidade de Deus" />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Abrir menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Menu principal">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero({ openModal }: { openModal: () => void }) {
  return (
    <section className="hero-section" id="inicio">
      <div className="hero-content page-pad" data-reveal>
        <img className="hero-title-image" src={`${ASSET}logo-hero.png`} alt="Paternidade de Deus" />
        <h1>
          Uma jornada de fé no coração da devoção ao <strong>Pai Eterno</strong>
        </h1>
        <div className="hero-actions">
          <a className="button button-gold" href="#programacao">
            VER PROGRAMAÇÃO
          </a>
          <button className="button button-outline" type="button" onClick={openModal}>
            INSCREVA-SE
          </button>
        </div>
      </div>
    </section>
  );
}

function Programacao() {
  return (
    <section className="program-section section-pad" id="programacao">
      <img className="ornament ornament-program-right" src={`${ASSET}arabesco-programacao-direito.png`} alt="" />
      <img className="ornament ornament-program-left" src={`${ASSET}arabesco-programacao-esquerdo.png`} alt="" />

      <div className="section-heading" data-reveal>
        <img className="star" src={`${ASSET}estrela.png`} alt="" />
        <h2>PROGRAMAÇÃO</h2>
        <p>5 DIAS DE IMERSÃO TEOLÓGICA</p>
      </div>

      <div className="schedule-grid page-pad">
        {schedule.map((item, index) => (
          <article className="schedule-item" data-reveal key={`${item.day}-${item.text}`} style={{ transitionDelay: `${index * 70}ms` }}>
            <div className="date-circle">
              <strong>{item.day}</strong>
              <span>Nov</span>
            </div>
            <div className="schedule-card">
              <img src={`${ASSET}${item.icon}`} alt="" />
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Conferencistas() {
  return (
    <section className="speakers-section section-pad" id="conferencistas">
      <img className="speakers-bg" src={`${ASSET}divino-fundo.png`} alt="" />
      <img className="ornament ornament-speakers-right" src={`${ASSET}arabesco-conferencistas-direito.png`} alt="" />

      <div className="speakers-wrap page-pad">
        <div className="speakers-heading" data-reveal>
          <h2>CONFERENCISTAS E PRODUÇÃO ACADÊMICA</h2>
          <p>CONFERENCISTAS</p>
        </div>

        <div className="speaker-grid">
          {speakers.map((speaker, index) => (
            <article className="speaker-card" data-reveal key={speaker.name} style={{ transitionDelay: `${index * 60}ms` }}>
              <div className="speaker-photo">
                <img src={`${ASSET}${speaker.image}`} alt={speaker.name} />
              </div>
              <p>{speaker.name}</p>
            </article>
          ))}
        </div>

        <div className="gold-divider" aria-hidden="true">
          <span />
        </div>

        <div className="scientific-area" id="trabalhos-cientificos">
          <div className="scientific-visual" data-reveal>
            <h3>TRABALHOS CIENTÍFICOS</h3>
            <img src={`${ASSET}trabalhos-vetor.png`} alt="Santissima Trindade e Nossa Senhora" />
          </div>
          <p data-reveal>
            O congresso receberá comunicações científicas sobre Teologia Trinitária, Bíblia,
            Cristologia, Liturgia, Piedade Popular, Teologia Pastoral e temas relacionados à
            Paternidade de Deus.
          </p>
        </div>
      </div>
    </section>
  );
}

function LocalEvento() {
  return (
    <section className="local-section section-pad" id="local">
      <div className="local-wrap page-pad">
        <div className="local-copy" data-reveal>
          <h2>LOCAL DO EVENTO</h2>
          <div className="title-rule" aria-hidden="true">
            <span />
          </div>
          <div className="place-row">
            <img src={`${ASSET}icon-santuario.png`} alt="" />
            <div>
              <h3>
                SANTUÁRIO BASÍLICA
                <br />
                DO DIVINO PAI ETERNO
              </h3>
              <strong>Trindade, Goiás, Brasil</strong>
            </div>
          </div>
          <p>
            Um lugar de fé, acolhimento e espiritualidade, que nos inspira a contemplar o
            mistério da Paternidade de Deus
          </p>
        </div>

        <div className="local-image" data-reveal>
          <img src={`${ASSET}santuario.png`} alt="Santuário Basilica do Divino Pai Eterno" />
        </div>
      </div>
    </section>
  );
}

function Inscricao({ openModal }: { openModal: () => void }) {
  return (
    <section className="signup-section section-pad" id="inscricao">
      <img className="ornament ornament-signup-right"  />
      <div className="signup-box page-pad" data-reveal>
        <h2>INSCRIÇÃO</h2>
        <p>
          Participe deste encontro internacional de fé, teologia e devoção no Santuário Basílica
          do Divino Pai Eterno, em Trindade-GO.
        </p>
        <button className="button button-gold" type="button" onClick={openModal}>
          FAZER INSCRIÇÃO
        </button>
        <div className="signup-icons" aria-hidden="true">
          <img src={`${ASSET}icon-inscricao-01.png`} alt="" />
          <img src={`${ASSET}icon-inscricao-03.png`} alt="" />
          <img src={`${ASSET}icon-inscricao-02.png`} alt="" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <img className="ornament ornament-signup-right" src={`${ASSET}arabesco-inscricao-dreito.png`} alt="" />
      <img src={`${ASSET}logo-header.png`} alt="Paternidade de Deus" />
      <p>© Copyright,  Associação Filhos do Pai Eterno 2026</p>
    </footer>
  );
}

type RegistrationFormData = {
  nome: string;
  email: string;
  whatsapp: string;
  estado: string;
  cidade: string;
  trabalho: "sim" | "nao";
};

function RegistrationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<RegistrationFormData>({ defaultValues: { trabalho: "nao" } });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  function handleClose() {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 300);
  }

  function onSubmit() {
    setSubmitted(true);
  }

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleClose}>
      <section
        className="registration-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" aria-label="Fechar popup" onClick={handleClose}>
          ×
        </button>

        <h2 id="modal-title" className="modal-title">Garanta sua participação</h2>
        <img className="modal-simbolo-top" src={`${ASSET}simbolo.png`} alt="" />

        {submitted ? (
          <div className="modal-success">
            <p>Sua participação foi garantida.</p>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="modal-field">
              <label htmlFor="m-nome"></label>
              <input
                id="m-nome"
                type="text"
                placeholder="SEU NOME COMPLETO:"
                {...register("nome", { required: "Campo obrigatório" })}
              />
              {errors.nome && <span className="field-error">{errors.nome.message}</span>}
            </div>

            <div className="modal-row">
              <div className="modal-field">
                <label htmlFor="m-email"></label>
                <input
                  id="m-email"
                  type="email"
                  placeholder="SEU@EMAIL.COM"
                  {...register("email", {
                    required: "Campo obrigatório",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "E-mail inválido" }
                  })}
                />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </div>
              <div className="modal-field">
                <label htmlFor="m-whatsapp"></label>
                <input
                  id="m-whatsapp"
                  type="tel"
                  placeholder="(00) 00000-0000"
                  {...register("whatsapp", { required: "Campo obrigatório" })}
                />
                {errors.whatsapp && <span className="field-error">{errors.whatsapp.message}</span>}
              </div>
            </div>

            <div className="modal-row">
              <div className="modal-field">
                <label htmlFor="m-estado"></label>
                <input
                  id="m-estado"
                  type="text"
                  placeholder="UF"
                  {...register("estado", { required: "Campo obrigatório" })}
                />
                {errors.estado && <span className="field-error">{errors.estado.message}</span>}
              </div>
              <div className="modal-field">
                <label htmlFor="m-cidade"></label>
                <input
                  id="m-cidade"
                  type="text"
                  placeholder="SUA CIDADE"
                  {...register("cidade", { required: "Campo obrigatório" })}
                />
                {errors.cidade && <span className="field-error">{errors.cidade.message}</span>}
              </div>
            </div>

            <div className="modal-field">
              <p className="radio-label">Vai submeter trabalho científico?</p>
              <div className="radio-group">
                <label className="radio-option">
                  <input type="radio" value="sim" {...register("trabalho")} />
                  <span>Sim</span>
                </label>
                <label className="radio-option">
                  <input type="radio" value="nao" {...register("trabalho")} />
                  <span>Não</span>
                </label>
              </div>
            </div>

            <button className="button button-gold modal-submit" type="submit">
              FINALIZAR INSCRIÇÃO
            </button>
          </form>
        )}

        <img className="modal-simbolo-bottom" src={`${ASSET}simbolo.png`} alt="" />
       
      </section>
    </div>
  );
}
