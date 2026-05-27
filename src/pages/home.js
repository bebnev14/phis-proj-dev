import { useNavigate } from 'react-router-dom';
import '../styles/App.css';
import '../styles/home.css';

const simulations = [
  {
    id: 'pendulum',
    title: 'Маятник',
    subtitle: 'Математический маятник',
    description: 'Колебания под действием гравитации. Настройте длину, угол и ускорение свободного падения.',
    path: '/маятник',
    icon: '',
    available: true,
  },
  {
    id: 'gas',
    title: 'Идеальный газ',
    subtitle: 'Молекулярная кинетика',
    description: 'Движение частиц газа. Законы Бойля–Мариотта и Гей-Люссака в действии.',
    path: '/',
    icon: '',
    available: true,
  },
  {
    id: 'waves',
    title: 'Волны',
    subtitle: 'Механические волны',
    description: 'Интерференция, дифракция и стоячие волны. Изменяйте частоту и амплитуду.',
    path: '/',
    icon: '',
    available: false,
  },
  {
    id: 'gravity',
    title: 'Гравитация',
    subtitle: 'Небесная механика',
    description: 'Орбиты тел под действием гравитационных сил. Закон Ньютона в пространстве.',
    path: '/',
    icon: '',
    available: false,
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-root">
      {/* Grid texture overlay */}
      <div className="home-grid-bg" />

      <header className="home-header">
        <h1 className="home-title">Φизические симуляции</h1>
        <p className="home-subtitle">Интерактивные модели физических явлений</p>
        <div className="home-header-line" />
      </header>

      <main className="home-cards">
        {simulations.map((sim, i) => sim.available && (
          <button
            key={sim.id}
            className={`sim-card ${'sim-card--active'}`}
            onClick={() => navigate(sim.path)}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {/* <div className="sim-card__icon">{sim.icon}</div> */}
            <div className="sim-card__body">
              <div className="sim-card__top">
                <span className="sim-card__title">{sim.title}</span>
              </div>
              <span className="sim-card__sub">{sim.subtitle}</span>
              <p className="sim-card__desc">{sim.description}</p>
            </div>
            <div className="sim-card__arrow">{'→'}</div>
          </button>
        ))}
      </main>

      <footer className="home-footer">
        <span>Итоговый проект · 2026</span>
      </footer>
    </div>
  );
}
