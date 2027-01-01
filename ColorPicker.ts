import styles from "./ColorPicker.css?raw" with { type: 'text' }
import html from "./ColorPicker.html?raw" with { type: 'text' }

type hsvObj = { h: number, s: number, v: number, a: number }
type hsvArr = readonly [ h: number, s: number, v: number, a: number ]
type hslObj = { h: number, s: number, l: number, a: number }
type hslArr = readonly [ h: number, s: number, l: number, a: number ]
type rgbObj = { r: number, g: number, b: number, a: number }
type rgbArr = readonly [ r: number, g: number, b: number, a: number ]

interface ColorObjs {
  [AllColorFormats.HSLA]: ColorRes<hslArr, hslObj>,
  [AllColorFormats.HSVA]: ColorRes<hsvArr, hsvObj>,
  [AllColorFormats.RGBA]: ColorRes<rgbArr, rgbObj>,
  [AllColorFormats.HEX]: ColorRes<string, string>
}

interface ColorRes <colorArr, colorObj> {
  array: colorArr
  object: colorObj 
}

export type AllColorFormats = typeof AllColorFormats[keyof typeof AllColorFormats]
export type ColorFormats = typeof ColorFormats[keyof typeof ColorFormats]
type PickerTypes = typeof PickerTypes[keyof typeof PickerTypes]
type ColorTypes = typeof ColorTypes[keyof typeof ColorTypes] 
type ColorStr = typeof ColorTypes.string
type ColorArr = typeof ColorTypes.array
type ColorObj = typeof ColorTypes.object

const $ = <T extends HTMLElement> (sel: string, ctx: Document | Element | DocumentFragment = document) => ctx.querySelector<T>(sel) as T
const to360 = "[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-5][0-9]|360"
const to255 = "[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]"
const to100 = "[0-9]|[1-9][0-9]|100"
const to1 = "0.([1-9]|[0-9][1-9]|[1-9][0-9])|1"
const matchDef = [ "0", "0", "0", "0" ]

export const AllColorFormats = {
  HSLA: 'HSLA',
  HSVA: 'HSVA',
  RGBA: 'RGBA',
  HEX: 'HEX'
} as const

const PickerTypes = {
  [AllColorFormats.HSLA]: AllColorFormats.HSLA,
  [AllColorFormats.HSVA]: AllColorFormats.HSVA,
} as const

export const ColorFormats = {
  [AllColorFormats.RGBA]: AllColorFormats.RGBA,
  [AllColorFormats.HEX]: AllColorFormats.HEX,
  [AllColorFormats.HSLA]: AllColorFormats.HSLA
} as const

export const ColorTypes = {
  string: 'string',
  array: 'array',
  object: 'object'
} as const

export class ColorPicker extends HTMLElement {
  static readonly tagName = "color-picker"
  static readonly globalStyleSheet = new CSSStyleSheet()
  static readonly styleSheet = new CSSStyleSheet()

  static readonly colorCheckers: Record<ColorFormats, RegExp> = {
    HSLA: new RegExp(`^(${to360})(,(\\s+)?|\\s+)(${to100})(%)?(,(\\s+)?|\\s+)(${to100})(%)?((,(\\s+)?|\\s+)(${to1}))?$`),
    RGBA: new RegExp(`^(${to255})(,(\\s+)?|\\s+)(${to255})(,(\\s+)?|\\s+)(${to255})((,(\\s+)?|\\s+)(${to1}))?$`),
    HEX: /^#?([a-f0-9]{8}|[a-f0-9]{6}|[a-f0-9]{4}|[a-f0-9]{3})$/i
  } as const

