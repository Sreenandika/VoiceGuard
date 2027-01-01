const amplitudes = [8, 11, 8, 22, 30, 14, 23, 36, 20, 40, 26, 48, 58, 34, 18, 38, 48, 24, 32, 16, 11, 27, 15, 9, 11, 8]

export default function PreviewWaveform({ paused }: { paused: boolean }) {
  return (
    <div className="vg-active-waveform" data-paused={paused}>
      <svg viewBox="0 0 312 64" aria-hidden="true">
        {amplitudes.map((amplitude, index) => <line key={index} x1={6 + index * 12} x2={6 + index * 12}
          y1={32 - amplitude / 2} y2={32 + amplitude / 2} />)}
      </svg>
      <span>Illustrative audio</span>
    </div>
  )
}
