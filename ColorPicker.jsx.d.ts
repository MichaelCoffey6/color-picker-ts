import type { HTMLAttributes, DetailedHTMLProps } from "react"
import type { ColorPicker } from "./ColorPicker.ts"

interface ColorPickerAttrs {
  type: 'HSLA' | 'HSVA'
}

declare module "react/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      [ColorPicker.tagName]: DetailedHTMLProps<HTMLAttributes<ColorPicker> & ColorPickerAttrs, ColorPicker>
    }
  }
}

export {}