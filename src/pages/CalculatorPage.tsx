import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Trash2, Calculator as CalcIcon, RotateCcw, Info, ChevronDown,
} from 'lucide-react';
import type { CalculatorInputs, VehicleType } from '@/lib/carbon';
import { EMISSION_FACTORS, calculateEmissions, DEFAULT_INPUTS } from '@/lib/carbon';
import { store } from '@/lib/storage';
import { useToast } from '@/components/Toast';
import { DonutChart, ChartLegend } from '@/components/DonutChart';
import { ComparisonGauge } from '@/components/ComparisonGauge';
import { Reveal } from '@/components/Reveal';

export function CalculatorPage({
  state,
  onSaved,
}: {
  state: { inputs: CalculatorInputs; hasResult: boolean };
  onSaved: () => void;
}) {
  const toast = useToast();
  const navigate = useNavigate();
  const [inputs, setInputs] = useState<CalculatorInputs>(state.inputs);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const preview = useMemo(() => calculateEmissions(inputs), [inputs]);

  const set = <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) =>
    setInputs((prev) => ({ ...prev, [key]: value }));

  const updateTransport = (i: number, patch: Partial<CalculatorInputs['transport'][number]>) =>
    setInputs((prev) => ({
      ...prev,
      transport: prev.transport.map((t, idx) => (idx === i ? { ...t, ...patch } : t)),
    }));

  const addTransport = () =>
    setInputs((prev) => ({ ...prev, transport: [...prev.transport, { vehicleType: 'bus', kmPerWeek: 40 }] }));

  const removeTransport = (i: number) =>
    setInputs((prev) => ({ ...prev, transport: prev.transport.filter((_, idx) => idx !== i) }));

  function validate(): string[] {
    const errs: string[] = [];
    if (inputs.transport.length === 0) errs.push('Add at least one transport mode (or set distance to 0).');
    for (const t of inputs.transport) {
      if (t.kmPerWeek < 0 || t.kmPerWeek > 3000) errs.push('Weekly distance must be between 0 and 3,000 km.');
    }
    if (inputs.electricityKwhPerMonth < 0 || inputs.electricityKwhPerMonth > 10000)
      errs.push('Monthly electricity must be between 0 and 10,000 kWh.');
    if (inputs.wasteKgPerWeek < 0 || inputs.wasteKgPerWeek > 500)
      errs.push('Weekly waste must be between 0 and 500 kg.');
    if (inputs.recycleShare < 0 || inputs.recycleShare > 100) errs.push('Recycling share must be 0–100%.');
    return errs;
  }

  function handleSave() {
    const errs = validate();
    setErrors(errs);
    if (errs.length > 0) {
      toast('Please fix the highlighted inputs.', 'warning');
      return;
    }
    store.setCalculatorInputs(inputs);
    store.setOnboarded();
    onSaved();
    toast('Footprint saved! Check your dashboard.');
    navigate('/dashboard');
  }

  function handleReset() {
    setInputs({ ...DEFAULT_INPUTS });
    store.resetCalculatorInputs();
    setErrors([]);
    toast('Inputs reset to sample values.', 'info');
  }

  const donutData = preview.categories
    .filter((c) => c.tonsPerYear > 0.001)
    .map((c) => ({ label: c.label, value: c.tonsPerYear, color: c.color }));

  const num = (v: number) => v.toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-forest-950">Carbon Calculator</h1>
          <p className="mt-1 text-forest-600 max-w-2xl">
            Estimate your yearly CO\u2082 footprint from transport, home energy, food, waste and flights
            using documented emission factors.
          </p>
        </div>
      </Reveal>

      {errors.length > 0 && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <ul className="list-disc list-inside space-y-0.5">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-start">
        {/* Inputs */}
        <div className="space-y-5">
          <Reveal>
            <section className="card p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-semibold text-forest-950">Transport</h2>
                  <p className="text-xs text-forest-600 mt-0.5">Average distance travelled per week</p>
                </div>
                <button onClick={addTransport} className="btn-ghost !text-forest-600">
                  <Plus className="h-4 w-4" />
                  Add mode
                </button>
              </div>
              <div className="space-y-3">
                {inputs.transport.map((t, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-3 sm:items-end">
                    <div className="flex-1">
                      <label className="label">Vehicle type</label>
                      <select
                        className="input"
                        value={t.vehicleType}
                        onChange={(e) => updateTransport(i, { vehicleType: e.target.value as VehicleType })}
                      >
                        {Object.entries(EMISSION_FACTORS.transport).map(([key, v]) => (
                          <option key={key} value={key}>
                            {v.label} ({v.factor} kg/km)
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="label">Km per week</label>
                      <input
                        type="number"
                        min={0}
                        max={3000}
                        className="input"
                        value={t.kmPerWeek}
                        onChange={(e) => updateTransport(i, { kmPerWeek: Number(e.target.value) })}
                      />
                    </div>
                    {inputs.transport.length > 1 && (
                      <button
                        onClick={() => removeTransport(i)}
                        className="btn-ghost !px-3 text-red-500 hover:!bg-red-50 self-end mb-0.5"
                        aria-label="Remove transport row"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="card p-6">
              <h2 className="font-semibold text-forest-950">Home energy</h2>
              <p className="text-xs text-forest-600 mt-0.5 mb-5">Monthly electricity and cooking gas usage</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Electricity (kWh / month)</label>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    className="input"
                    value={inputs.electricityKwhPerMonth}
                    onChange={(e) => set('electricityKwhPerMonth', Number(e.target.value))}
                  />
                  <p className="mt-1 text-[11px] text-forest-500">
                    On your bill. 0.71 kg CO\u2082 per kWh (India grid avg).
                  </p>
                </div>
                <div>
                  <label className="label">LPG cylinders / month</label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.5}
                    className="input"
                    value={inputs.lpgCylindersPerMonth}
                    onChange={(e) => set('lpgCylindersPerMonth', Number(e.target.value))}
                  />
                  <p className="mt-1 text-[11px] text-forest-500">14.2 kg domestic cylinder ≈ 42.5 kg CO\u2082.</p>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="card p-6">
              <h2 className="font-semibold text-forest-950">Waste</h2>
              <p className="text-xs text-forest-600 mt-0.5 mb-5">Household waste and how much you divert from landfill</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Waste (kg / week)</label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    className="input"
                    value={inputs.wasteKgPerWeek}
                    onChange={(e) => set('wasteKgPerWeek', Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="label">Recycled / composted: {inputs.recycleShare}%</label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={inputs.recycleShare}
                    onChange={(e) => set('recycleShare', Number(e.target.value))}
                    className="w-full mt-2.5 accent-forest-600"
                  />
                  <p className="mt-1 text-[11px] text-forest-500">
                    Recycled waste emits ~0.13 vs 0.58 kg CO\u2082 per kg landfilled.
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="card p-6">
              <button
                className="w-full flex items-center justify-between"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                <div className="text-left">
                  <h2 className="font-semibold text-forest-950">Food & flights</h2>
                  <p className="text-xs text-forest-600 mt-0.5">Diet type and flights per year</p>
                </div>
                <ChevronDown className={`h-5 w-5 text-forest-500 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
              </button>
              {showAdvanced && (
                <div className="grid sm:grid-cols-2 gap-4 mt-5 animate-fade-in">
                  <div>
                    <label className="label">Diet</label>
                    <select
                      className="input"
                      value={inputs.diet}
                      onChange={(e) => set('diet', e.target.value as CalculatorInputs['diet'])}
                    >
                      {Object.entries(EMISSION_FACTORS.diet).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label} ({v.factor} kg CO\u2082e/day)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Short flights / year (&lt; 3 hrs)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="input"
                      value={inputs.shortFlightsPerYear}
                      onChange={(e) => set('shortFlightsPerYear', Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="label">Long flights / year (&gt; 3 hrs)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="input"
                      value={inputs.longFlightsPerYear}
                      onChange={(e) => set('longFlightsPerYear', Number(e.target.value))}
                    />
                  </div>
                </div>
              )}
            </section>
          </Reveal>
        </div>

        {/* Live results */}
        <div className="lg:sticky lg:top-24 space-y-5">
          <Reveal>
            <div className="card p-6">
              <h2 className="font-semibold text-forest-950 mb-1">Live estimate</h2>
              <p className="text-xs text-forest-600 mb-5">Updates as you type</p>
              <div className="flex flex-col items-center gap-6">
                <DonutChart
                  data={donutData}
                  centerValue={`${preview.totalTonsPerYear.toFixed(1)}t`}
                  centerLabel="CO\u2082 / year"
                />
                <div className="w-full">
                  <ChartLegend data={donutData} />
                </div>
              </div>
              <div className="mt-6 rounded-xl bg-forest-50 p-4 text-sm text-forest-800 leading-relaxed">
                <span className="font-semibold">
                  {preview.vsWorld <= 0
                    ? `${Math.abs(preview.vsWorld).toFixed(0)}% below`
                    : `${preview.vsWorld.toFixed(0)}% above`}
                </span>{' '}
                the world average of {preview.worldAvgTons} t per person.
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="card p-6">
              <h2 className="font-semibold text-forest-950 mb-1">Where you sit</h2>
              <p className="text-xs text-forest-600 mb-6">Tonnes CO\u2082e per person per year (estimates)</p>
              <ComparisonGauge
                value={preview.totalTonsPerYear}
                min={0}
                max={16}
                markers={[
                  { value: preview.indiaAvgTons, label: 'India avg' },
                  { value: preview.worldAvgTons, label: 'World avg' },
                  { value: 14.9, label: 'USA avg' },
                ]}
              />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="card p-6">
              <div className="flex items-start gap-2.5 mb-4 text-xs text-forest-600 leading-relaxed">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                Factors: petrol car 0.171, diesel 0.168, EV 0.053, bus 0.097, train 0.041 kg/km;
                grid power 0.71 kg/kWh; landfill waste 0.58 kg/kg — approximate published averages.
              </div>
              <div className="flex gap-3">
                <button onClick={handleSave} className="btn-primary flex-1">
                  <CalcIcon className="h-4 w-4" />
                  Save Footprint
                </button>
                <button onClick={handleReset} className="btn-secondary" aria-label="Reset inputs">
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
