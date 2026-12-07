import { FiDownload } from "react-icons/fi";

const Hero = () => {
  return (
    <>
      <div className="hero" id="Inicio">
        <h1 className="cargo">Diseñador UX/UI · Desarrollador UI · QA Tester</h1>
        <p className="presentacion">
          ¡Hola! Soy <strong className="nombre">Julian Sanguineti</strong>. Soy un técnico en informática, diseñador UX/UI, desarrollador Front-End,
          y un QA tester (manual y automatizado), con previa experiencia en soporte técnico TI de Nivel 1, y una gran pasión por la tecnología. Me especializo
          en la intersección entre el diseño de interfaces, la calidad funcional y la asistencia al usuario: desde prototipar y maquetar soluciones web hasta probar
          su funcionamiento, documentar incidencias y brindar soporte técnico. Busco sumarme a un equipo de tecnología o producto digital (remoto, híbrido o presencial)
          donde aportar orden, criterio visual y capacidad resolutiva.
        </p>
        <a href="/mi-portafolio/Curriculo.docx" className="boton-cv" download="Curriculo.docx">Descargar CV<FiDownload className="download"/></a>
      </div>
    </>
  );
};

export default Hero;
