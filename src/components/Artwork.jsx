import Icon from './Icon'

export function HeroArt() {
  return (
    <div className='hero-art' aria-hidden='true'>
      <svg className='hero-art-svg' viewBox='0 0 620 560' role='presentation'>
        <defs>
          <linearGradient id='heroBg' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor='#082553' />
            <stop offset='0.58' stopColor='#12478E' />
            <stop offset='1' stopColor='#2C70C9' />
          </linearGradient>
          <pattern id='heroDots' width='24' height='24' patternUnits='userSpaceOnUse'>
            <circle cx='2' cy='2' r='1.4' fill='rgba(255,255,255,.16)' />
          </pattern>
        </defs>
        <rect width='620' height='560' rx='36' fill='url(#heroBg)' />
        <rect width='620' height='560' rx='36' fill='url(#heroDots)' opacity='.6' />
        <circle cx='486' cy='104' r='108' fill='#E9B832' opacity='.95' />
        <circle cx='486' cy='104' r='142' fill='none' stroke='rgba(255,255,255,.2)' strokeWidth='2' strokeDasharray='5 10' />
        <circle cx='100' cy='172' r='99' fill='none' stroke='rgba(255,255,255,.28)' strokeWidth='2' />
        <ellipse cx='100' cy='172' rx='49' ry='99' fill='none' stroke='rgba(255,255,255,.2)' strokeWidth='2' />
        <path d='M1 172h198M100 73v198M43 112c34 24 80 24 114 0M43 232c34-24 80-24 114 0' fill='none' stroke='rgba(255,255,255,.2)' strokeWidth='2' />
        <path d='M0 454c121-44 234-40 341 5 95 40 195 36 279-4v105H0V454Z' fill='#F4F7FC' />
        <path d='M0 475c126-48 240-40 348 3 90 35 180 31 272-6v88H0V475Z' fill='#FFFFFF' opacity='.6' />
        <g transform='translate(356 176)'>
          <path d='m110 0 110 47-110 44L0 47 110 0Z' fill='#F8F2DF' />
          <rect x='38' y='73' width='144' height='20' rx='4' fill='#D7E4F7' />
          <rect x='50' y='93' width='21' height='136' rx='4' fill='#EFC74F' />
          <rect x='91' y='93' width='21' height='136' rx='4' fill='#EFC74F' />
          <rect x='132' y='93' width='21' height='136' rx='4' fill='#EFC74F' />
          <rect x='171' y='93' width='21' height='136' rx='4' fill='#EFC74F' />
          <rect x='30' y='145' width='164' height='84' rx='4' fill='#E8EEF7' />
          <path d='M90 169h44v34H90z' fill='#0D3472' />
          <path d='M101 180h22v23h-22z' fill='#BFD8FA' />
          <rect x='20' y='229' width='184' height='15' rx='4' fill='#BFD0E7' />
          <rect x='8' y='244' width='208' height='14' rx='4' fill='#D7E4F7' />
          <path d='M110 0V-34' stroke='#F7F9FD' strokeWidth='4' />
          <path d='m110-33 43 11-43 13V-33Z' fill='#E9B832' />
        </g>
        <g transform='translate(197 245)'>
          <path d='M18 173c2-70 25-111 65-111 37 0 62 43 65 111H18Z' fill='#F2F6FC' />
          <path d='M50 79c1-28 14-45 33-45s33 17 34 45l-13 36H63L50 79Z' fill='#F2F6FC' />
          <ellipse cx='83' cy='74' rx='31' ry='38' fill='#9B653F' />
          <path d='M50 68c4-29 18-44 39-44 17 0 29 12 34 33-18-5-38-11-55-5-8 8-12 14-18 16Z' fill='#172034' />
          <path d='M47 56c9-32 29-46 54-40 16 4 26 18 28 37-18-10-44-18-82 3Z' fill='#172034' />
          <path d='M24 109c-16 21-17 52-2 70l31-16-7-49-22-5Z' fill='#E8B52D' />
          <path d='M36 173 54 91l29 24 26-24 15 82H36Z' fill='#0F3D81' />
          <path d='m83 115 12 18-12 15-12-15 12-18Z' fill='#F2F6FC' />
          <path d='M109 121c14 12 24 31 25 52h-28l-12-42 15-10Z' fill='#10458F' />
          <rect x='126' y='151' width='30' height='42' rx='6' fill='#F4F7FC' transform='rotate(-8 126 151)' />
          <circle cx='140' cy='158' r='7' fill='#DBA61D' />
        </g>
        <g transform='translate(67 290)'>
          <path d='M22 139c2-54 22-87 57-87 32 0 54 34 59 87H22Z' fill='#E8B52D' />
          <path d='M53 91c0-26 11-43 28-43 18 0 30 17 30 43v15H53V91Z' fill='#D9646A' />
          <ellipse cx='82' cy='61' rx='28' ry='34' fill='#B97850' />
          <path d='M54 53c4-25 17-38 34-38 16 0 28 13 29 36-16-5-42-8-63 2Z' fill='#2D1B24' />
          <path d='M48 81c4 27 14 41 34 41 19 0 30-14 35-41l-12-9H60l-12 9Z' fill='#2D1B24' />
          <path d='M55 56c9 1 20-2 33-14 7 10 16 15 27 17' fill='none' stroke='#49303A' strokeWidth='7' strokeLinecap='round' />
          <path d='M22 139c5-43 23-70 58-70 32 0 52 28 58 70H22Z' fill='#F4F7FC' />
          <path d='M65 101 82 123l17-22 12 38H52l13-38Z' fill='#164B92' />
        </g>
        <g transform='translate(98 124) rotate(-8)'>
          <rect width='128' height='72' rx='14' fill='rgba(255,255,255,.92)' />
          <circle cx='30' cy='36' r='17' fill='#EAF2FD' />
          <path d='M19 42c4-14 19-15 23-1m-15-8h1m7 0h1' fill='none' stroke='#12478E' strokeWidth='3.2' strokeLinecap='round' />
          <rect x='57' y='23' width='54' height='7' rx='3.5' fill='#0A2A66' />
          <rect x='57' y='39' width='38' height='6' rx='3' fill='#C2D1E6' />
        </g>
        <g transform='translate(413 343) rotate(5)'>
          <rect width='146' height='62' rx='14' fill='#FFFFFF' />
          <circle cx='31' cy='31' r='18' fill='#FBF1D0' />
          <path d='m22 31 6 6 12-14' fill='none' stroke='#B9870E' strokeWidth='3.5' strokeLinecap='round' strokeLinejoin='round' />
          <rect x='60' y='20' width='62' height='7' rx='3.5' fill='#0A2A66' />
          <rect x='60' y='36' width='43' height='6' rx='3' fill='#C2D1E6' />
        </g>
        <path d='M154 230c55-91 137-107 223-72' fill='none' stroke='#F0C64B' strokeWidth='3' strokeLinecap='round' strokeDasharray='5 10' />
        <path d='m365 142 17 22-27-4 10-18Z' fill='#F0C64B' />
      </svg>
      <div className='hero-float hero-float--top'>
        <span className='hero-float-icon'><Icon name='globe' size={22} /></span>
        <span><small>Lorem ipsum</small><strong>Dolor sit amet</strong></span>
      </div>
      <div className='hero-float hero-float--bottom'>
        <span className='hero-float-icon hero-float-icon--gold'><Icon name='award' size={22} /></span>
        <span><small>Consectetur</small><strong>Adipiscing elit</strong></span>
      </div>
      <div className='hero-ring hero-ring--one' />
      <div className='hero-ring hero-ring--two' />
    </div>
  )
}