  static readonly convertions = {
    HSVA2RGBA: ((h, s, v, a): rgbArr => {
      s /= 100
      v /= 100
    
      const c = v * s
      const x = c * (1 - Math.abs((h / 60) % 2 - 1))
      const m = v - c
    
      let r = 0, g = 0, b = 0
    
      if (h < 60) r = c, g = x
      else if (h < 120) r = x, g = c
      else if (h < 180) g = c, b = x
      else if (h < 240) g = x, b = c
      else if (h < 300) r = x, b = c
      else              r = c, b = x
    
      return [
        Math.round((r + m) * 255),
        Math.round((g + m) * 255),
        Math.round((b + m) * 255),
        a
      ]
    }) as (...args: hsvArr) => rgbArr,
    HSVA2HSLA: ((h, s, v, a): hslArr => {
      const x = (200 - s) * v / 100;
      return [
        h,
        x === 0 || x === 200 ? 0 : Math.round(s * v / (x <= 100 ? x : 200 - x)),
        Math.round(x / 2),
        a
      ];
    }) as (...args: hsvArr) => hslArr,
    HSLA2HSVA: ((h, s, l, a): hsvArr => {
      const x = s * (l < 50 ? l : 100 - l);
      const v = l + (x / 100);
      return [
        h,
        Math.round(l === 0 ? s : 2 * x / v),
        Math.round(v),
        a
      ]
    }) as (...args: hslArr) => hsvArr,
    
    HSLA2RGBA: ((h, s, l, a): rgbArr => {
      h /= 360;
      s /= 100;
      l /= 100;
    
      if (s === 0) {
        const val = Math.round(l * 255);
        return [ val, val, val, a ]
      }
    
      const rgb = [ 0, 0, 0 ];
      const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const t1 = 2 * l - t2;    
      
      for (let i = 0; i < 3; i++) {
        let val = 0
        let t3 = h + 1 / 3 * (i + 1);
        
        if (t3 < 0) {
          t3++;
        }
        
        if (t3 > 1) {
          t3--;
        }
    
        if (6 * t3 < 1) {
          val = t1 + (t2 - t1) * 6 * t3;
        } else if (2 * t3 < 1) {
          val = t2;
        } else if (3 * t3 < 2) {
          val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
        } else {
          val = t1;
        }
    
        rgb[i] = Math.round(val * 255);
      }

      return [ rgb[0], rgb[2], rgb[1], a ]
    }) as (...args: hslArr) => rgbArr,
    RGBA2HSLA: ((r, g, b, a): hslArr => {
      r /= 255;
    	g /= 255;
    	b /= 255;
      
    	const min = Math.min(r, g, b);
    	const max = Math.max(r, g, b);
    	const delta = max - min;
    	let h = 0;
    	let s = 0;
    
    	switch (max) {
    		case min: {
    			h = 0;
    			break;
    		}
    
    		case r: {
    			h = (g - b) / delta;
    			break;
    		}
          
    		case g: {
    			h = 2 + (b - r) / delta;
    			break;
    		}
    
    		case b: {
    			h = 4 + (r - g) / delta;
    			break;
    		}
    	// No default
    	}
    
    	let nh = Math.min(h * 60, 360);
    
    	if (nh < 0) {
    		nh += 360;
    	}
    
    	const l = (min + max) / 2;
    
    	if (max === min) {
    		s = 0;
    	} else if (l <= 0.5) {
    		s = delta / (max + min);
    	} else {
    		s = delta / (2 - max - min);
    	}
    
    	return [
        Math.round(nh),
        Math.round(s * 100),
        Math.round(l * 100),
        a 
      ]
    }) as (...args: rgbArr) => hslArr,

    RGBA2HSVA: ((r, g, b, a): hsvArr => {
      let h = 0
      let s = 0
      const rabs = r / 255;
      const gabs = g / 255;
      const babs = b / 255;
      const v = Math.max(rabs, gabs, babs)
      const diff = v - Math.min(rabs, gabs, babs);
      const diffc = (c: number) => (v - c) / 6 / diff + 1 / 2;
      const percentRoundFn = (num: number) => Math.round(Math.round(num * 100) / 100);
      
      if (diff == 0) {
        h = s = 0;
      } else {
        s = diff / v;
        const rr = diffc(rabs);
        const gg = diffc(gabs);
        const bb = diffc(babs);

        if (rabs === v) {
          h = bb - gg;
        } else if (gabs === v) {
          h = (1 / 3) + rr - bb;
        } else if (babs === v) {
          h = (2 / 3) + gg - rr;
        }
        
        if (h < 0) {
          h += 1;
        } else if (h > 1) {
          h -= 1;
        }
      }
      
      return [
        Math.round(h * 360),
        percentRoundFn(s * 100),
        percentRoundFn(v * 100),
        a
      ]
    }) as (...args: rgbArr) => hsvArr,
    
    HEX2RGBA: (hex: string): [ ...rgbArr, hex: string ] => {
      const startNum = hex.startsWith('#') ? 0 : 1
      const minNoAlpha = hex.length === 4 - startNum
      
      if (minNoAlpha || hex.length === 7 - startNum) {
        const rgb = (hex.match(
          minNoAlpha ? /[0-9a-f]/gi : /[0-9a-f]{2}/gi
        ) ?? matchDef).map(hex => hex.padEnd(2, hex))
        
        return [ 
          ...rgb.map(hex => Number.parseInt(hex, 16)) as [number, number, number],
          1,
          `#${rgb.join('')}ff`.toLowerCase()
        ]
      }

      const [ r, g, b, a ] = (hex.match(
        hex.length === 5 - startNum ? /[0-9a-f]/gi : /[0-9a-f]{2}/gi
      ) ?? matchDef).map(hex => hex.padEnd(2, hex))
      
      return [ 
        Number.parseInt(r, 16),
        Number.parseInt(g, 16),
        Number.parseInt(b, 16),
        +(1 / 255 * Number.parseInt(a, 16)).toFixed(2),
        `#${r}${g}${b}${a}`.toLowerCase()
      ]
    }
  } as const

