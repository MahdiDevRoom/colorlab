/**
 * @name colorlab
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see https://github.com/MahdiDevRoom/colorlab
 */
export type HEXObject = {
    R: string;
    G: string;
    B: string;
    A: string;
};
export type RGBObject = {
    R: number;
    G: number;
    B: number;
    A: number;
};
export type HSLObject = {
    H: number;
    S: number;
    L: number;
    A: number;
};
export type HSVObject = {
    H: number;
    S: number;
    V: number;
    A: number;
};
export type CMYKObject = {
    C: number;
    M: number;
    Y: number;
    K: number;
    A: number;
};
export type FormatType = 'HEX' | 'RGB' | 'HSL' | 'HSV' | 'CMYK' | 'KEYWORD';
export type StructureType = 'string' | 'array' | 'object';
export type TagType = 'keyword' | 'hex' | '[hex]' | '{hex}' | 'rgb' | '[rgb]' | '{rgb}' | 'hsl' | '[hsl]' | '{hsl}' | 'hsv' | '[hsv]' | '{hsv}' | 'cmyk' | '[cmyk]' | '{cmyk}';
export interface NormalizeMap {
    HEX: (input: string) => string | null;
    RGB: (input: string) => string | null;
    HSL: (input: string) => string | null;
    HSV: (input: string) => string | null;
    CMYK: (input: string) => string | null;
    KEYWORD: (input: string) => string | null;
}
export interface ExtractMap {
    HEX: (input: string) => HEXObject | null;
    RGB: (input: string) => RGBObject | null;
    HSL: (input: string) => HSLObject | null;
    HSV: (input: string) => HSVObject | null;
    CMYK: (input: string) => CMYKObject | null;
}
export interface ComposeMap {
    HEX: (input: HEXObject) => string | null;
    RGB: (input: RGBObject) => string | null;
    HSL: (input: HSLObject) => string | null;
    HSV: (input: HSVObject) => string | null;
    CMYK: (input: CMYKObject) => string | null;
}
export interface ValidationMap {
    Object: (input: any) => boolean;
    Number: (input: any) => boolean;
    Array: (input: any) => boolean;
    String: (input: any) => boolean;
    HasOnlyKeys: (obj: any, allowed: any[]) => boolean;
    HasRequiredKeys: (obj: any, required: any[]) => boolean;
    ArrayOfString: (input: any[]) => boolean;
    ArrayOfNumber: (input: any[]) => boolean;
    InRange: (values: any[], min: any, max: any) => boolean;
    HEXObject: (input: any) => boolean;
    RGBObject: (input: any) => boolean;
    HSLObject: (input: any) => boolean;
    HSVObject: (input: any) => boolean;
    CMYKObject: (input: any) => boolean;
}
export interface EngineMap {
    RGB_HEX: (input: RGBObject) => HEXObject;
    HEX_RGB: (input: HEXObject) => RGBObject;
    RGB_HSL: (input: RGBObject) => HSLObject;
    HSL_RGB: (input: HSLObject) => RGBObject;
    RGB_HSV: (input: RGBObject) => HSVObject;
    HSV_RGB: (input: HSVObject) => RGBObject;
    RGB_CMYK: (input: RGBObject) => CMYKObject;
    CMYK_RGB: (input: CMYKObject) => RGBObject;
    RGB_KEYWORD: (input: RGBObject) => string | null;
    KEYWORD_RGB: (input: string) => RGBObject | null;
}
export default class ColorLab {
    #private;
    static version: string;
    static detect(color: string | object): "CMYK" | "HEX" | "HSL" | "HSV" | "KEYWORD" | "RGB" | null;
    static normalize(color: string | object): string | null;
    static simplify(color: string | object): string | null;
    static isValid(color: string | object): boolean;
    static channels(color: string | object): CMYKObject | HEXObject | HSLObject | HSVObject | RGBObject | null;
    static analyze(color: string | object): {
        red: number;
        green: number;
        blue: number;
        alpha: number;
        hue: any;
        saturation: any;
        lightness: any;
        cyan: any;
        magenta: any;
        yellow: any;
        key: any;
        value: any;
    } | null;
    static random(): string | null;
    static toHex(color: string | object): string | null;
    static toRgb(color: string | object): string | null;
    static toHsl(color: string | object): string | null;
    static toHsv(color: string | object): string | null;
    static toCmyk(color: string | object): string | null;
    static toKeyword(color: string | object): string | null;
    static getDetail: {
        red: (color: string | object) => any;
        green: (color: string | object) => any;
        blue: (color: string | object) => any;
        alpha: (color: string | object) => any;
        hue: (color: string | object) => any;
        saturation: (color: string | object) => any;
        lightness: (color: string | object) => any;
        cyan: (color: string | object) => any;
        magenta: (color: string | object) => any;
        yellow: (color: string | object) => any;
        key: (color: string | object) => any;
        value: (color: string | object) => any;
    };
    static setDetail: {
        red: (color: string | object, input: number) => string | null;
        green: (color: string | object, input: number) => string | null;
        blue: (color: string | object, input: number) => string | null;
        alpha: (color: string | object, input: number) => string | null;
        hue: (color: string | object, input: number) => string | null;
        saturation: (color: string | object, input: number) => string | null;
        lightness: (color: string | object, input: number) => string | null;
        cyan: (color: string | object, input: number) => string | null;
        magenta: (color: string | object, input: number) => string | null;
        yellow: (color: string | object, input: number) => string | null;
        key: (color: string | object, input: number) => string | null;
        value: (color: string | object, input: number) => string | null;
    };
    static shading: {
        hue: (color: string | object, degrees?: number) => string | null;
        tint: (color: string | object, ratio?: number) => string | null;
        tone: (color: string | object, ratio?: number) => string | null;
        shade: (color: string | object, ratio?: number) => string | null;
    };
    static getContrast(color1: string | object, color2: string | object): number | null;
    static getContrastLevel(ratio: number): "A" | "AA" | "AAA" | "Fail";
    static getBestContrastColor(bgColor: string | object): "#000000" | "#FFFFFF" | null;
    static getHarmonies(color: string | object): Record<string, string[]> | null;
    static mix(color1: string | object, color2: string | object, ratio?: number): string | null;
    static convert(from: TagType, to: TagType, val: unknown): string | any[] | CMYKObject | HEXObject | HSLObject | HSVObject | RGBObject | null;
}