const sceneBackdrop = {
  blue: ['#DFECFD', '#BED7FA', '#1757A5', '#F2C64C'],
  gold: ['#FBF0CF', '#F4DCA0', '#B9860D', '#0D3472'],
  navy: ['#0A2858', '#154B91', '#F1C64A', '#FFFFFF'],
  sky: ['#E8F4FC', '#BBDDF4', '#205B9F', '#E8B631'],
}

function SceneDetails({ variant }) {
  if (variant === 'documents') return <g><rect x='144' y='52' width='184' height='222' rx='18' fill='#FFFFFF' stroke='#CDD9EA' strokeWidth='3' /><rect x='176' y='84' width='118' height='15' rx='7.5' fill='#123D7C' /><rect x='176' y='116' width='88' height='10' rx='5' fill='#D2DDEB' /><rect x='176' y='142' width='112' height='10' rx='5' fill='#D9E3EF' /><rect x='176' y='168' width='95' height='10' rx='5' fill='#D9E3EF' /><rect x='176' y='194' width='118' height='10' rx='5' fill='#D9E3EF' /><circle cx='280' cy='230' r='27' fill='#E8B632' /><path d='m267 230 9 9 18-21' fill='none' stroke='#FFFFFF' strokeWidth='5' strokeLinecap='round' strokeLinejoin='round' /><path d='m92 88 55-24 42 96-38 17-59-89Z' fill='#D3A11B' /><path d='m109 116 48 48' stroke='#F9E7B3' strokeWidth='6' strokeLinecap='round' /></g>
  if (variant === 'world') return <g><circle cx='200' cy='158' r='96' fill='#FFFFFF' stroke='#1B58A3' strokeWidth='4' /><ellipse cx='200' cy='158' rx='41' ry='96' fill='none' stroke='#7DA7DB' strokeWidth='3' /><path d='M104 158h192M122 104c42 26 113 26 156 0M122 212c42-26 113-26 156 0' fill='none' stroke='#9ABCE5' strokeWidth='3' /><path d='M167 93c23-6 43 4 48 21-12 13-29 13-40 8-5 13-18 20-30 14-8-14-6-34 22-43Zm64 55c17 5 28 21 22 37-12 12-29 9-39 0-4-14 1-29 17-37Zm-63 23c15-5 28 4 31 18-8 14-24 22-40 14-7-12-5-24 9-32Z' fill='#E5B42D' /><path d='M75 230c54-69 149-92 253-54' fill='none' stroke='#E5B42D' strokeWidth='4' strokeLinecap='round' strokeDasharray='7 10' /><path d='m323 183 24 1-14 19-10-20Z' fill='#E5B42D' /><circle cx='94' cy='210' r='8' fill='#174D92' /><circle cx='347' cy='117' r='8' fill='#174D92' /></g>
  if (variant === 'growth') return <g><path d='M96 244h98V166h60V104h61V56h53v188H96Z' fill='#FFFFFF' opacity='.95' /><path d='M112 232h68v-62h58v-58h57V77h38' fill='none' stroke='#E6B42C' strokeWidth='8' strokeLinecap='round' strokeLinejoin='round' /><path d='m312 52 40 22-33 23-7-45Z' fill='#E6B42C' /><circle cx='363' cy='74' r='17' fill='#0E3775' /><path d='M351 100c5-28 20-38 38-25l17 36-19 18-36-29Z' fill='#1A58A5' /><rect x='85' y='245' width='318' height='12' rx='6' fill='#174D92' /><path d='M130 244v-39h38v39m18-66h38v66m20-108h36v108' fill='none' stroke='#8FB1DC' strokeWidth='3' /></g>
  if (variant === 'travel') return <g><circle cx='146' cy='158' r='91' fill='#FFFFFF' /><circle cx='146' cy='158' r='68' fill='none' stroke='#BFCDE1' strokeWidth='3' strokeDasharray='6 8' /><path d='m126 164 20 21-11-42 33-20m-35 41 34-22 24 36-35 28' fill='none' stroke='#174D92' strokeWidth='4' strokeLinecap='round' strokeLinejoin='round' /><path d='m275 78 83 62-56 2-13 52-30-63-27-7 43-46Z' fill='#FFFFFF' stroke='#174D92' strokeWidth='4' strokeLinejoin='round' /><path d='m255 124 103 16' stroke='#E6B42C' strokeWidth='7' strokeLinecap='round' /><path d='M274 193c17-24 43-36 69-36 6 21 1 45-15 62l-16 17-20-16c6-13 3-25-7-33l-11 6Z' fill='#E6B42C' /><path d='m318 224 8 8 18-20' fill='none' stroke='#FFFFFF' strokeWidth='5' strokeLinecap='round' strokeLinejoin='round' /></g>
  if (variant === 'placement') return <g><path d='M87 232c59-73 158-109 285-72' fill='none' stroke='#E6B42C' strokeWidth='5' strokeLinecap='round' strokeDasharray='7 10' /><path d='M228 49c-48 0-86 36-86 83 0 62 86 134 86 134s86-72 86-134c0-47-38-83-86-83Z' fill='#FFFFFF' /><circle cx='228' cy='132' r='34' fill='#174D92' /><path d='m196 124 32-16 32 16-32 16-32-16Z' fill='#E8B632' /><path d='M207 134v20c14 11 29 11 43 0v-20l-22 11-21-11Z' fill='#E8B632' /><circle cx='103' cy='196' r='15' fill='#E8B632' /><path d='M103 182c4 18 4 29 0 38' stroke='#FFFFFF' strokeWidth='3' fill='none' /><circle cx='351' cy='99' r='13' fill='#E8B632' /><path d='M351 86v26m-13-13h26' stroke='#FFFFFF' strokeWidth='2.5' /></g>
  if (variant === 'graduation') return <g><ellipse cx='232' cy='236' rx='136' ry='27' fill='rgba(255,255,255,.75)' /><path d='m232 78-144 62 144 62 144-62-144-62Z' fill='#E8B632' /><path d='M140 165v75c55 41 129 41 184 0v-75l-94 41-90-41Z' fill='#174D92' /><path d='M365 146v95' stroke='#E8B632' strokeWidth='6' strokeLinecap='round' /><path d='M365 235c-17 6-26 19-19 31s25 5 25-11' fill='#E8B632' /><path d='m79 90 4 11 12 1-9 7 3 12-10-7-10 7 3-12-9-7 12-1 4-11Z' fill='#FFFFFF' /><rect x='304' y='199' width='124' height='52' rx='8' fill='#FFFFFF' transform='rotate(-7 304 199)' /><path d='m330 218 89-11M333 232l67-8' stroke='#C3CFDF' strokeWidth='5' strokeLinecap='round' /></g>
  if (variant === 'books') return <g><ellipse cx='238' cy='244' rx='148' ry='28' fill='rgba(255,255,255,.68)' /><rect x='102' y='206' width='272' height='45' rx='10' fill='#174D92' /><rect x='122' y='168' width='232' height='45' rx='10' fill='#E8B632' /><rect x='143' y='130' width='194' height='45' rx='10' fill='#FFFFFF' /><path d='M165 130v45m24-45v45m130-45v45' stroke='#BFCEE1' strokeWidth='4' /><path d='M192 92c-31-18-66-20-103-5v65c37-15 72-13 103 5 32-18 67-20 104-5V87c-37-15-72-13-104 5Z' fill='#FFFFFF' /><path d='M192 92v65M124 106c22-4 41-2 57 5m22 10c19-9 39-11 61-7' fill='none' stroke='#AFC1D9' strokeWidth='4' /></g>
  if (variant === 'library') return <g><rect x='83' y='61' width='310' height='191' rx='15' fill='#FFFFFF' /><rect x='105' y='81' width='118' height='54' rx='6' fill='#174D92' /><rect x='241' y='81' width='130' height='54' rx='6' fill='#DDE8F6' /><rect x='105' y='155' width='170' height='65' rx='6' fill='#DDE8F6' /><rect x='293' y='155' width='78' height='65' rx='6' fill='#174D92' /><path d='M124 81v54m21-54v54m87-54v54m90 0v65m20-65v65m20-65v65' stroke='rgba(255,255,255,.35)' strokeWidth='5' /><path d='M186 63h103' stroke='#E8B632' strokeWidth='7' strokeLinecap='round' /><circle cx='237' cy='57' r='16' fill='#E8B632' /><path d='M83 252h310' stroke='#174D92' strokeWidth='8' strokeLinecap='round' /></g>
  if (variant === 'counsel') return <g><circle cx='160' cy='148' r='55' fill='#FFFFFF' /><circle cx='160' cy='135' r='21' fill='#9A6848' /><path d='M126 184c4-31 19-47 34-47s31 16 35 47h-69Z' fill='#174D92' /><circle cx='283' cy='136' r='52' fill='#FFFFFF' /><circle cx='283' cy='124' r='20' fill='#C28A62' /><path d='M250 171c4-29 18-44 33-44s30 15 34 44h-67Z' fill='#E8B632' /><path d='M204 193c-1 38 24 62 54 62s55-24 54-62l-54 20-54-20Z' fill='#DCE9FA' /><path d='M212 260c10 24 28 38 46 38s36-14 46-38l-46-19-46 19Z' fill='#174D92' /><rect x='185' y='48' width='142' height='55' rx='18' fill='#FFFFFF' /><path d='M239 102v23l26-23' fill='#FFFFFF' /><circle cx='221' cy='76' r='5' fill='#174D92' /><circle cx='256' cy='76' r='5' fill='#174D92' /><circle cx='291' cy='76' r='5' fill='#174D92' /></g>
  if (variant === 'advising') return <g><rect x='84' y='217' width='312' height='18' rx='9' fill='#174D92' /><path d='M132 217v46m216-46v46' stroke='#174D92' strokeWidth='10' strokeLinecap='round' /><circle cx='167' cy='128' r='31' fill='#9B653F' /><path d='M127 211c3-50 18-79 40-79s38 29 41 79h-81Z' fill='#E8B632' /><path d='M137 116c6-27 25-37 45-28 9 5 14 15 15 29-19-8-37-10-60-1Z' fill='#1E2433' /><circle cx='313' cy='119' r='30' fill='#C18A62' /><path d='M273 211c3-51 18-81 40-81s38 30 41 81h-81Z' fill='#174D92' /><path d='M284 108c8-27 28-37 48-27 8 5 12 14 13 25-20-6-38-6-61 2Z' fill='#6B3E2C' /><rect x='198' y='171' width='82' height='50' rx='6' fill='#FFFFFF' /><path d='M210 185h58m-58 12h39' stroke='#A9BEDB' strokeWidth='5' strokeLinecap='round' /><path d='M223 78c13-26 39-34 65-17' fill='none' stroke='#FFFFFF' strokeWidth='5' strokeDasharray='7 9' strokeLinecap='round' /></g>
  if (variant === 'campus') return <g><circle cx='365' cy='84' r='39' fill='#E8B632' /><path d='m238 65 127 55-127 56-127-56 127-55Z' fill='#FFFFFF' /><rect x='132' y='129' width='212' height='21' rx='4' fill='#B9CBE2' /><rect x='147' y='150' width='23' height='94' fill='#FFFFFF' /><rect x='195' y='150' width='23' height='94' fill='#FFFFFF' /><rect x='258' y='150' width='23' height='94' fill='#FFFFFF' /><rect x='305' y='150' width='23' height='94' fill='#FFFFFF' /><rect x='180' y='185' width='116' height='59' rx='4' fill='#174D92' /><path d='M214 244v-45h48v45' fill='#DDE8F6' /><rect x='118' y='244' width='240' height='16' rx='5' fill='#BFD1E7' /><rect x='101' y='260' width='274' height='13' rx='5' fill='#D7E4F4' /><circle cx='90' cy='207' r='34' fill='#174D92' /><rect x='83' y='207' width='14' height='51' rx='6' fill='#6F482F' /><circle cx='387' cy='211' r='31' fill='#E8B632' /><rect x='381' y='211' width='13' height='47' rx='6' fill='#6F482F' /></g>
  return <g><rect x='103' y='88' width='274' height='157' rx='16' fill='#FFFFFF' /><rect x='127' y='111' width='132' height='108' rx='9' fill='#174D92' /><circle cx='159' cy='144' r='18' fill='#DDE8F6' /><path d='M133 203c6-29 19-42 28-42s23 13 28 42h-56Z' fill='#DDE8F6' /><circle cx='216' cy='143' r='17' fill='#E8B632' /><path d='M192 202c5-28 15-40 24-40s19 12 24 40h-48Z' fill='#E8B632' /><rect x='276' y='119' width='77' height='13' rx='6.5' fill='#174D92' /><rect x='276' y='145' width='54' height='10' rx='5' fill='#C8D6E8' /><rect x='276' y='169' width='69' height='10' rx='5' fill='#C8D6E8' /><path d='M76 246h326l-13 20H89l-13-20Z' fill='#174D92' /></g>
}

