// ColorPicker.css?raw
var ColorPicker_default = `#cont[type="HSVA"] {
  #hsv-sliders {
    display: flex;
  }

  #sliders {
    --alpha-dyn: 1;
    --lum-dyn: 50%;
  }
}

#cont[type="HSLA"] {
  #hsl-sliders {
    display: flex;
  }

  #sliders {
    --alpha-dyn: var(--alpha);
    --lum-dyn: var(--lum);
  }
}

#cont {
  background-color: #333;
  font-family: monospace;
  font-size: 16px;
  display: flex;
  flex-direction: column;
  --alpha: 1;
  --hue-num: 0;
  --hue: var(--hue-num);
  --hsv-sat: 100;
  --hsl-sat-num: 100;
  --hsl-sat: calc(1% * var(--hsl-sat-num));
  --val: 100;
  --lum-num: 50;
  --lum: calc(var(--lum-num) * 1%);
  --solid-color: hsl(var(--hue), var(--hsl-sat), var(--lum));
  --color: rgb(from var(--solid-color) r g b / var(--alpha));
  --bg-grid: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%20-0.5%204%204%22%20shape-rendering%3D%22crispEdges%22%3E%0A%3Cmetadata%3EMade%20with%20Pixels%20to%20Svg%20https%3A%2F%2Fcodepen.io%2Fshshaw%2Fpen%2FXbxvNj%3C%2Fmetadata%3E%0A%3Cpath%20stroke%3D%22%23595959%22%20d%3D%22M1%200h1M3%200h1M0%201h1M2%203h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23585859%22%20d%3D%22M2%201h1M0%203h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23585958%22%20d%3D%22M1%202h1%22%20%2F%3E%0A%3Cpath%20stroke%3D%22%23595858%22%20d%3D%22M3%202h1%22%20%2F%3E%0A%3C%2Fsvg%3E');
  * {
    box-sizing: border-box
  }
}

#sliders {
  display: flex;
  flex-direction: column;
  --hue-color: 
    hsla(0, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(60, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(120, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(180, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(240, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(300, 100%, var(--lum-dyn), var(--alpha-dyn)),
    hsla(0, 100%, var(--lum-dyn), var(--alpha-dyn));
}

#hsv-sliders, #hsl-sliders {
  display: none;
  flex-direction: column;
}

#sat-val-slider {
  position: relative;
  width: var(--picker-width);
  height: 180px;
  touch-action: none;
  background: 
    linear-gradient(
      to top, 
      rgba(0, 0, 0, var(--alpha)),
      transparent
    ),
    linear-gradient(
      to left,
      hsla(var(--hue), 100%, 50%, var(--alpha)),
      rgba(255, 255, 255, var(--alpha))
    ),
    var(--bg-grid);
  background-size: auto, auto, 17px;

  .slider-thumb {
    left: calc(1% * var(--hsv-sat));
    bottom: calc(1% * var(--val));
    transform: translate(-10px, 10px);
    background-color: var(--color)
  }
}

#hue-sat-slider {
  position: relative;
  width: var(--picker-width);
  height: 180px;
  touch-action: none;
  background: 
    linear-gradient(
      to top, 
      hsla(0, 0%, var(--lum), var(--alpha)),
      rgba(0, 0, 0, 0)
    ),
    linear-gradient(
      to right,
      var(--hue-color)
    ),
    var(--bg-grid);
  background-size: auto, auto, 17px;

  .slider-thumb {
    left: calc(100% / 360 * var(--hue));
    bottom: var(--hsl-sat);
    transform: translate(-10px, 10px);
    background-color: var(--color)
  }
}

#hue-slider, #lum-slider, #alpha-slider {
  touch-action: none;
  margin: 0 15px;
  height: 20px;
  border-radius: 10px;
  position: relative;
}

#hue-slider {
  margin-top: 1em;
  background: linear-gradient(
    to right,
    var(--hue-color)
  );

  .slider-thumb {
    left: calc(100% / 360 * var(--hue));
    background-color: hsl(var(--hue), 100%, 50%);
  }
}

#lum-slider {
  margin-top: 1em;
  background: linear-gradient(
    to right,
    hsl(0, 0%, 0%),
    hsl(var(--hue), var(--hsl-sat), 50%),
    hsl(0, 0%, 100%)
  );

  .slider-thumb {
    left: var(--lum);
    background-color: var(--solid-color);
  }
}

#alpha-slider {
  margin-top: calc(0.5em - 2px);
  background: 
    linear-gradient(to right, transparent, var(--solid-color)),
    var(--bg-grid);
  background-size: auto, 17px;

  .slider-thumb {
    left: calc(100% * var(--alpha));
    background-color: var(--color);
  }
}

.slider-thumb {
  position: absolute;
  transform: translateX(-10px);
  height: 20px;
  width: 20px;
  border-radius: 10px;
  border: 2px solid #fff;
  box-shadow: 0 0 4px 0 #444;
}

#inputs {
  position: relative;
}

#formats {
  position: absolute;
  top: 0;
  left: 50%;
  display: flex;
  gap: 8px;
  transform: translate(-50%, calc(0.5em - 2px));
  justify-content: center;
}

#formats label {
  padding: 2px 8px;
  border-radius: 5px;
  font-weight: bold;
  color: lightgrey;
  background-color: #333;
  transition: color 0.5s, background-color 0.5s;

  &:has(input:checked) {
    color: #fff;
    background-color: grey;
  }
}

#color-text {
  border: 1px solid grey;
  margin: 15px;
  margin-top: 1em;
  padding: 0.7em;
  text-align: center;
  border-radius: 5px;
  display: block
}

#color-input {
  color: #fff;
  border: none;
  outline: none;
  background-color: transparent;
  text-align: center;
  font-family: monospace;
  font-size: 12px
}`;

