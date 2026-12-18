import { Link } from 'react-router-dom'
import { CONTINENTS } from '../data/languages'

const LANDMASSES = {
  'north-america': {
    label: [185, 178],
    path: 'M68 98 L91 81 111 78 123 65 145 69 157 58 183 66 196 78 218 75 236 86 254 88 272 104 299 111 311 129 304 143 286 147 275 165 257 170 247 186 233 194 227 216 210 227 204 247 188 255 181 278 169 293 158 286 155 267 143 253 137 233 126 222 120 201 107 190 103 174 89 164 88 148 74 137 78 122 64 111 Z M272 282 L292 276 308 282 316 296 304 307 288 305 278 297 Z',
  },
  'south-america': {
    label: [340, 364],
    path: 'M286 304 L304 301 319 307 329 319 344 326 352 343 366 353 367 371 380 386 377 404 368 418 369 435 357 453 353 472 340 489 329 482 325 461 314 446 312 426 302 410 302 391 292 375 293 357 284 341 279 325 Z',
  },
  europe: {
    label: [500, 130],
    path: 'M449 104 L462 96 475 100 483 91 497 95 505 89 517 96 526 91 539 99 552 97 559 107 571 111 567 122 578 129 573 140 558 139 549 147 535 143 526 152 512 148 504 159 491 153 481 159 469 150 456 153 450 141 438 137 443 125 434 117 Z M540 162 L550 157 560 162 557 174 547 179 538 172 Z',
  },
  africa: {
    label: [504, 290],
    path: 'M468 173 L484 165 501 169 514 163 529 169 539 181 553 184 559 199 572 207 570 223 579 235 572 251 577 264 565 279 562 299 549 313 544 335 529 354 522 376 509 390 498 378 494 358 480 341 474 320 461 305 456 286 443 270 445 250 435 236 441 219 438 203 449 190 451 179 Z',
  },
  asia: {
    label: [716, 159],
    path: 'M579 100 L599 91 618 94 635 84 656 91 675 82 697 88 714 78 735 86 754 81 774 91 796 85 816 95 836 93 851 104 872 102 889 114 908 112 927 128 944 134 950 149 936 160 921 157 909 169 892 166 878 177 862 172 847 183 829 178 815 187 800 179 785 185 773 174 758 179 748 165 731 167 720 153 705 159 695 145 680 150 670 136 653 141 641 127 625 134 615 120 597 124 590 111 Z M605 143 L622 137 636 143 644 154 632 163 616 159 Z M840 191 L859 185 874 191 885 205 878 219 861 222 846 213 Z',
  },
  'australia-oceania': {
    label: [834, 365],
    path: 'M785 301 L804 289 825 291 843 285 864 292 879 305 889 322 884 337 872 348 859 366 842 372 824 366 807 371 791 360 779 346 781 328 773 316 Z M916 358 L927 354 933 363 929 373 919 371 Z M948 379 L957 376 960 384 953 389 Z M767 266 L774 263 779 269 774 276 Z',
  },
}

export default function ContinentMap({ languages }) {
  const count = (slug) => languages.filter((language) => language.continent === slug).length

  return (
    <div className="map-wrap">
      <svg
        className="world-map"
        viewBox="0 0 1000 510"
        role="group"
        aria-labelledby="world-map-title world-map-description"
      >
        <title id="world-map-title">Explore endangered languages by continent</title>
        <desc id="world-map-description">An illustrated world map. Choose a continent to browse its languages.</desc>
        <defs>
          <pattern id="map-grain" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".7" fill="#a78e61" opacity=".22" />
          </pattern>
        </defs>
        {CONTINENTS.map((continent) => {
          const landmass = LANDMASSES[continent.slug]
          const total = count(continent.slug)
          return (
            <Link
              key={continent.slug}
              to={`/explore/${continent.slug}`}
              className={`map-continent map-${continent.slug}`}
              aria-label={`${continent.name}, ${total} languages`}
            >
              <path className="map-land" d={landmass.path} />
              <path className="map-texture" d={landmass.path} />
              <text className="map-name" x={landmass.label[0]} y={landmass.label[1]}>{continent.short}</text>
              <text className="map-total" x={landmass.label[0]} y={landmass.label[1] + 21}>{total} languages</text>
            </Link>
          )
        })}
      </svg>
      <p className="hint">Hover a continent, click to explore its languages</p>
    </div>
  )
}