export function SceneArt({ variant = 'campus', tone = 'blue', className = '' }) {
  const colors = sceneBackdrop[tone] || sceneBackdrop.blue
  return (
    <div className={`scene-art scene-art--${tone} ${className}`} style={{ '--scene-a': colors[0], '--scene-b': colors[1], '--scene-c': colors[2], '--scene-d': colors[3] }} aria-hidden='true'>
      <svg viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'>
        <circle cx='416' cy='48' r='104' fill='rgba(255,255,255,.25)' />
        <circle cx='42' cy='284' r='103' fill='rgba(255,255,255,.18)' />
        <path d='M-20 286C80 222 176 235 265 275c72 33 148 29 235-20v85H-20v-54Z' fill='rgba(255,255,255,.18)' />
        <g opacity='.25'>
          <circle cx='48' cy='66' r='2.5' fill='currentColor' /><circle cx='66' cy='66' r='2.5' fill='currentColor' /><circle cx='84' cy='66' r='2.5' fill='currentColor' />
          <circle cx='48' cy='84' r='2.5' fill='currentColor' /><circle cx='66' cy='84' r='2.5' fill='currentColor' /><circle cx='84' cy='84' r='2.5' fill='currentColor' />
        </g>
        <SceneDetails variant={variant} />
      </svg>
    </div>
  )
}

