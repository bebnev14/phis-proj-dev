import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/pendulum.css';
import PendulumSimulator from '../components/Pendulum_main';

function Pendulum() {
  const navigate = useNavigate();

  // ==================== Применяемые параметры (обновляются только по кнопке) ====================
  const [settings, setSettings] = useState({
    L: 1.5,
    initialAngleDeg: 45,
    G: 9.81
  });

  // ==================== Строки ввода (можно стирать полностью и писать дробные через точку или запятую) ====================
  const [LInput, setLInput] = useState('1.5');
  const [angleInput, setAngleInput] = useState('45');
  const [GInput, setGInput] = useState('9.81');

  const [resetKey, setResetKey] = useState(0);

  const handleRun = () => {
    let newL = parseFloat(LInput.replace(',', '.')) || settings.L;
    let newAngle = parseFloat(angleInput) || settings.initialAngleDeg;
    let newG = parseFloat(GInput.replace(',', '.')) || settings.G;

    if (newL <= 0) newL = settings.L;
    if (newG <= 0) newG = settings.G;
    if (newAngle > 179) newAngle = 179;

    setSettings({
      L: newL,
      initialAngleDeg: Math.round(newAngle),
      G: newG
    });

    setResetKey((prev) => prev + 1);
  };

  return (
    <div className="page">
      <div className='grid-bg' />

      <button
        onClick={() => navigate('/')}
        className="back-button"
      >
        ← Назад
      </button>

      <h1 className="title">Математический маятник</h1>

      <div className="simulator">
        <div className="simulation-area">
          <div className="pendulum-container">
            <PendulumSimulator
              key={resetKey}
              L={settings.L}
              initialAngleDeg={settings.initialAngleDeg}
              G={settings.G}
            />
          </div>
        </div>

        <div className="control-panel">
          <h2>Параметры</h2>

          {/* Длина */}
          <div className="mb-8">
            <label className="block text-left text-lg font-medium mb-3">Длина (м)</label>
            <div className="flex justify-center">
              <input
                type="text"
                value={LInput}
                onChange={(e) => setLInput(e.target.value)}
                placeholder="1.5"
                className="control-panel input"
              />
            </div>
          </div>

          {/* Начальный угол */}
          <div className="mb-8">
            <label className="block text-left text-lg font-medium mb-3">Начальный угол (°)</label>
            <div className="flex justify-center">
              <input
                type="text"
                value={angleInput}
                onChange={(e) => setAngleInput(e.target.value)}
                placeholder="45"
                className="control-panel input"
              />
            </div>
          </div>

          {/* Ускорение */}
          <div className="mb-8">
            <label className="block text-left text-lg font-medium mb-3">Ускорение (м/с²)</label>
            <div className="flex justify-center">
              <input
                type="text"
                value={GInput}
                onChange={(e) => setGInput(e.target.value)}
                placeholder="9.81"
                className="control-panel input"
              />
            </div>
          </div>

          <button onClick={handleRun} className="control-panel button">
            Запустить
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pendulum;
