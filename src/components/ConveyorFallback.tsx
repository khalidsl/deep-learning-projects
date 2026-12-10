import { materials } from './WasteObjects'

const rest = ['14cqw', '34cqw', '58cqw', '78cqw']

export default function ConveyorFallback() {
  return (
    <div
      className="absolute inset-0 overflow-hidden [container-type:inline-size]"
      role="img"
      aria-label="Illustration d'un convoyeur de tri avec une bouteille en plastique, une canette en métal, un carton et un bocal en verre, scannés par un portique de vision."
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,rgba(76,201,240,0.16),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-[16%] h-[26%] [perspective:700px]">
        <div className="relative h-full origin-bottom [transform:rotateX(58deg)] rounded-md bg-[#0b120f] shadow-[0_30px_60px_rgba(0,0,0,.6)] ring-1 ring-fresh/50">
          <div className="belt-lines absolute inset-0 rounded-md" />
          <div className="absolute inset-x-0 top-0 h-1.5 bg-fresh/70" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[27%] h-[40%]">
        {materials.map(({ key, Icon, w }, i) => (
          <div
            key={key}
            className="belt-item absolute bottom-0 left-0"
            style={{ animationDelay: `${-i * 3.5}s`, ['--rest' as string]: rest[i] }}
          >
            <Icon className={`${w} sm:w-[clamp(3rem,6vw,5.5rem)] drop-shadow-[0_14px_10px_rgba(0,0,0,.45)] ${key === 'carton' ? 'sm:!w-[clamp(4rem,8vw,7rem)]' : ''}`} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-[24%] left-1/2 h-[50%] w-[34%] max-w-[22rem] -translate-x-1/2" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-3 rounded-full bg-gradient-to-r from-deep via-fresh to-deep" />
        <div className="absolute inset-y-0 left-0 w-3 rounded bg-gradient-to-b from-deep to-forest" />
        <div className="absolute inset-y-0 right-0 w-3 rounded bg-gradient-to-b from-deep to-forest" />
        <div className="absolute inset-x-3 top-3 bottom-0 bg-gradient-to-b from-cyan/25 to-transparent [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)]" />
        <div className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_18px_4px_#4CC9F0]" />
      </div>
      <p className="absolute left-4 bottom-3 eyebrow !text-[0.62rem] text-mist/80">
        Illustration de repli · scène Spline non configurée
      </p>
    </div>
  )
}