const portraitPalettes = [
  ['#DDE9FB', '#B9D2F5', '#0D3572', '#8D5A3A', '#181B25', 'short'],
  ['#F8EAC3', '#F0D486', '#16509A', '#6F442E', '#151923', 'short'],
  ['#E5EEF9', '#C2D9F3', '#184C8E', '#BC7D59', '#2A1A20', 'long'],
  ['#F3E4C5', '#E7C577', '#0A2A66', '#72452E', '#181B23', 'short'],
  ['#E3F0FA', '#B6D7F0', '#E4B12C', '#A66D4B', '#2A1723', 'bun'],
  ['#EDE6D9', '#D9C7A8', '#164B92', '#8D5B3A', '#171B25', 'short'],
]

export function PortraitArt({ variant = 0, name = 'DLC consultant', className = '' }) {
  const [bgA, bgB, jacket, skin, hair, style] = portraitPalettes[variant % portraitPalettes.length]
  return (
    <div className={`portrait-art ${className}`} style={{ '--portrait-a': bgA, '--portrait-b': bgB }} role='img' aria-label={`Portrait illustration of ${name}`}>
      <svg viewBox='0 0 360 420' aria-hidden='true'>
        <circle cx='310' cy='66' r='93' fill='rgba(255,255,255,.45)' />
        <circle cx='42' cy='330' r='102' fill='rgba(255,255,255,.3)' />
        <path d='M-15 383c78-47 172-57 263-28 50 16 92 14 127-2v67H-15v-37Z' fill='rgba(255,255,255,.35)' />
        <path d='M42 420v-46c0-59 62-94 138-94s138 35 138 94v46H42Z' fill={jacket} />
        <path d='m139 286 41 48 41-48 22 134H116l23-134Z' fill='#FFFFFF' opacity='.96' />
        <path d='m180 334-14 14 14 62 14-62-14-14Z' fill='#E8B632' />
        <rect x='153' y='242' width='54' height='64' rx='25' fill={skin} />
        <ellipse cx='180' cy='190' rx='61' ry='75' fill={skin} />
        <circle cx='120' cy='198' r='10' fill={skin} /><circle cx='240' cy='198' r='10' fill={skin} />
        {style === 'short' && <path d='M120 181c0-56 26-89 63-89 39 0 64 34 61 91-15-20-35-33-61-37-24 4-45 16-63 35Z' fill={hair} />}
        {style === 'long' && <><path d='M111 214c-16-78 11-122 69-122 58 0 85 44 69 122l-25-22c12-38 2-65-8-73-28 8-68 3-91-19-10 26-8 59 7 92l-21 22Z' fill={hair} /><path d='M120 202c-10 51 3 86 22 102l-8-97Z' fill={hair} /><path d='M240 202c10 51-3 86-22 102l8-97Z' fill={hair} /></>}
        {style === 'bun' && <><circle cx='180' cy='105' r='37' fill={hair} /><path d='M120 184c0-59 25-91 62-91 38 0 63 33 60 92-18-24-38-36-61-38-24 3-44 15-61 37Z' fill={hair} /></>}
        <path d='M149 181c9-6 19-6 28-1m6 0c9-5 19-5 28 1' fill='none' stroke={hair} strokeWidth='4.5' strokeLinecap='round' />
        <circle cx='162' cy='194' r='4' fill='#1C2430' /><circle cx='199' cy='194' r='4' fill='#1C2430' />
        <path d='M180 198c-2 13-6 21-4 25 5 4 11 4 16 0' fill='none' stroke='rgba(45,28,20,.4)' strokeWidth='3.2' strokeLinecap='round' />
        <path d='M160 239c13 10 28 10 41 0' fill='none' stroke='#6E2F35' strokeWidth='5' strokeLinecap='round' />
        <circle cx='116' cy='223' r='5.5' fill='#E8B632' /><circle cx='244' cy='223' r='5.5' fill='#E8B632' />
        <path d='M111 326c-21 4-37 21-42 47M249 326c21 4 37 21 42 47' fill='none' stroke='rgba(255,255,255,.28)' strokeWidth='4' strokeLinecap='round' />
      </svg>
    </div>
  )
}