  static readonly strToRound = (str: string) => Math.round(+str)
  static readonly numToHex = (num: number) => num.toString(16).padStart(2, '0')

  readonly #HSLVA = {
    h: 0,
    s: 0,
    v: 0,
    l: 0,
    a: 0
  }

  #colorInp = null as unknown as HTMLInputElement
  #currColorFormat: ColorFormats = ColorFormats.HSLA
  #type: PickerTypes = PickerTypes.HSLA
  #currText = ""
  #loadPromise = Promise.withResolvers<void>()
  
  constructor () {
    super()

    const { styleSheet, globalStyleSheet, tagName } = ColorPicker
    const shadowRoot = this.attachShadow({ mode: 'open' }) as ShadowRoot
    const typeAttr = this.getAttribute('type')?.toUpperCase() ?? PickerTypes.HSLA
    const type = typeAttr === PickerTypes.HSLA || typeAttr === PickerTypes.HSVA ? typeAttr : PickerTypes.HSLA

    this.#type = type
    shadowRoot.innerHTML = html
    shadowRoot.lastElementChild?.setAttribute('type', type)

    if (!document.adoptedStyleSheets.includes(globalStyleSheet)) {
      document.adoptedStyleSheets.push(globalStyleSheet)
      globalStyleSheet.replaceSync(`${tagName} {
        --picker-width: 280px; 
        width: var(--picker-width);
        display: inline-block;
      }`)
    }

    styleSheet.replaceSync(styles)
    shadowRoot.adoptedStyleSheets.push(styleSheet)
    shadowRoot.lastElementChild?.clientHeight

    this.#script()
  }

  getColor <format extends AllColorFormats> (format: format, type: ColorStr): string
  getColor <format extends AllColorFormats> (format: format, type: ColorArr): ColorObjs[format][ColorArr]
  getColor <format extends AllColorFormats> (format: format, type: ColorObj): ColorObjs[format][ColorObj]
  getColor <format extends AllColorFormats> (format: format, type: ColorTypes = ColorTypes.string): ColorObjs[format][ColorArr] | ColorObjs[format][ColorObj] | string {
    const elementType = this.#type
    const { h, s, l, v, a } = this.#HSLVA
    const { convertions, numToHex } = ColorPicker

    if (format === AllColorFormats.HSVA) {
      const [ , sat, val ] = elementType === PickerTypes.HSVA
        ? [ 0, s, v ]
        : convertions.HSLA2HSVA(h, s, l, a)
      
      if (type === ColorTypes.object) return { h, s: sat, v: val, a } 
      if (type === ColorTypes.array) return [ h, sat, val, a ]
      return `hsva(${h}, ${sat}%, ${val}%, ${a})`
    }

    if (format === AllColorFormats.HSLA) {
      const [ , sat, lum ] = elementType === PickerTypes.HSLA
        ? [ 0, s, l ]
        : convertions.HSVA2HSLA(h, s, v, a)
      
      if (type === ColorTypes.object) return { h, s: sat, l: lum, a }
      if (type === ColorTypes.array) return [ h, sat, lum, a ]
      return `hsla(${h}, ${sat}%, ${lum}%, ${a})`
    }

    const [ r, g, b ] = elementType === PickerTypes.HSLA
      ? convertions.HSLA2RGBA(h, s, l, a)
      : convertions.HSVA2RGBA(h, s, v, a)

    if (format === AllColorFormats.RGBA) {      
      if (type === ColorTypes.object) return { r, g, b, a }
      if (type === ColorTypes.array) return [ r, g, b, a ]
      return `rgba(${r}, ${g}, ${b}, ${a})`
    }
    
    if (format === AllColorFormats.HEX) {
      return "#" + [ r, g, b, Math.round(a * 255) ].map(numToHex).join('')
    }

    throw new Error('Invalid color format. Input: ' + format)
  }

  setColor <format extends AllColorFormats> (colorFormat: format, color: ColorObjs[format][ColorArr] | ColorObjs[format][ColorObj] | string) {
    const { convertions } = ColorPicker
    const colorInp = this.#colorInp

    if (colorFormat === AllColorFormats.HEX) {
      const event = new CustomEvent('set-change', { detail: colorFormat })
      colorInp.value = String(color)
      colorInp.dispatchEvent(event)
      return
    }
    
    if (typeof color === 'string') {
      color = (color.match(/(0\.\d+|\d+)/g) ?? matchDef).map(Number) as unknown as ColorObjs[typeof colorFormat][ColorArr]
    }

    if (colorFormat === AllColorFormats.RGBA) {
      color = color as rgbArr | rgbObj

      const [ r, g, b, a ] = color instanceof Array
        ? color.map(Number) as unknown as rgbArr
        : [ color.r, color.g, color.b, color.a ]

      const event = new CustomEvent('set-change', { detail: colorFormat })
      colorInp.value = `${r}, ${g}, ${b}, ${a}`
      colorInp.dispatchEvent(event)
      return
    }
    
    if (colorFormat !== AllColorFormats.HSLA && colorFormat !== AllColorFormats.HSVA) {
      throw new Error('Invalid color format. Input: ' + colorFormat)
    }
    
    if (colorFormat === AllColorFormats.HSVA) {
      color = color as hsvArr | hsvObj
      
      const [ h, sat, v, a ] = color instanceof Array
        ? color.map(Number) as unknown as hsvArr
        : [ color.h, color.s, color.v, color.a ]
      
      const [ , s, l ] = convertions.HSVA2HSLA(h, sat, v, a)
      color = [ h, s, l, a ] as hslArr
    }

    color = color as hslArr | hslObj

    const [ h, s, l, a ] = color instanceof Array
      ? color.map(Number) as unknown as hslArr
      : [ color.h, color.s, color.l, color.a ]
    
    const event = new CustomEvent('set-change', { detail: ColorFormats.HSLA })
    colorInp.value = `${h}, ${s}%, ${l}%, ${a}`
    colorInp.dispatchEvent(event)
  }

  #updateColorText (h: number, s: number, l: number, a: number) {
    const { convertions, numToHex } = ColorPicker
    const colorInp = this.#colorInp
    const colorFormat = this.#currColorFormat

    if (colorFormat === ColorFormats.HSLA) {
      const [ hue, sat, lum ] = [ h, s, l ].map(Math.round)
      colorInp.value = this.#currText = `${hue}, ${sat}%, ${lum}%, ${a}`
      return
    }

    const [ r, g, b ] = convertions.HSLA2RGBA(h, s, l, a)

    if (colorFormat === ColorFormats.RGBA) {
      colorInp.value = this.#currText = `${r}, ${g}, ${b}, ${a}`
      return
    }

    colorInp.value = this.#currText = '#' + [ r, g, b, Math.round(255 * a) ].map(numToHex).join('')
  }

  #script () {
    const { colorCheckers, convertions, strToRound } = ColorPicker

    const currentElement = this
    const shadowRoot = this.shadowRoot as ShadowRoot
    const elementType = this.#type
    const HSLVA = this.#HSLVA
    const bigSliderType = elementType === PickerTypes.HSVA ? "sat-val" : "hue-sat"
    const smallSliderType = elementType === PickerTypes.HSVA ? "hue" : "lum"
    const smallSliderTypeInitial = smallSliderType[0] as 'h' | 'l'
    const colorInp = currentElement.#colorInp = $<HTMLInputElement>('#color-input', shadowRoot)
    const cont = $<HTMLDivElement>('#cont', shadowRoot)
    const formatsCont = $<HTMLDivElement>('#formats', shadowRoot)
    const bigSlider = $<HTMLDivElement>(`#${bigSliderType}-slider`, shadowRoot)
    const smallSlider = $<HTMLDivElement & { id: 'smallSlider' }>(`#${smallSliderType}-slider`, shadowRoot)
    const alphaSlider = $<HTMLDivElement & { id: 'alphaSlider' }>('#alpha-slider', shadowRoot)
    
    type planeSlider = typeof smallSlider | typeof alphaSlider
    
    const SlidersRect = {
      bigSliderRect: (() => {
        const { width, height, x, y } = bigSlider.getBoundingClientRect()
        const { ariaValueMin: min, ariaValueMax: max, ariaValueNow: now } = bigSlider
        const bigSliderValues = (now ?? '0,0').split(',')

        const rect = { 
          width, height,
          x, y,
          min: (min ?? '0,0').split(',').map(strToRound), 
          max: (max ?? '0,0').split(',').map(strToRound)
        }
        
        if (elementType === PickerTypes.HSLA) {
          const [ hue, sat ] = bigSliderValues
          
          HSLVA.h = +hue
          HSLVA.s = +sat
          
          cont.style.setProperty('--hue-num', hue)
          cont.style.setProperty('--hsl-sat-num', sat)
          return rect
        }

        const [ sat, val ] = bigSliderValues.map(strToRound)
        const [ , s, l ] = convertions.HSVA2HSLA(360, sat, val, 1)
        HSLVA.s = sat
        HSLVA.v = val
        
        cont.style.setProperty('--hsl-sat-num', String(s))
        cont.style.setProperty('--lum-num', String(l))
        cont.style.setProperty('--hsv-sat', String(sat))
        cont.style.setProperty('--val', String(val))
        return rect
      })(),
      [smallSlider.id]: (() => {
        const { width, x } = smallSlider.getBoundingClientRect()
        const { ariaValueMin: min, ariaValueMax: max, ariaValueNow: now } = smallSlider

        cont.style.setProperty(
          `--${smallSliderType}-num`,
          String(HSLVA[smallSliderTypeInitial] = +(now ?? '0'))
        )
        
        return { width, x, min: +(min ?? '0'), max: +(max ?? '0') }
      })(),
      [alphaSlider.id]: (() => {
        const { width, x } = alphaSlider.getBoundingClientRect()
        const { ariaValueMin: min, ariaValueMax: max, ariaValueNow: now } = alphaSlider

        cont.style.setProperty(
          '--alpha',
          String(HSLVA.a = +(now ?? '0'))
        )
        
        return { width, x, min: +(min ?? '0'), max: +(max ?? '0') }
      })(),
    }

    const updateColorAssigned = () => {
      const { h: hue, s: sat, v: val, l: lum, a: alpha } = HSLVA
      
      if (elementType === PickerTypes.HSLA) {        
        currentElement.#updateColorText(hue, sat, lum, alpha)
        return
      }
      
      const [ , s, l ] = convertions.HSVA2HSLA(hue, sat, val, alpha)
      currentElement.#updateColorText(hue, s, l, alpha)
    }

    const onColorTextChange = (event: Event | CustomEvent) => {
      const { value } = colorInp
      const colorFormat = event instanceof CustomEvent ? (event.detail as ColorFormats) : currentElement.#currColorFormat
      const checker = colorCheckers[colorFormat]
      const currText = currentElement.#currText

      if (!checker.test(value)) {
        colorInp.value = currText
        throw new Error('Invalid color format. Input: ' + value)
      }
      
      if (colorFormat === ColorFormats.HSLA) {
        const [ h, s, l, alpha = "1" ] = value.match(/(0.\d+|\d+)/g) ?? matchDef
        const a = String(+(+alpha).toFixed(2))
        colorInp.value = currentElement.#currText = `${h}, ${s}%, ${l}%, ${a}`
        alphaSlider.ariaValueNow = a

        cont.style.setProperty('--hue-num', h)
        cont.style.setProperty('--hsl-sat-num', s)
        cont.style.setProperty('--lum-num', l)
        cont.style.setProperty('--alpha', a)

        HSLVA.h = +h
        HSLVA.s = +s
        HSLVA.l = +l
        HSLVA.a = +a
        
        if (elementType === PickerTypes.HSVA) {
          const [ , sat, v ] = convertions.HSLA2HSVA(+h, +s, +l, +a)
          
          cont.style.setProperty('--hsv-sat', String(sat))
          cont.style.setProperty('--val', String(v))

          bigSlider.ariaValueNow = `${sat},${v}`
          smallSlider.ariaValueNow = h
          HSLVA.s = sat
          HSLVA.v = v
          return
        }
        
        bigSlider.ariaValueNow = `${h},${s}`
        smallSlider.ariaValueNow = l
        return
      }

      const isHex = colorFormat === ColorFormats.HEX
      
      const [ r, g, b, alpha = 1, hex ] = isHex
        ? convertions.HEX2RGBA(value)
        : (value.match(/(0\.\d+|\d+)/g) ?? matchDef).map(Number) as unknown as rgbArr

      const a = +alpha.toFixed(2)
      const [ h, s, l ] = convertions.RGBA2HSLA(r, g, b, a)
      alphaSlider.ariaValueNow = String(a)
      colorInp.value = currentElement.#currText = isHex ? hex as string : `${r}, ${g}, ${b}, ${a}`

      HSLVA.h = h
      HSLVA.s = s
      HSLVA.l = l
      HSLVA.a = a
      
      cont.style.setProperty('--hue-num', String(h))
      cont.style.setProperty('--hsl-sat-num', String(s))
      cont.style.setProperty('--lum-num', String(l))
      cont.style.setProperty('--alpha', String(a))
      
      if (elementType === PickerTypes.HSVA) {
        const [ , sat, v ] = convertions.RGBA2HSVA(r, g, b, a)
        bigSlider.ariaValueNow = `${sat},${v}`
        smallSlider.ariaValueNow = String(h)
        HSLVA.s = sat
        HSLVA.v = v
        
        cont.style.setProperty('--hsv-sat', String(sat))
        cont.style.setProperty('--val', String(v))
        return
      }

      bigSlider.ariaValueNow = `${h},${s}`
      smallSlider.ariaValueNow = String(l)
    }

    const onPressSmallSlider = ({ target }: PointerEvent) => {
      const slider = (target as HTMLElement).closest('[role=slider]') as planeSlider
      const { width, x } = slider.getBoundingClientRect()
      SlidersRect[slider.id].width = width
      SlidersRect[slider.id].x = x
    }

    const onMoveSmallSlider = (event: PointerEvent) => {      
      const { clientX, currentTarget: slider } = event as PointerEvent & { currentTarget: planeSlider }
      const { [slider.id]: sliderRect } = SlidersRect
      const { width, x, max, min } = sliderRect
      const sliderValueNum = Math.max(Math.min(max / width * (clientX - x), max), min)

      if (slider === smallSlider) {
        const sliderValue = String(HSLVA[smallSliderTypeInitial] = Math.round(sliderValueNum))
        slider.ariaValueNow = sliderValue
        cont.style.setProperty(`--${smallSliderType}-num`, sliderValue)
      } else {
        const sliderValue = String(HSLVA.a = +sliderValueNum.toFixed(2))
        slider.ariaValueNow = sliderValue
        cont.style.setProperty('--alpha', sliderValue)
      }
      
      updateColorAssigned()
    }

    const onPressBigSlider = () => {
      const { width, height, x, y } = bigSlider.getBoundingClientRect()
      SlidersRect.bigSliderRect.width = width
      SlidersRect.bigSliderRect.height = height
      SlidersRect.bigSliderRect.x = x
      SlidersRect.bigSliderRect.y = y
    }

    const onMoveBigSlider = ({ clientX, clientY }: PointerEvent) => {
      const { bigSliderRect } = SlidersRect
      const { width, height, x, y, max, min } = bigSliderRect
      const { h: hue, l: lum, a: alpha } = HSLVA

      if (elementType === PickerTypes.HSLA) {
        const [ minHue, minSat ] = min
        const [ maxHue, maxSat ] = max
        const hue = HSLVA.h = Math.round(Math.max(Math.min(maxHue / width * (clientX - x), maxHue), minHue))
        const sat = HSLVA.s = Math.round(maxSat - Math.max(Math.min(maxSat / height * (clientY - y), maxSat), minSat))
        bigSlider.ariaValueNow = `${hue},${sat}`
        
        cont.style.setProperty('--hue-num', String(hue))
        cont.style.setProperty('--hsl-sat-num', String(sat))
        currentElement.#updateColorText(hue, sat, lum, alpha)
        return
      }

      const [ maxSat, maxVal ] = max
      const [ minSat, minVal ] = min
      const sat = HSLVA.s = Math.round(Math.max(Math.min(maxSat / width * (clientX - x), maxSat), minSat))
      const val = HSLVA.v = Math.round(maxVal - Math.max(Math.min(maxVal / height * (clientY - y), maxVal), minVal))
      
      const [ , s, l ] = convertions.HSVA2HSLA(hue, sat, val, alpha) 
      bigSlider.ariaValueNow = `${sat},${val}`
      
      cont.style.setProperty('--hsv-sat', String(sat))
      cont.style.setProperty('--val', String(val))
      cont.style.setProperty('--hsl-sat-num', String(s))
      cont.style.setProperty('--lum-num', String(l))
      currentElement.#updateColorText(hue, s, l, alpha)
    }

    Object.values(ColorFormats).forEach((colorFormat, i) => {
      const label = document.createElement('label')

      const formatInp = Object.assign(document.createElement('input'), {
        type: 'radio',
        name: 'color-format',
        id: `${colorFormat}-input`,
        hidden: true,
        checked: i === 1
      })

      label.append(formatInp, colorFormat)

      formatInp.addEventListener('change', () => {
        if (!formatInp.checked) return
        
        currentElement.#currColorFormat = colorFormat
        updateColorAssigned()
      })

      formatsCont.append(label)
      formatInp.dispatchEvent(new Event('change'))
    })

    colorInp.addEventListener('change', onColorTextChange)
    colorInp.addEventListener('set-change', onColorTextChange)

    smallSlider.addEventListener('pointerdown', onPressSmallSlider)
    smallSlider.addEventListener('pointermove', onMoveSmallSlider)

    alphaSlider.addEventListener('pointerdown', onPressSmallSlider)
    alphaSlider.addEventListener('pointermove', onMoveSmallSlider)

    bigSlider.addEventListener('pointerdown', onPressBigSlider)
    bigSlider.addEventListener('pointermove', onMoveBigSlider)

    updateColorAssigned()

    currentElement.dispatchEvent(new Event('color-picker-load'))
    currentElement.#loadPromise.resolve()
  }

  get load () {
    return this.#loadPromise.promise
  }
};

customElements.define(ColorPicker.tagName, ColorPicker)