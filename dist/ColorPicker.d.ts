type hsvObj = {
    h: number;
    s: number;
    v: number;
    a: number;
};
type hsvArr = readonly [h: number, s: number, v: number, a: number];
type hslObj = {
    h: number;
    s: number;
    l: number;
    a: number;
};
type hslArr = readonly [h: number, s: number, l: number, a: number];
type rgbObj = {
    r: number;
    g: number;
    b: number;
    a: number;
};
type rgbArr = readonly [r: number, g: number, b: number, a: number];
interface ColorObjs {
    [AllColorFormats.HSLA]: ColorRes<hslArr, hslObj>;
    [AllColorFormats.HSVA]: ColorRes<hsvArr, hsvObj>;
    [AllColorFormats.RGBA]: ColorRes<rgbArr, rgbObj>;
    [AllColorFormats.HEX]: ColorRes<string, string>;
}
interface ColorRes<colorArr, colorObj> {
    array: colorArr;
    object: colorObj;
}
export type AllColorFormats = typeof AllColorFormats[keyof typeof AllColorFormats];
export type ColorFormats = typeof ColorFormats[keyof typeof ColorFormats];
type ColorTypes = typeof ColorTypes[keyof typeof ColorTypes];
type ColorStr = typeof ColorTypes.string;
type ColorArr = typeof ColorTypes.array;
type ColorObj = typeof ColorTypes.object;
export declare const AllColorFormats: {
    readonly HSLA: "HSLA";
    readonly HSVA: "HSVA";
    readonly RGBA: "RGBA";
    readonly HEX: "HEX";
};
export declare const ColorFormats: {
    readonly RGBA: "RGBA";
    readonly HEX: "HEX";
    readonly HSLA: "HSLA";
};
export declare const ColorTypes: {
    readonly string: "string";
    readonly array: "array";
    readonly object: "object";
};
export declare class ColorPicker extends HTMLElement {
    #private;
    static readonly tagName = "color-picker";
    static readonly globalStyleSheet: CSSStyleSheet;
    static readonly styleSheet: CSSStyleSheet;
    static readonly colorCheckers: Record<ColorFormats, RegExp>;
    static readonly convertions: {
        readonly HSVA2RGBA: (...args: hsvArr) => rgbArr;
        readonly HSVA2HSLA: (...args: hsvArr) => hslArr;
        readonly HSLA2HSVA: (...args: hslArr) => hsvArr;
        readonly HSLA2RGBA: (...args: hslArr) => rgbArr;
        readonly RGBA2HSLA: (...args: rgbArr) => hslArr;
        readonly RGBA2HSVA: (...args: rgbArr) => hsvArr;
        readonly HEX2RGBA: (hex: string) => [...rgbArr, hex: string];
    };
    static readonly strToRound: (str: string) => number;
    static readonly numToHex: (num: number) => string;
    constructor();
    getColor<format extends AllColorFormats>(format: format, type: ColorStr): string;
    getColor<format extends AllColorFormats>(format: format, type: ColorArr): ColorObjs[format][ColorArr];
    getColor<format extends AllColorFormats>(format: format, type: ColorObj): ColorObjs[format][ColorObj];
    setColor<format extends AllColorFormats>(colorFormat: format, color: ColorObjs[format][ColorArr] | ColorObjs[format][ColorObj] | string): void;
    get load(): Promise<void>;
}
export {};