export function HomeHeroScene() {
  return (
    <div className='home-ref-hero-art' aria-hidden='true'>
      <svg viewBox='0 0 1000 690' preserveAspectRatio='xMidYMid meet' role='presentation'>
        <defs>
          <linearGradient id='homeRing' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor='#6aa8f5' />
            <stop offset='0.36' stopColor='#2d72cb' />
            <stop offset='0.73' stopColor='#1557a6' />
            <stop offset='1' stopColor='#4b8ee8' />
          </linearGradient>
          <linearGradient id='homeRingInner' x1='0' y1='1' x2='1' y2='0'>
            <stop offset='0' stopColor='#0e3d7b' />
            <stop offset='0.52' stopColor='#2d72cb' />
            <stop offset='1' stopColor='#73b1fa' />
          </linearGradient>
          <linearGradient id='homeJacket' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor='#efc651' />
            <stop offset='0.48' stopColor='#d9a51d' />
            <stop offset='1' stopColor='#a96f08' />
          </linearGradient>
          <linearGradient id='homeJacketShade' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#f1ca59' stopOpacity='0.55' />
            <stop offset='1' stopColor='#7b4c05' stopOpacity='0.45' />
          </linearGradient>
          <linearGradient id='homeShirt' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#ffffff' />
            <stop offset='1' stopColor='#cad7e8' />
          </linearGradient>
          <linearGradient id='homeSkin' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor='#9a6848' />
            <stop offset='0.55' stopColor='#7a4d35' />
            <stop offset='1' stopColor='#4d2c22' />
          </linearGradient>
          <linearGradient id='homeVisor' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='#64748b' />
            <stop offset='0.15' stopColor='#243247' />
            <stop offset='0.62' stopColor='#0d1625' />
            <stop offset='1' stopColor='#040914' />
          </linearGradient>
          <linearGradient id='homeVisorRim' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor='#eef4ff' />
            <stop offset='0.5' stopColor='#a8b9cf' />
            <stop offset='1' stopColor='#4a5d77' />
          </linearGradient>
          <radialGradient id='homeRingGlow' cx='50%' cy='50%' r='50%'>
            <stop offset='0.55' stopColor='#2d72cb' stopOpacity='0' />
            <stop offset='0.82' stopColor='#2d72cb' stopOpacity='0.3' />
            <stop offset='1' stopColor='#2d72cb' stopOpacity='0' />
          </radialGradient>
        </defs>

        <circle cx='608' cy='300' r='354' fill='url(#homeRingGlow)' opacity='0.8' />
        <circle cx='608' cy='292' r='288' fill='url(#homeRing)' />
        <circle cx='608' cy='292' r='254' fill='none' stroke='#8dc0ff' strokeWidth='3' opacity='0.24' />
        <circle cx='608' cy='300' r='184' fill='#081426' />
        <circle cx='608' cy='300' r='204' fill='none' stroke='url(#homeRingInner)' strokeWidth='28' opacity='0.92' />
        <path d='M352 329c33-130 146-226 282-239' fill='none' stroke='#a8d0ff' strokeWidth='5' strokeLinecap='round' opacity='0.28' />

        <g>
          <path d='M338 690c12-126 72-218 192-249l48 248H338Z' fill='url(#homeJacket)' />
          <path d='M684 443c121 33 181 127 194 247H703l-19-247Z' fill='url(#homeJacket)' />
          <path d='M344 690c10-114 60-196 156-235l36 42c-75 48-115 117-123 193H344Z' fill='url(#homeJacketShade)' />
          <path d='M703 451c99 34 151 114 166 239H756c-15-102-42-168-91-205l38-34Z' fill='url(#homeJacketShade)' opacity='0.58' />

          <path d='M531 427c22 35 50 53 85 53 35 0 64-18 87-53l45 263H492l39-263Z' fill='url(#homeShirt)' />
          <path d='M556 421c17 25 37 39 60 39 24 0 45-14 62-39l-29-20h-64l-29 20Z' fill='#71849c' opacity='0.55' />
          <path d='M532 429 493 690h38l38-229-37-32Zm171 0 41 261h-39l-41-228 39-33Z' fill='#bb830f' opacity='0.72' />
          <path d='M598 478v212' stroke='#93a7bf' strokeWidth='7' opacity='0.32' />
          <path d='M618 468c-3 9-7 17-7 23 5 5 11 5 16 0-1-8-4-15-9-23Z' fill='#0f2d59' />

          <path d='M587 370c4 33 0 63-9 91l62 32c27-30 46-63 55-101l-108-22Z' fill='url(#homeSkin)' />
          <path d='M563 327c-2-74 28-124 86-126 59-2 91 48 91 123 0 80-35 132-88 135-55 3-88-54-89-132Z' fill='url(#homeSkin)' />
          <path d='M555 293c-11-3-17 6-17 20s6 27 17 28v-48Zm181 2c12-2 17 7 17 21 0 13-6 24-17 25V295Z' fill='#704630' />
          <path d='M562 263c5-67 36-102 93-102 57 0 86 33 95 96-23-29-60-47-103-49-32 2-60 20-85 55Z' fill='#100f14' />
          <path d='M560 246c19-49 54-75 105-75 48 0 80 22 100 65-31-24-76-34-126-23-28 8-54 19-79 33Z' fill='#17161d' />
          <path d='M636 354c6 11 17 17 30 18-10 12-23 17-37 14' fill='none' stroke='#47281f' strokeWidth='6' strokeLinecap='round' />
          <path d='M645 433c26 14 53 13 78-2' fill='none' stroke='#3d1f22' strokeWidth='8' strokeLinecap='round' />

          <path d='M512 251c13-22 39-35 70-35h139c26 0 47 11 57 35l-9 67c-5 31-30 54-62 54H585c-33 0-59-23-66-55l-7-66Z' fill='url(#homeVisor)' />
          <path d='M511 256c15-24 40-36 72-36h136c26 0 46 9 57 29l-13 34c-10 19-28 29-49 29H581c-28 0-51-18-58-45l-12-11Z' fill='url(#homeVisorRim)' />
          <path d='M524 269c18-20 39-29 63-29h124c20 0 36 5 47 17l-12 32c-10 16-25 24-43 24H582c-25 0-44-14-51-36l-7-8Z' fill='url(#homeVisor)' />
          <path d='M626 252c10-8 18-11 29-11 11 0 20 3 28 11' fill='none' stroke='#667991' strokeWidth='9' strokeLinecap='round' />
          <path d='M757 272c33-4 56 5 69 27l-11 43c-18-16-37-22-58-18v-52Z' fill='#111a28' />
          <path d='M780 277c20 0 37 9 49 28' fill='none' stroke='#43536b' strokeWidth='8' strokeLinecap='round' />
          <path d='M542 251c26-12 69-16 123-12' fill='none' stroke='#ffffff' strokeWidth='7' strokeLinecap='round' opacity='0.2' />

          <path d='M401 690c-24-94-17-181 29-258 18-30 45-48 75-47 29 2 45 24 36 53-19 59-51 101-67 155-10 34-15 66-15 97h-58Z' fill='url(#homeJacket)' />
          <path d='M448 472c17-24 37-35 59-32-7 23-19 42-36 58l-39 25-15 90-42-13c8-49 31-92 73-128Z' fill='#f1ca59' opacity='0.28' />
          <path d='M506 426c11-22 28-35 48-35 14 0 22 10 20 25-3 22-20 39-45 50l-34 15c7-20 10-38 11-55Z' fill='url(#homeSkin)' />
          <path d='M531 394c9-19 19-27 32-24 10 2 14 10 11 21l-7 22 17-13c9-7 17-4 17 6 0 9-8 18-20 27l-37 24-24-18 11-45Z' fill='url(#homeSkin)' />
          <path d='M527 428c23-14 42-25 59-43' fill='none' stroke='#4f2e22' strokeWidth='5' strokeLinecap='round' opacity='0.66' />
          <path d='M488 455c25-12 48-27 68-46' fill='none' stroke='#935f3d' strokeWidth='8' strokeLinecap='round' />
          <path d='M457 484c19-8 37-17 53-29' fill='none' stroke='#f3cf66' strokeWidth='8' strokeLinecap='round' opacity='0.8' />

          <path d='M559 386c8 11 19 16 32 16' fill='none' stroke='#9d6a48' strokeWidth='5' strokeLinecap='round' opacity='0.55' />
          <path d='M648 348c13 4 24 10 34 20-16-2-29-6-40-13' fill='none' stroke='#8c5b3f' strokeWidth='6' strokeLinecap='round' />
        </g>

        <circle cx='884' cy='124' r='12' fill='#d9a51d' opacity='0.92' />
        <circle cx='907' cy='160' r='5' fill='#7fb8ff' opacity='0.82' />
        <circle cx='326' cy='164' r='8' fill='#2d72cb' opacity='0.9' />
        <path d='m884 162 6 17 17 6-17 6-6 17-6-17-17-6 17-6 6-17Z' fill='#ffffff' opacity='0.5' />
      </svg>
    </div>
  )
}