// ColorPicker.html?raw
var ColorPicker_default2 = '<div id="cont">\n  <section id="sliders">\n    <div id="hsv-sliders">\n      <div id="sat-val-slider" role="slider" aria-valuemin="0,0" aria-valuemax="100,100" aria-valuenow="100,100">\n        <div id="sat-val-thumb" class="slider-thumb"></div>\n      </div>\n  \n      <div id="hue-slider" role="slider" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0">\n        <div id="hue-thumb" class="slider-thumb"></div>\n      </div>\n    </div>\n\n    <div id="hsl-sliders">\n      <div id="hue-sat-slider" role="slider" aria-valuemin="0,0" aria-valuemax="360,100" aria-valuenow="0,100">\n        <div id="hue-sat-thumb" class="slider-thumb"></div>\n      </div>\n  \n      <div id="lum-slider" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">\n        <div id="lum-thumb" class="slider-thumb"></div>\n      </div>\n    </div>\n    \n    <div id="alpha-slider" role="slider" aria-valuemin="0" aria-valuemax="1" aria-valuenow="1">\n      <div id="alpha-thumb" class="slider-thumb"></div>\n    </div>\n  </section>\n  \n  <section id="inputs">\n    <div id="formats" role="radiogroup"></div>\n\n    <label id="color-text">\n      <input type="text" id="color-input" value="255, 0, 0, 0.5" />\n    </label>\n  </section>\n</div>';

// ColorPicker.ts
var $ = (sel, ctx = document) => ctx.querySelector(sel);
var to360 = "[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-5][0-9]|360";
var to255 = "[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]";
var to100 = "[0-9]|[1-9][0-9]|100";
var to1 = "0.([1-9]|[0-9][1-9]|[1-9][0-9])|1";
var matchDef = ["0", "0", "0", "0"];
var AllColorFormats = {
  HSLA: "HSLA",
  HSVA: "HSVA",
  RGBA: "RGBA",
  HEX: "HEX"
};
var PickerTypes = {
  [AllColorFormats.HSLA]: AllColorFormats.HSLA,
  [AllColorFormats.HSVA]: AllColorFormats.HSVA
};
var ColorFormats = {
  [AllColorFormats.RGBA]: AllColorFormats.RGBA,
  [AllColorFormats.HEX]: AllColorFormats.HEX,
  [AllColorFormats.HSLA]: AllColorFormats.HSLA
};
var ColorTypes = {
  string: "string",
  array: "array",
  object: "object"
};
var ColorPicker = class _ColorPicker extends HTMLElement {
  static tagName = "color-picker";
  static globalStyleSheet = new CSSStyleSheet();
  static styleSheet = new CSSStyleSheet();
  static colorCheckers = {
    HSLA: new RegExp(`^(${to360})(,(\\s+)?|\\s+)(${to100})(%)?(,(\\s+)?|\\s+)(${to100})(%)?((,(\\s+)?|\\s+)(${to1}))?$`),
    RGBA: new RegExp(`^(${to255})(,(\\s+)?|\\s+)(${to255})(,(\\s+)?|\\s+)(${to255})((,(\\s+)?|\\s+)(${to1}))?$`),
    HEX: /^#?([a-f0-9]{8}|[a-f0-9]{6}|[a-f0-9]{4}|[a-f0-9]{3})$/i
  };
  static convertions = {
    HSVA2RGBA: ((h, s, v, a) => {
      s /= 100;
      v /= 100;
      const c = v * s;
      const x = c * (1 - Math.abs(h / 60 % 2 - 1));
      const m = v - c;
      let r = 0, g = 0, b = 0;
      if (h < 60) r = c, g = x;
      else if (h < 120) r = x, g = c;
      else if (h < 180) g = c, b = x;
      else if (h < 240) g = x, b = c;
      else if (h < 300) r = x, b = c;
      else r = c, b = x;
      return [
        Math.round((r + m) * 255),
        Math.round((g + m) * 255),
        Math.round((b + m) * 255),
        a
      ];
    }),
    HSVA2HSLA: ((h, s, v, a) => {
      const x = (200 - s) * v / 100;
      return [
        h,
        x === 0 || x === 200 ? 0 : Math.round(s * v / (x <= 100 ? x : 200 - x)),
        Math.round(x / 2),
        a
      ];
    }),
    HSLA2HSVA: ((h, s, l, a) => {
      const x = s * (l < 50 ? l : 100 - l);
      const v = l + x / 100;
      return [
        h,
        Math.round(l === 0 ? s : 2 * x / v),
        Math.round(v),
        a
      ];
    }),
    HSLA2RGBA: ((h, s, l, a) => {
      h /= 360;
      s /= 100;
      l /= 100;
      if (s === 0) {
        const val = Math.round(l * 255);
        return [val, val, val, a];
      }
      const rgb = [0, 0, 0];
      const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const t1 = 2 * l - t2;
      for (let i = 0; i < 3; i++) {
        let val = 0;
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
      return [rgb[0], rgb[2], rgb[1], a];
    }),
    RGBA2HSLA: ((r, g, b, a) => {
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
      ];
    }),
    RGBA2HSVA: ((r, g, b, a) => {
      let h = 0;
      let s = 0;
      const rabs = r / 255;
      const gabs = g / 255;
      const babs = b / 255;
      const v = Math.max(rabs, gabs, babs);
      const diff = v - Math.min(rabs, gabs, babs);
      const diffc = (c) => (v - c) / 6 / diff + 1 / 2;
      const percentRoundFn = (num) => Math.round(Math.round(num * 100) / 100);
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
          h = 1 / 3 + rr - bb;
        } else if (babs === v) {
          h = 2 / 3 + gg - rr;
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
      ];
    }),
    HEX2RGBA: (hex) => {
      const startNum = hex.startsWith("#") ? 0 : 1;
      const minNoAlpha = hex.length === 4 - startNum;
      if (minNoAlpha || hex.length === 7 - startNum) {
        const rgb = (hex.match(
          minNoAlpha ? /[0-9a-f]/gi : /[0-9a-f]{2}/gi
        ) ?? matchDef).map((hex2) => hex2.padEnd(2, hex2));
        return [
          ...rgb.map((hex2) => Number.parseInt(hex2, 16)),
          1,
          `#${rgb.join("")}ff`.toLowerCase()
        ];
      }
      const [r, g, b, a] = (hex.match(
        hex.length === 5 - startNum ? /[0-9a-f]/gi : /[0-9a-f]{2}/gi
      ) ?? matchDef).map((hex2) => hex2.padEnd(2, hex2));
      return [
        Number.parseInt(r, 16),
        Number.parseInt(g, 16),
        Number.parseInt(b, 16),
        +(1 / 255 * Number.parseInt(a, 16)).toFixed(2),
        `#${r}${g}${b}${a}`.toLowerCase()
      ];
    }
  };
  static strToRound = (str) => Math.round(+str);
  static numToHex = (num) => num.toString(16).padStart(2, "0");
  #HSLVA = {
    h: 0,
    s: 0,
    v: 0,
    l: 0,
    a: 0
  };
  #colorInp = null;
  #currColorFormat = ColorFormats.HSLA;
  #type = PickerTypes.HSLA;
  #currText = "";
  constructor() {
    super();
    const { styleSheet, globalStyleSheet, tagName } = _ColorPicker;
    const shadowRoot = this.attachShadow({ mode: "open" });
    const typeAttr = this.getAttribute("type")?.toUpperCase() ?? PickerTypes.HSLA;
    const type = typeAttr === PickerTypes.HSLA || typeAttr === PickerTypes.HSVA ? typeAttr : PickerTypes.HSLA;
    this.#type = type;
    shadowRoot.innerHTML = ColorPicker_default2;
    shadowRoot.lastElementChild?.setAttribute("type", type);
    if (!document.adoptedStyleSheets.includes(globalStyleSheet)) {
      document.adoptedStyleSheets.push(globalStyleSheet);
      globalStyleSheet.replaceSync(`${tagName} {
        --picker-width: 280px; 
        width: var(--picker-width)
      }`);
    }
    styleSheet.replaceSync(ColorPicker_default);
    shadowRoot.adoptedStyleSheets.push(styleSheet);
    shadowRoot.lastElementChild?.clientHeight;
    this.#script();
  }
  getColor(format, type = ColorTypes.string) {
    const HSLVA = this.#HSLVA;
    const elementType = this.#type;
    const { convertions, numToHex } = _ColorPicker;
    const { h, s, l, v, a } = HSLVA;
    if (format === AllColorFormats.HSVA) {
      const [, sat, val] = elementType === PickerTypes.HSVA ? [0, s, v] : convertions.HSLA2HSVA(h, s, l, a);
      if (type === ColorTypes.object) return { h, s: sat, v: val, a };
      if (type === ColorTypes.array) return [h, sat, val, a];
      return `hsva(${h}, ${sat}%, ${val}%, ${a})`;
    }
    if (format === AllColorFormats.HSLA) {
      const [, sat, lum] = elementType === PickerTypes.HSLA ? [0, s, l] : convertions.HSVA2HSLA(h, s, v, a);
      if (type === ColorTypes.object) return { h, s: sat, l: lum, a };
      if (type === ColorTypes.array) return [h, sat, lum, a];
      return `hsla(${h}, ${sat}%, ${lum}%, ${a})`;
    }
    const [r, g, b] = elementType === PickerTypes.HSLA ? convertions.HSLA2RGBA(h, s, l, a) : convertions.HSVA2RGBA(h, s, v, a);
    if (format === AllColorFormats.RGBA) {
      if (type === ColorTypes.object) return { r, g, b, a };
      if (type === ColorTypes.array) return [r, g, b, a];
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
    if (format === AllColorFormats.HEX) {
      return "#" + [r, g, b, Math.round(a * 255)].map(numToHex).join("");
    }
    throw new Error("Invalid color format. Input: " + format);
  }
  setColor(colorFormat, color) {
    const { convertions } = _ColorPicker;
    const colorInp = this.#colorInp;
    if (colorFormat === AllColorFormats.HEX) {
      const event2 = new CustomEvent("set-change", { detail: colorFormat });
      colorInp.value = String(color);
      colorInp.dispatchEvent(event2);
      return;
    }
    if (typeof color === "string") {
      color = (color.match(/(0\.\d+|\d+)/g) ?? matchDef).map(Number);
    }
    if (colorFormat === AllColorFormats.RGBA) {
      color = color;
      const [r, g, b, a2] = Array.isArray(color) ? color.map(Number) : [color.r, color.g, color.b, color.a];
      const event2 = new CustomEvent("set-change", { detail: colorFormat });
      colorInp.value = `${r}, ${g}, ${b}, ${a2}`;
      colorInp.dispatchEvent(event2);
      return;
    }
    if (colorFormat !== AllColorFormats.HSLA && colorFormat !== AllColorFormats.HSVA) {
      throw new Error("Invalid color format. Input: " + colorFormat);
    }
    if (colorFormat === AllColorFormats.HSVA) {
      color = color;
      const [h2, sat, v, a2] = Array.isArray(color) ? color.map(Number) : [color.h, color.s, color.v, color.a];
      const [, s2, l2] = convertions.HSVA2HSLA(h2, sat, v, a2);
      color = [h2, s2, l2, a2];
    }
    color = color;
    const [h, s, l, a] = Array.isArray(color) ? color.map(Number) : [color.h, color.s, color.l, color.a];
    const event = new CustomEvent("set-change", { detail: ColorFormats.HSLA });
    colorInp.value = `${h}, ${s}%, ${l}%, ${a}`;
    colorInp.dispatchEvent(event);
  }
  #updateColorText(h, s, l, a) {
    const { convertions, numToHex } = _ColorPicker;
    const colorInp = this.#colorInp;
    const colorFormat = this.#currColorFormat;
    if (colorFormat === ColorFormats.HSLA) {
      const [hue, sat, lum] = [h, s, l].map(Math.round);
      colorInp.value = this.#currText = `${hue}, ${sat}%, ${lum}%, ${a}`;
      return;
    }
    const [r, g, b] = convertions.HSLA2RGBA(h, s, l, a);
    if (colorFormat === ColorFormats.RGBA) {
      colorInp.value = this.#currText = `${r}, ${g}, ${b}, ${a}`;
      return;
    }
    colorInp.value = this.#currText = "#" + [r, g, b, Math.round(255 * a)].map(numToHex).join("");
  }
  #script() {
    const { colorCheckers, convertions, strToRound } = _ColorPicker;
    const currentElement = this;
    const shadowRoot = this.shadowRoot;
    const elementType = this.#type;
    const HSLVA = this.#HSLVA;
    const bigSliderType = elementType === PickerTypes.HSVA ? "sat-val" : "hue-sat";
    const smallSliderType = elementType === PickerTypes.HSVA ? "hue" : "lum";
    const smallSliderTypeInitial = smallSliderType[0];
    const colorInp = currentElement.#colorInp = $("#color-input", shadowRoot);
    const cont = $("#cont", shadowRoot);
    const formatsCont = $("#formats", shadowRoot);
    const bigSlider = $(`#${bigSliderType}-slider`, shadowRoot);
    const smallSlider = $(`#${smallSliderType}-slider`, shadowRoot);
    const alphaSlider = $("#alpha-slider", shadowRoot);
    const SlidersRect = {
      bigSliderRect: (() => {
        const { width, height, x, y } = bigSlider.getBoundingClientRect();
        const { ariaValueMin: min, ariaValueMax: max, ariaValueNow: now } = bigSlider;
        const bigSliderValues = (now ?? "0,0").split(",");
        const rect = {
          width,
          height,
          x,
          y,
          min: (min ?? "0,0").split(",").map(strToRound),
          max: (max ?? "0,0").split(",").map(strToRound)
        };
        if (elementType === PickerTypes.HSLA) {
          const [hue, sat2] = bigSliderValues;
          HSLVA.h = +hue;
          HSLVA.s = +sat2;
          cont.style.setProperty("--hue-num", hue);
          cont.style.setProperty("--hsl-sat-num", sat2);
          return rect;
        }
        const [sat, val] = bigSliderValues.map(strToRound);
        const [, s, l] = convertions.HSVA2HSLA(360, sat, val, 1);
        HSLVA.s = sat;
        HSLVA.v = val;
        cont.style.setProperty("--hsl-sat-num", String(s));
        cont.style.setProperty("--lum-num", String(l));
        cont.style.setProperty("--hsv-sat", String(sat));
        cont.style.setProperty("--val", String(val));
        return rect;
      })(),
      [smallSlider.id]: (() => {
        const { width, x } = smallSlider.getBoundingClientRect();
        const { ariaValueMin: min, ariaValueMax: max, ariaValueNow: now } = smallSlider;
        cont.style.setProperty(
          `--${smallSliderType}-num`,
          String(HSLVA[smallSliderTypeInitial] = +(now ?? "0"))
        );
        return { width, x, min: +(min ?? "0"), max: +(max ?? "0") };
      })(),
      [alphaSlider.id]: (() => {
        const { width, x } = alphaSlider.getBoundingClientRect();
        const { ariaValueMin: min, ariaValueMax: max, ariaValueNow: now } = alphaSlider;
        cont.style.setProperty(
          "--alpha",
          String(HSLVA.a = +(now ?? "0"))
        );
        return { width, x, min: +(min ?? "0"), max: +(max ?? "0") };
      })()
    };
    const updateColorAssigned = () => {
      const { h: hue, s: sat, v: val, l: lum, a: alpha } = HSLVA;
      if (elementType === PickerTypes.HSLA) {
        currentElement.#updateColorText(hue, sat, lum, alpha);
        return;
      }
      const [, s, l] = convertions.HSVA2HSLA(hue, sat, val, alpha);
      currentElement.#updateColorText(hue, s, l, alpha);
    };
    const onColorTextChange = (event) => {
      const { value } = colorInp;
      const colorFormat = event instanceof CustomEvent ? event.detail : currentElement.#currColorFormat;
      const checker = colorCheckers[colorFormat];
      const currText = currentElement.#currText;
      if (!checker.test(value)) {
        colorInp.value = currText;
        throw new Error("Invalid color format. Input: " + value);
      }
      if (colorFormat === ColorFormats.HSLA) {
        const [h2, s2, l2, alpha2 = "1"] = value.match(/(0.\d+|\d+)/g) ?? matchDef;
        const a2 = String(+(+alpha2).toFixed(2));
        colorInp.value = currentElement.#currText = `${h2}, ${s2}%, ${l2}%, ${a2}`;
        alphaSlider.ariaValueNow = a2;
        cont.style.setProperty("--hue-num", h2);
        cont.style.setProperty("--hsl-sat-num", s2);
        cont.style.setProperty("--lum-num", l2);
        cont.style.setProperty("--alpha", a2);
        HSLVA.h = +h2;
        HSLVA.s = +s2;
        HSLVA.l = +l2;
        HSLVA.a = +a2;
        if (elementType === PickerTypes.HSVA) {
          const [, sat, v] = convertions.HSLA2HSVA(+h2, +s2, +l2, +a2);
          cont.style.setProperty("--hsv-sat", String(sat));
          cont.style.setProperty("--val", String(v));
          bigSlider.ariaValueNow = `${sat},${v}`;
          smallSlider.ariaValueNow = h2;
          HSLVA.s = sat;
          HSLVA.v = v;
          return;
        }
        bigSlider.ariaValueNow = `${h2},${s2}`;
        smallSlider.ariaValueNow = l2;
        return;
      }
      const isHex = colorFormat === ColorFormats.HEX;
      const [r, g, b, alpha = 1, hex] = isHex ? convertions.HEX2RGBA(value) : (value.match(/(0\.\d+|\d+)/g) ?? matchDef).map(Number);
      const a = +alpha.toFixed(2);
      const [h, s, l] = convertions.RGBA2HSLA(r, g, b, a);
      alphaSlider.ariaValueNow = String(a);
      colorInp.value = currentElement.#currText = isHex ? hex : `${r}, ${g}, ${b}, ${a}`;
      HSLVA.h = h;
      HSLVA.s = s;
      HSLVA.l = l;
      HSLVA.a = a;
      cont.style.setProperty("--hue-num", String(h));
      cont.style.setProperty("--hsl-sat-num", String(s));
      cont.style.setProperty("--lum-num", String(l));
      cont.style.setProperty("--alpha", String(a));
      if (elementType === PickerTypes.HSVA) {
        const [, sat, v] = convertions.RGBA2HSVA(r, g, b, a);
        bigSlider.ariaValueNow = `${sat},${v}`;
        smallSlider.ariaValueNow = String(h);
        HSLVA.s = sat;
        HSLVA.v = v;
        cont.style.setProperty("--hsv-sat", String(sat));
        cont.style.setProperty("--val", String(v));
        return;
      }
      bigSlider.ariaValueNow = `${h},${s}`;
      smallSlider.ariaValueNow = String(l);
    };
    const onPressSmallSlider = ({ target }) => {
      const slider = target.closest("[role=slider]");
      const { width, x } = slider.getBoundingClientRect();
      SlidersRect[slider.id].width = width;
      SlidersRect[slider.id].x = x;
    };
    const onMoveSmallSlider = (event) => {
      const { clientX, currentTarget: slider } = event;
      const { [slider.id]: sliderRect } = SlidersRect;
      const { width, x, max, min } = sliderRect;
      const sliderValueNum = Math.max(Math.min(max / width * (clientX - x), max), min);
      if (slider === smallSlider) {
        const sliderValue = String(HSLVA[smallSliderTypeInitial] = Math.round(sliderValueNum));
        slider.ariaValueNow = sliderValue;
        cont.style.setProperty(`--${smallSliderType}-num`, sliderValue);
      } else {
        const sliderValue = String(HSLVA.a = +sliderValueNum.toFixed(2));
        slider.ariaValueNow = sliderValue;
        cont.style.setProperty("--alpha", sliderValue);
      }
      updateColorAssigned();
    };
    const onPressBigSlider = () => {
      const { width, height, x, y } = bigSlider.getBoundingClientRect();
      SlidersRect.bigSliderRect.width = width;
      SlidersRect.bigSliderRect.height = height;
      SlidersRect.bigSliderRect.x = x;
      SlidersRect.bigSliderRect.y = y;
    };
    const onMoveBigSlider = ({ clientX, clientY }) => {
      const { bigSliderRect } = SlidersRect;
      const { width, height, x, y, max, min } = bigSliderRect;
      const { h: hue, l: lum, a: alpha } = HSLVA;
      if (elementType === PickerTypes.HSLA) {
        const [minHue, minSat2] = min;
        const [maxHue, maxSat2] = max;
        const hue2 = HSLVA.h = Math.round(Math.max(Math.min(maxHue / width * (clientX - x), maxHue), minHue));
        const sat2 = HSLVA.s = Math.round(maxSat2 - Math.max(Math.min(maxSat2 / height * (clientY - y), maxSat2), minSat2));
        bigSlider.ariaValueNow = `${hue2},${sat2}`;
        cont.style.setProperty("--hue-num", String(hue2));
        cont.style.setProperty("--hsl-sat-num", String(sat2));
        currentElement.#updateColorText(hue2, sat2, lum, alpha);
        return;
      }
      const [maxSat, maxVal] = max;
      const [minSat, minVal] = min;
      const sat = HSLVA.s = Math.round(Math.max(Math.min(maxSat / width * (clientX - x), maxSat), minSat));
      const val = HSLVA.v = Math.round(maxVal - Math.max(Math.min(maxVal / height * (clientY - y), maxVal), minVal));
      const [, s, l] = convertions.HSVA2HSLA(hue, sat, val, alpha);
      bigSlider.ariaValueNow = `${sat},${val}`;
      cont.style.setProperty("--hsv-sat", String(sat));
      cont.style.setProperty("--val", String(val));
      cont.style.setProperty("--hsl-sat-num", String(s));
      cont.style.setProperty("--lum-num", String(l));
      currentElement.#updateColorText(hue, s, l, alpha);
    };
    Object.values(ColorFormats).forEach((colorFormat, i) => {
      const label = document.createElement("label");
      const formatInp = Object.assign(document.createElement("input"), {
        type: "radio",
        name: "color-format",
        id: `${colorFormat}-input`,
        hidden: true,
        checked: i === 1
      });
      label.append(formatInp, colorFormat);
      formatInp.addEventListener("change", () => {
        if (!formatInp.checked) return;
        currentElement.#currColorFormat = colorFormat;
        updateColorAssigned();
      });
      formatsCont.append(label);
      formatInp.dispatchEvent(new Event("change"));
    });
    colorInp.addEventListener("change", onColorTextChange);
    colorInp.addEventListener("set-change", onColorTextChange);
    smallSlider.addEventListener("pointerdown", onPressSmallSlider);
    smallSlider.addEventListener("pointermove", onMoveSmallSlider);
    alphaSlider.addEventListener("pointerdown", onPressSmallSlider);
    alphaSlider.addEventListener("pointermove", onMoveSmallSlider);
    bigSlider.addEventListener("pointerdown", onPressBigSlider);
    bigSlider.addEventListener("pointermove", onMoveBigSlider);
    updateColorAssigned();
  }
};
customElements.define(ColorPicker.tagName, ColorPicker);
export {
  AllColorFormats,
  ColorFormats,
  ColorPicker,
  ColorTypes
};
