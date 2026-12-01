/**
 * @name colorlab
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see https://github.com/MahdiDevRoom/colorlab
 */
/* --------------------------------------------------------
  ColorLab
-------------------------------------------------------- */
export default class ColorLab {
    // --- Public Values ------------------------------------
    static version = '1.0.0';
    // --- Private Values -----------------------------------
    static #COLORS = {
        AliceBlue: '#F0F8FF', AntiqueWhite: '#FAEBD7', Aqua: '#00FFFF', Aquamarine: '#7FFFD4',
        Azure: '#F0FFFF', Beige: '#F5F5DC', Bisque: '#FFE4C4', Black: '#000000',
        BlanchedAlmond: '#FFEBCD', Blue: '#0000FF', BlueViolet: '#8A2BE2', Brown: '#A52A2A',
        BurlyWood: '#DEB887', CadetBlue: '#5F9EA0', Chartreuse: '#7FFF00', Chocolate: '#D2691E',
        Coral: '#FF7F50', CornflowerBlue: '#6495ED', Cornsilk: '#FFF8DC', Crimson: '#DC143C',
        Cyan: '#00FFFF', DarkBlue: '#00008B', DarkCyan: '#008B8B', DarkGoldenRod: '#B8860B',
        DarkGray: '#A9A9A9', DarkGreen: '#006400', DarkGrey: '#A9A9A9', DarkKhaki: '#BDB76B',
        DarkMagenta: '#8B008B', DarkOliveGreen: '#556B2F', DarkOrange: '#FF8C00', DarkOrchid: '#9932CC',
        DarkRed: '#8B0000', DarkSalmon: '#E9967A', DarkSeaGreen: '#8FBC8F', DarkSlateBlue: '#483D8B',
        DarkSlateGray: '#2F4F4F', DarkSlateGrey: '#2F4F4F', DarkTurquoise: '#00CED1', DarkViolet: '#9400D3',
        DeepPink: '#FF1493', DeepSkyBlue: '#00BFFF', DimGray: '#696969', DimGrey: '#696969',
        DodgerBlue: '#1E90FF', FireBrick: '#B22222', FloralWhite: '#FFFAF0', ForestGreen: '#228B22',
        Fuchsia: '#FF00FF', Gainsboro: '#DCDCDC', GhostWhite: '#F8F8FF', Gold: '#FFD700',
        GoldenRod: '#DAA520', Gray: '#808080', Green: '#008000', GreenYellow: '#ADFF2F',
        Grey: '#808080', HoneyDew: '#F0FFF0', HotPink: '#FF69B4', IndianRed: '#CD5C5C',
        Indigo: '#4B0082', Ivory: '#FFFFF0', Khaki: '#F0E68C', Lavender: '#E6E6FA',
        LavenderBlush: '#FFF0F5', LawnGreen: '#7CFC00', LemonChiffon: '#FFFACD', LightBlue: '#ADD8E6',
        LightCoral: '#F08080', LightCyan: '#E0FFFF', LightGoldenRodYellow: '#FAFAD2', LightGray: '#D3D3D3',
        LightGreen: '#90EE90', LightGrey: '#D3D3D3', LightPink: '#FFB6C1', LightSalmon: '#FFA07A',
        LightSeaGreen: '#20B2AA', LightSkyBlue: '#87CEFA', LightSlateGray: '#778899', LightSlateGrey: '#778899',
        LightSteelBlue: '#B0C4DE', LightYellow: '#FFFFE0', Lime: '#00FF00', LimeGreen: '#32CD32',
        Linen: '#FAF0E6', Magenta: '#FF00FF', Maroon: '#800000', MediumAquaMarine: '#66CDAA',
        MediumBlue: '#0000CD', MediumOrchid: '#BA55D3', MediumPurple: '#9370DB', MediumSeaGreen: '#3CB371',
        MediumSlateBlue: '#7B68EE', MediumSpringGreen: '#00FA9A', MediumTurquoise: '#48D1CC', MediumVioletRed: '#C71585',
        MidnightBlue: '#191970', MintCream: '#F5FFFA', MistyRose: '#FFE4E1', Moccasin: '#FFE4B5',
        NavajoWhite: '#FFDEAD', Navy: '#000080', OldLace: '#FDF5E6', Olive: '#808000',
        OliveDrab: '#6B8E23', Orange: '#FFA500', OrangeRed: '#FF4500', Orchid: '#DA70D6',
        PaleGoldenRod: '#EEE8AA', PaleGreen: '#98FB98', PaleTurquoise: '#AFEEEE', PaleVioletRed: '#DB7093',
        PapayaWhip: '#FFEFD5', PeachPuff: '#FFDAB9', Peru: '#CD853F', Pink: '#FFC0CB',
        Plum: '#DDA0DD', PowderBlue: '#B0E0E6', Purple: '#800080', RebeccaPurple: '#663399',
        Red: '#FF0000', RosyBrown: '#BC8F8F', RoyalBlue: '#4169E1', SaddleBrown: '#8B4513',
        Salmon: '#FA8072', SandyBrown: '#F4A460', SeaGreen: '#2E8B57', SeaShell: '#FFF5EE',
        Sienna: '#A0522D', Silver: '#C0C0C0', SkyBlue: '#87CEEB', SlateBlue: '#6A5ACD',
        SlateGray: '#708090', SlateGrey: '#708090', Snow: '#FFFAFA', SpringGreen: '#00FF7F',
        SteelBlue: '#4682B4', Tan: '#D2B48C', Teal: '#008080', Thistle: '#D8BFD8',
        Tomato: '#FF6347', Turquoise: '#40E0D0', Violet: '#EE82EE', Wheat: '#F5DEB3',
        White: '#FFFFFF', WhiteSmoke: '#F5F5F5', Yellow: '#FFFF00', YellowGreen: '#9ACD32'
    };
    static #COLORS_MAP = ((C) => {
        const map = new Map();
        for (const [k, v] of Object.entries(C)) {
            map.set(k.replace(/\s+/g, '').toLowerCase(), v);
        }
        return map;
    })(ColorLab.#COLORS);
    static #COLORS_RGB = Object.entries(ColorLab.#COLORS).map(([name, hex]) => ({
        name,
        R: parseInt(hex.slice(1, 3), 16),
        G: parseInt(hex.slice(3, 5), 16),
        B: parseInt(hex.slice(5, 7), 16),
    }));
    static #COLORS_RGB_MAP = new Map(ColorLab.#COLORS_RGB.map(({ name, R, G, B }) => [
        name.replace(/\s+/g, '').toLowerCase(),
        { R, G, B, A: 1 },
    ]));
    static #HARMONIES = {
        'complementary': [0, 180],
        'analogous': [0, 30, -30],
        'triadic': [0, 120, -120],
        'compound': [0, 150, -150],
        'tetradic': [0, 60, 180, 240],
        'square': [0, 90, -90, 180],
        'split-complementary': [0, 30, 180, 210],
    };
    static #REGEXP = {
        // Detection
        HEX: /^#([a-f\d]{3}|[a-f\d]{4}|[a-f\d]{6}|[a-f\d]{8})$/i,
        RGB: /^rgba?\(\s*(\d+(?:\.\d+)?)\s*,?\s*(\d+(?:\.\d+)?)\s*,?\s*(\d+(?:\.\d+)?)\s*(?:\/\s*|,\s*)?([^\s)]+)?\s*\)$/i,
        HSL: /^hsla?\(\s*(\d+(?:\.\d+)?)\s*(?:deg)?\s*,?\s*(\d+(?:\.\d+)?)%?\s*,?\s*(\d+(?:\.\d+)?)%?\s*(?:\/\s*|,\s*)?([^\s)]+)?\s*\)$/i,
        HSV: /^hsva?\(\s*(\d+(?:\.\d+)?)\s*(?:deg)?\s*,?\s*(\d+(?:\.\d+)?)%?\s*,?\s*(\d+(?:\.\d+)?)%?\s*(?:\/\s*|,\s*)?([^\s)]+)?\s*\)$/i,
        CMYK: /^cmyka?\(\s*(\d+%?)\s*,?\s*(\d+%?)\s*,?\s*(\d+%?)\s*,?\s*(\d+%?)\s*(?:\/\s*|,\s*)?([\d.]+)?\s*\)$/i,
        // Extraction
        EX_HEX: /^#([A-F\d]{2})([A-F\d]{2})([A-F\d]{2})([A-F\d]{2})?$/i,
        EX_RGB: /^rgb\(\s*(\d+)\s+(\d+)\s+(\d+)\s*\/\s*([\d.]+)\s*\)$/i,
        EX_HSL: /^hsl\(\s*(\d+)\s+(\d+)%\s+(\d+)%\s*\/\s*([\d.]+)\s*\)$/i,
        EX_HSV: /^hsv\(\s*(\d+)\s+(\d+)%\s+(\d+)%\s*\/\s*([\d.]+)\s*\)$/i,
        EX_CMYK: /^cmyk\(\s*(\d+)%\s+(\d+)%\s+(\d+)%\s+(\d+)%\s*\/\s*([\d.]+)\s*\)$/i,
        // Tags
        TAG: /^(\{|\[)?(hex|rgb|hsl|hsv|cmyk|keyword)(\}|\])?$/i,
    };
    static #VALIDATION = {
        Object: (input) => {
            return typeof input === 'object' && input !== null && !Array.isArray(input);
        },
        Array: (input) => {
            return Array.isArray(input);
        },
        Number: (input) => {
            return typeof input === 'number' && Number.isFinite(input);
        },
        String: (input) => {
            return typeof input === 'string' && input.trim() !== '';
        },
        HasOnlyKeys: (obj, allowed) => {
            if (!ColorLab.#VALIDATION.Object(obj))
                return false;
            if (!ColorLab.#VALIDATION.ArrayOfString(allowed))
                return false;
            return Object.keys(obj).every(k => allowed.includes(k));
        },
        HasRequiredKeys: (obj, required) => {
            if (!ColorLab.#VALIDATION.Object(obj))
                return false;
            if (!ColorLab.#VALIDATION.ArrayOfString(required))
                return false;
            return required.every(k => k in obj);
        },
        ArrayOfString: (input) => {
            if (!ColorLab.#VALIDATION.Array(input))
                return false;
            return input.every(i => ColorLab.#VALIDATION.String(i));
        },
        ArrayOfNumber: (input) => {
            if (!ColorLab.#VALIDATION.Array(input))
                return false;
            return input.every(i => ColorLab.#VALIDATION.Number(i));
        },
        InRange: (values, min, max) => {
            if (!ColorLab.#VALIDATION.ArrayOfNumber(values))
                return false;
            if (!ColorLab.#VALIDATION.Number(min))
                return false;
            if (!ColorLab.#VALIDATION.Number(max))
                return false;
            return values.every(v => v >= min && v <= max);
        },
        HEXObject: (input) => {
            if (!ColorLab.#VALIDATION.HasOnlyKeys(input, ['R', 'G', 'B', 'A']))
                return false;
            if (!ColorLab.#VALIDATION.HasRequiredKeys(input, ['R', 'G', 'B']))
                return false;
            const values = Object.values(input);
            if (!ColorLab.#VALIDATION.ArrayOfString(values))
                return false;
            if (!values.every(v => /^[0-9a-f]{2}$/i.test(v)))
                return false;
            if (input.A !== undefined) {
                if (!/^[0-9a-f]{2}$/i.test(input.A))
                    return false;
            }
            return true;
        },
        RGBObject: (input) => {
            if (!ColorLab.#VALIDATION.HasOnlyKeys(input, ['R', 'G', 'B', 'A']))
                return false;
            if (!ColorLab.#VALIDATION.HasRequiredKeys(input, ['R', 'G', 'B']))
                return false;
            const { R, G, B, A } = input;
            if (!ColorLab.#VALIDATION.InRange([R, G, B], 0, 255))
                return false;
            if (A !== undefined) {
                if (!ColorLab.#VALIDATION.InRange([A], 0, 1))
                    return false;
            }
            return true;
        },
        HSLObject: (input) => {
            if (!ColorLab.#VALIDATION.HasOnlyKeys(input, ['H', 'S', 'L', 'A']))
                return false;
            if (!ColorLab.#VALIDATION.HasRequiredKeys(input, ['H', 'S', 'L']))
                return false;
            const { H, S, L, A } = input;
            if (!ColorLab.#VALIDATION.InRange([H], 0, 360))
                return false;
            if (!ColorLab.#VALIDATION.InRange([S, L], 0, 100))
                return false;
            if (A !== undefined) {
                if (!ColorLab.#VALIDATION.InRange([A], 0, 1))
                    return false;
            }
            return true;
        },
        HSVObject: (input) => {
            if (!ColorLab.#VALIDATION.HasOnlyKeys(input, ['H', 'S', 'V', 'A']))
                return false;
            if (!ColorLab.#VALIDATION.HasRequiredKeys(input, ['H', 'S', 'V']))
                return false;
            const { H, S, V, A } = input;
            if (!ColorLab.#VALIDATION.InRange([H], 0, 360))
                return false;
            if (!ColorLab.#VALIDATION.InRange([S, V], 0, 100))
                return false;
            if (A !== undefined) {
                if (!ColorLab.#VALIDATION.InRange([A], 0, 1))
                    return false;
            }
            return true;
        },
        CMYKObject: (input) => {
            if (!ColorLab.#VALIDATION.HasOnlyKeys(input, ['C', 'M', 'Y', 'K', 'A']))
                return false;
            if (!ColorLab.#VALIDATION.HasRequiredKeys(input, ['C', 'M', 'Y', 'K']))
                return false;
            const { C, M, Y, K, A } = input;
            if (!ColorLab.#VALIDATION.InRange([C, M, Y, K], 0, 100))
                return false;
            if (A !== undefined) {
                if (!ColorLab.#VALIDATION.InRange([A], 0, 1))
                    return false;
            }
            return true;
        },
    };
    static #COMPOSE = {
        HEX: ({ R, G, B, A = 'FF' }) => `#${R}${G}${B}${A}`,
        RGB: ({ R, G, B, A = 1 }) => `rgb(${R} ${G} ${B} / ${A})`,
        HSL: ({ H, S, L, A = 1 }) => `hsl(${H} ${S}% ${L}% / ${A})`,
        HSV: ({ H, S, V, A = 1 }) => `hsv(${H} ${S}% ${V}% / ${A})`,
        CMYK: ({ C, M, Y, K, A = 1 }) => `cmyk(${C}% ${M}% ${Y}% ${K}% / ${A})`,
    };
    static #NORMALIZE = {
        HEX: (input) => {
            if (!ColorLab.#REGEXP.HEX.test(input))
                return null;
            let hex = input.slice(1).toUpperCase();
            if (hex.length === 3)
                hex = hex.split('').map(c => c + c).join('') + 'FF';
            else if (hex.length === 4)
                hex = hex.split('').map(c => c + c).join('');
            else if (hex.length === 6)
                hex = hex + 'FF';
            return `#${hex}`;
        },
        RGB: (input) => {
            const match = input.match(ColorLab.#REGEXP.RGB);
            if (!match)
                return null;
            const R = parseInt(match[1], 10);
            const G = parseInt(match[2], 10);
            const B = parseInt(match[3], 10);
            const A = match[4] !== undefined ? parseFloat(Number(match[4]).toFixed(2)) : 1;
            if (!ColorLab.#VALIDATION.InRange([R, G, B], 0, 255) || !ColorLab.#VALIDATION.InRange([A], 0, 1))
                return null;
            return `rgb(${R} ${G} ${B} / ${A})`;
        },
        HSL: (input) => {
            const match = input.match(ColorLab.#REGEXP.HSL);
            if (!match)
                return null;
            const H = ColorLab.#normalizeHue(parseInt(match[1]));
            const S = Math.round(parseFloat(match[2]));
            const L = Math.round(parseFloat(match[3]));
            const A = match[4] !== undefined ? parseFloat(Number(match[4]).toFixed(2)) : 1;
            if (!ColorLab.#VALIDATION.InRange([S, L], 0, 100) || !ColorLab.#VALIDATION.InRange([A], 0, 1))
                return null;
            return `hsl(${H} ${S}% ${L}% / ${A})`;
        },
        HSV: (input) => {
            const match = input.match(ColorLab.#REGEXP.HSV);
            if (!match)
                return null;
            const H = ColorLab.#normalizeHue(parseInt(match[1]));
            const S = Math.round(parseFloat(match[2]));
            const V = Math.round(parseFloat(match[3]));
            const A = match[4] !== undefined ? parseFloat(Number(match[4]).toFixed(2)) : 1;
            if (!ColorLab.#VALIDATION.InRange([S, V], 0, 100) || !ColorLab.#VALIDATION.InRange([A], 0, 1))
                return null;
            return `hsv(${H} ${S}% ${V}% / ${A})`;
        },
        CMYK: (input) => {
            const match = input.match(ColorLab.#REGEXP.CMYK);
            if (!match)
                return null;
            const C = parseFloat(match[1]);
            const M = parseFloat(match[2]);
            const Y = parseFloat(match[3]);
            const K = parseFloat(match[4]);
            const A = match[5] !== undefined ? parseFloat(Number(match[5]).toFixed(2)) : 1;
            if (!ColorLab.#VALIDATION.InRange([C, M, Y, K], 0, 100) || !ColorLab.#VALIDATION.InRange([A], 0, 1))
                return null;
            return `cmyk(${C}% ${M}% ${Y}% ${K}% / ${A})`;
        },
        KEYWORD: (input) => {
            const keyword = ColorLab.#trimCase(input);
            for (const name of Object.keys(ColorLab.#COLORS)) {
                if (ColorLab.#trimCase(name) === keyword) {
                    return name;
                }
            }
            return null;
        },
    };
    static #EXTRACT = {
        HEX: (input) => {
            const match = input.match(ColorLab.#REGEXP.EX_HEX);
            if (!match)
                return null;
            return {
                R: match[1],
                G: match[2],
                B: match[3],
                A: match[4] ? match[4] : 'FF',
            };
        },
        RGB: (input) => {
            const match = input.match(ColorLab.#REGEXP.EX_RGB);
            if (!match)
                return null;
            return {
                R: parseInt(match[1], 10),
                G: parseInt(match[2], 10),
                B: parseInt(match[3], 10),
                A: parseFloat(Number(match[4]).toFixed(2)),
            };
        },
        HSL: (input) => {
            const match = input.match(ColorLab.#REGEXP.EX_HSL);
            if (!match)
                return null;
            return {
                H: parseInt(match[1], 10),
                S: parseInt(match[2], 10),
                L: parseInt(match[3], 10),
                A: parseFloat(match[4]),
            };
        },
        HSV: (input) => {
            const match = input.match(ColorLab.#REGEXP.EX_HSV);
            if (!match)
                return null;
            return {
                H: parseInt(match[1], 10),
                S: parseInt(match[2], 10),
                V: parseInt(match[3], 10),
                A: parseFloat(match[4]),
            };
        },
        CMYK: (input) => {
            const match = input.match(ColorLab.#REGEXP.EX_CMYK);
            if (!match)
                return null;
            return {
                C: parseInt(match[1], 10),
                M: parseInt(match[2], 10),
                Y: parseInt(match[3], 10),
                K: parseInt(match[4], 10),
                A: parseFloat(match[5]),
            };
        },
    };
    // --- Engine -------------------------------------------
    static #ENGINE = {
        // RGB Family
        RGB_HEX: ({ R, G, B, A }) => {
            const toHex = (num) => {
                const hex = Math.round(num).toString(16).toUpperCase();
                return hex.length === 1 ? '0' + hex : hex;
            };
            return {
                R: toHex(R),
                G: toHex(G),
                B: toHex(B),
                A: toHex(A * 255),
            };
        },
        HEX_RGB: ({ R, G, B, A }) => {
            return {
                R: parseInt(R, 16),
                G: parseInt(G, 16),
                B: parseInt(B, 16),
                A: parseFloat((parseInt(A, 16) / 255).toFixed(2)),
            };
        },
        RGB_HSL: ({ R, G, B, A }) => {
            const r = R / 255;
            const g = G / 255;
            const b = B / 255;
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const delta = max - min;
            let H = 0;
            let S = 0;
            const L = (max + min) / 2;
            if (delta !== 0) {
                S = L <= 0.5 ? delta / (max + min) : delta / (2 - max - min);
                switch (max) {
                    case r:
                        H = ((g - b) / delta) % 6;
                        break;
                    case g:
                        H = (b - r) / delta + 2;
                        break;
                    case b:
                        H = (r - g) / delta + 4;
                        break;
                }
                H = Math.round(H * 60);
                if (H < 0)
                    H += 360;
            }
            return {
                H,
                S: Math.round(S * 100),
                L: Math.round(L * 100),
                A: parseFloat(A.toFixed(2)),
            };
        },
        HSL_RGB: ({ H, S, L, A }) => {
            const h = H / 360;
            const s = S / 100;
            const l = L / 100;
            const c = (1 - Math.abs(2 * l - 1)) * s;
            const x = c * (1 - Math.abs((h * 6) % 2 - 1));
            const m = l - c / 2;
            let r = 0;
            let g = 0;
            let b = 0;
            const sector = Math.floor(h * 6);
            switch (sector % 6) {
                case 0:
                    r = c;
                    g = x;
                    b = 0;
                    break;
                case 1:
                    r = x;
                    g = c;
                    b = 0;
                    break;
                case 2:
                    r = 0;
                    g = c;
                    b = x;
                    break;
                case 3:
                    r = 0;
                    g = x;
                    b = c;
                    break;
                case 4:
                    r = x;
                    g = 0;
                    b = c;
                    break;
                case 5:
                    r = c;
                    g = 0;
                    b = x;
                    break;
            }
            return {
                R: Math.round(ColorLab.#clamp((r + m) * 255, 0, 255)),
                G: Math.round(ColorLab.#clamp((g + m) * 255, 0, 255)),
                B: Math.round(ColorLab.#clamp((b + m) * 255, 0, 255)),
                A: parseFloat(A.toFixed(2)),
            };
        },
        RGB_HSV: ({ R, G, B, A }) => {
            const r = R / 255;
            const g = G / 255;
            const b = B / 255;
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const delta = max - min;
            let H = 0;
            let S = 0;
            const V = max;
            if (delta !== 0) {
                S = delta / max;
                switch (max) {
                    case r:
                        H = ((g - b) / delta) % 6;
                        break;
                    case g:
                        H = (b - r) / delta + 2;
                        break;
                    case b:
                        H = (r - g) / delta + 4;
                        break;
                }
                H = Math.round((H * 60 + 360) % 360);
            }
            return {
                H,
                S: Math.round(S * 100),
                V: Math.round(V * 100),
                A: parseFloat(A.toFixed(2)),
            };
        },
        HSV_RGB: ({ H, S, V, A }) => {
            const h = H / 60;
            const s = S / 100;
            const v = V / 100;
            const c = v * s;
            const x = c * (1 - Math.abs(h % 2 - 1));
            const m = v - c;
            let r = 0;
            let g = 0;
            let b = 0;
            switch (Math.floor(h) % 6) {
                case 0:
                    r = c;
                    g = x;
                    b = 0;
                    break;
                case 1:
                    r = x;
                    g = c;
                    b = 0;
                    break;
                case 2:
                    r = 0;
                    g = c;
                    b = x;
                    break;
                case 3:
                    r = 0;
                    g = x;
                    b = c;
                    break;
                case 4:
                    r = x;
                    g = 0;
                    b = c;
                    break;
                case 5:
                    r = c;
                    g = 0;
                    b = x;
                    break;
            }
            return {
                R: Math.round(ColorLab.#clamp((r + m) * 255, 0, 255)),
                G: Math.round(ColorLab.#clamp((g + m) * 255, 0, 255)),
                B: Math.round(ColorLab.#clamp((b + m) * 255, 0, 255)),
                A: parseFloat(A.toFixed(2)),
            };
        },
        RGB_CMYK: ({ R, G, B, A }) => {
            const r = R / 255;
            const g = G / 255;
            const b = B / 255;
            const K = 1 - Math.max(r, g, b);
            if (K === 1) {
                return { C: 0, M: 0, Y: 0, K: 100, A: parseFloat(A.toFixed(2)) };
            }
            const C = (1 - r - K) / (1 - K);
            const M = (1 - g - K) / (1 - K);
            const Y = (1 - b - K) / (1 - K);
            return {
                C: Math.round(ColorLab.#clamp(C * 100, 0, 100)),
                M: Math.round(ColorLab.#clamp(M * 100, 0, 100)),
                Y: Math.round(ColorLab.#clamp(Y * 100, 0, 100)),
                K: Math.round(ColorLab.#clamp(K * 100, 0, 100)),
                A: parseFloat(A.toFixed(2)),
            };
        },
        CMYK_RGB: ({ C, M, Y, K, A }) => {
            const c = C / 100;
            const m = M / 100;
            const y = Y / 100;
            const k = K / 100;
            return {
                R: Math.round(ColorLab.#clamp(255 * (1 - c) * (1 - k), 0, 255)),
                G: Math.round(ColorLab.#clamp(255 * (1 - m) * (1 - k), 0, 255)),
                B: Math.round(ColorLab.#clamp(255 * (1 - y) * (1 - k), 0, 255)),
                A: parseFloat(A.toFixed(2)),
            };
        },
        // Keyword Family
        RGB_KEYWORD: ({ R, G, B }) => {
            let closest = null;
            let min = Infinity;
            for (const c of ColorLab.#COLORS_RGB) {
                const dist = (R - c.R) ** 2 + (G - c.G) ** 2 + (B - c.B) ** 2;
                if (dist < min) {
                    min = dist;
                    closest = c.name;
                }
            }
            return closest;
        },
        KEYWORD_RGB: (keyword) => {
            const rgb = ColorLab.#COLORS_RGB_MAP.get(ColorLab.#trimCase(keyword));
            return rgb ? { ...rgb } : null;
        },
    };
    // --- Private Methods ----------------------------------
    static #normalizeHue(hue) {
        return Math.round((hue % 360) + 360) % 360;
    }
    static #clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
    static #trimCase(input) {
        return input.replace(/\s+/g, '').toLowerCase();
    }
    static #detectSmart(input) {
        const [V, R] = [ColorLab.#VALIDATION, ColorLab.#REGEXP];
        if (V.HEXObject(input))
            return 'HEX';
        if (V.RGBObject(input))
            return 'RGB';
        if (V.HSLObject(input))
            return 'HSL';
        if (V.HSVObject(input))
            return 'HSV';
        if (V.CMYKObject(input))
            return 'CMYK';
        if (!V.String(input))
            return null;
        const keyword = ColorLab.#trimCase(input);
        if (ColorLab.#COLORS_MAP.has(keyword))
            return 'KEYWORD';
        const str = input.trim();
        if (R.HEX.test(str))
            return 'HEX';
        if (R.RGB.test(str))
            return 'RGB';
        if (R.HSL.test(str))
            return 'HSL';
        if (R.HSV.test(str))
            return 'HSV';
        if (R.CMYK.test(str))
            return 'CMYK';
        return null;
    }
    static #normalizeSmart(input) {
        const [V, C, N] = [ColorLab.#VALIDATION, ColorLab.#COMPOSE, ColorLab.#NORMALIZE];
        const type = ColorLab.#detectSmart(input);
        if (!type)
            return null;
        if (V.Object(input) && type !== 'KEYWORD')
            return N[type](C[type](input));
        return N[type](input);
    }
    static #extractSmart(input) {
        const type = ColorLab.#detectSmart(input);
        if (!type)
            return null;
        const normalized = ColorLab.#normalizeSmart(input);
        if (!normalized)
            return null;
        if (type === 'KEYWORD')
            return normalized;
        return ColorLab.#EXTRACT[type](normalized);
    }
    static #simplify(input) {
        const type = ColorLab.#detectSmart(input);
        if (!type)
            return null;
        const extracted = ColorLab.#extractSmart(input);
        if (!extracted)
            return null;
        switch (type) {
            case 'HEX': {
                let { R, G, B, A } = extracted;
                if (R[0] == R[1] && G[0] == G[1] && B[0] == B[1] && A[0] == A[1]) {
                    return A[0] === 'F' ? `#${R[0]}${G[0]}${B[0]}` : `#${R[0]}${G[0]}${B[0]}${A[0]}`;
                }
                return A === 'FF' ? `#${R}${G}${B}` : `#${R}${G}${B}${A}`;
            }
            case 'RGB': {
                const { R, G, B, A } = extracted;
                return A === 1 ? `rgb(${R} ${G} ${B})` : `rgb(${R} ${G} ${B} / ${A})`;
            }
            case 'HSL': {
                const { H, S, L, A } = extracted;
                return A === 1 ? `hsl(${H} ${S}% ${L}%)` : `hsl(${H} ${S}% ${L}% / ${A})`;
            }
            case 'HSV': {
                const { H, S, V, A } = extracted;
                return A === 1 ? `hsv(${H} ${S}% ${V}%)` : `hsv(${H} ${S}% ${V}% / ${A})`;
            }
            case 'CMYK': {
                const { C, M, Y, K, A } = extracted;
                return A === 1 ? `cmyk(${C}% ${M}% ${Y}% ${K}%)` : `cmyk(${C}% ${M}% ${Y}% ${K}% / ${A})`;
            }
            case 'KEYWORD': return input;
        }
    }
    static #toRgbChannels(input) {
        const E = ColorLab.#ENGINE;
        const type = ColorLab.#detectSmart(input);
        if (!type)
            return null;
        const extracted = ColorLab.#extractSmart(input);
        if (!extracted)
            return null;
        switch (type) {
            case 'HEX': return E.HEX_RGB(extracted);
            case 'RGB': return extracted;
            case 'HSL': return E.HSL_RGB(extracted);
            case 'HSV': return E.HSV_RGB(extracted);
            case 'CMYK': return E.CMYK_RGB(extracted);
            case 'KEYWORD': return E.KEYWORD_RGB(extracted);
            default: return null;
        }
    }
    ;
    static #fromRgbChannels(input, output) {
        const E = ColorLab.#ENGINE;
        let extracted = ColorLab.#extractSmart(input);
        if (!extracted)
            return null;
        switch (output) {
            case 'HEX': return E.RGB_HEX(input);
            case 'RGB': return extracted;
            case 'HSL': return E.RGB_HSL(input);
            case 'HSV': return E.RGB_HSV(input);
            case 'CMYK': return E.RGB_CMYK(input);
            case 'KEYWORD': return E.RGB_KEYWORD(input);
            default: return null;
        }
    }
    static #converter(input, format) {
        const rgb = ColorLab.#toRgbChannels(input);
        return ColorLab.#fromRgbChannels(rgb, format);
    }
    static #parseTags(input) {
        if (typeof input !== 'string')
            return null;
        const trimmed = input.trim();
        const match = trimmed.match(ColorLab.#REGEXP.TAG);
        if (!match)
            return null;
        const [, openBracket, colorFormat, closeBracket] = match;
        const pairs = { '{': '}', '[': ']' };
        if ((openBracket && pairs[openBracket] !== closeBracket) || (!openBracket && closeBracket))
            return null;
        let format = colorFormat.toUpperCase();
        let structure;
        if (format === 'KEYWORD') {
            structure = 'string';
        }
        else {
            if (openBracket === '{')
                structure = 'object';
            else if (openBracket === '[')
                structure = 'array';
            else
                structure = 'string';
        }
        return { format, structure };
    }
    static #toArray(input, format) {
        switch (format) {
            case 'HEX': return {
                R: input[0],
                G: input[1],
                B: input[2],
                A: input[3] ?? 'FF',
            };
            case 'RGB': return {
                R: input[0],
                G: input[1],
                B: input[2],
                A: input[3] ?? 1,
            };
            case 'HSL': return {
                H: input[0],
                S: input[1],
                L: input[2],
                A: input[3] ?? 1,
            };
            case 'HSV': return {
                H: input[0],
                S: input[1],
                V: input[2],
                A: input[3] ?? 1,
            };
            case 'CMYK': return {
                C: input[0],
                M: input[1],
                Y: input[2],
                K: input[3],
                A: input[4] ?? 1,
            };
            default: return null;
        }
    }
    // --- Public Methods --------------------------------------------
    // Tools
    static detect(color) {
        return ColorLab.#detectSmart(color);
    }
    static normalize(color) {
        return ColorLab.#normalizeSmart(color);
    }
    static simplify(color) {
        return ColorLab.#simplify(color);
    }
    static isValid(color) {
        return ColorLab.#detectSmart(color) !== null;
    }
    static channels(color) {
        const result = ColorLab.#extractSmart(color);
        return typeof result == 'string' ? ColorLab.#toRgbChannels(color) : result;
    }
    static analyze(color) {
        if (ColorLab.#detectSmart(color) === null)
            return null;
        return {
            red: parseFloat((ColorLab.getDetail.red(color) * (100 / 255)).toFixed(2)),
            green: parseFloat((ColorLab.getDetail.green(color) * (100 / 255)).toFixed(2)),
            blue: parseFloat((ColorLab.getDetail.blue(color) * (100 / 255)).toFixed(2)),
            alpha: ColorLab.getDetail.alpha(color) * 100,
            hue: ColorLab.getDetail.hue(color),
            saturation: ColorLab.getDetail.saturation(color),
            lightness: ColorLab.getDetail.lightness(color),
            cyan: ColorLab.getDetail.cyan(color),
            magenta: ColorLab.getDetail.magenta(color),
            yellow: ColorLab.getDetail.yellow(color),
            key: ColorLab.getDetail.key(color),
            value: ColorLab.getDetail.value(color),
        };
    }
    static random() {
        return ColorLab.toHex({
            R: Math.floor(Math.random() * 256),
            G: Math.floor(Math.random() * 256),
            B: Math.floor(Math.random() * 256),
            A: 1,
        });
    }
    // Color Conversions
    static toHex(color) {
        return ColorLab.#simplify(ColorLab.#converter(color, 'HEX'));
    }
    static toRgb(color) {
        return ColorLab.#simplify(ColorLab.#converter(color, 'RGB'));
    }
    static toHsl(color) {
        return ColorLab.#simplify(ColorLab.#converter(color, 'HSL'));
    }
    static toHsv(color) {
        return ColorLab.#simplify(ColorLab.#converter(color, 'HSV'));
    }
    static toCmyk(color) {
        return ColorLab.#simplify(ColorLab.#converter(color, 'CMYK'));
    }
    static toKeyword(color) {
        return ColorLab.#simplify(ColorLab.#converter(color, 'KEYWORD'));
    }
    // Get Detail
    static getDetail = {
        red: (color) => ColorLab.#converter(color, 'RGB')?.R ?? null,
        green: (color) => ColorLab.#converter(color, 'RGB')?.G ?? null,
        blue: (color) => ColorLab.#converter(color, 'RGB')?.B ?? null,
        alpha: (color) => ColorLab.#converter(color, 'RGB')?.A ?? null,
        hue: (color) => ColorLab.#converter(color, 'HSL')?.H ?? null,
        saturation: (color) => ColorLab.#converter(color, 'HSL')?.S ?? null,
        lightness: (color) => ColorLab.#converter(color, 'HSL')?.L ?? null,
        cyan: (color) => ColorLab.#converter(color, 'CMYK')?.C ?? null,
        magenta: (color) => ColorLab.#converter(color, 'CMYK')?.M ?? null,
        yellow: (color) => ColorLab.#converter(color, 'CMYK')?.Y ?? null,
        key: (color) => ColorLab.#converter(color, 'CMYK')?.K ?? null,
        value: (color) => ColorLab.#converter(color, 'HSV')?.V ?? null,
    };
    // Set Detail
    static setDetail = {
        red: (color, input) => {
            const c = ColorLab.#converter(color, 'RGB');
            return !c ? null : ColorLab.toHex({ R: input, G: c.G, B: c.B, A: c.A });
        },
        green: (color, input) => {
            const c = ColorLab.#converter(color, 'RGB');
            return !c ? null : ColorLab.toHex({ R: c.R, G: input, B: c.B, A: c.A });
        },
        blue: (color, input) => {
            const c = ColorLab.#converter(color, 'RGB');
            return !c ? null : ColorLab.toHex({ R: c.R, G: c.G, B: input, A: c.A });
        },
        alpha: (color, input) => {
            const c = ColorLab.#converter(color, 'RGB');
            return !c ? null : ColorLab.toHex({ R: c.R, G: c.G, B: c.B, A: input });
        },
        hue: (color, input) => {
            const c = ColorLab.#converter(color, 'HSL');
            return !c ? null : ColorLab.toHex({ H: input, S: c.S, L: c.L, A: c.A });
        },
        saturation: (color, input) => {
            const c = ColorLab.#converter(color, 'HSL');
            return !c ? null : ColorLab.toHex({ H: c.H, S: input, L: c.L, A: c.A });
        },
        lightness: (color, input) => {
            const c = ColorLab.#converter(color, 'HSL');
            return !c ? null : ColorLab.toHex({ H: c.H, S: c.S, L: input, A: c.A });
        },
        cyan: (color, input) => {
            const c = ColorLab.#converter(color, 'CMYK');
            return !c ? null : ColorLab.toHex({ C: input, M: c.M, Y: c.Y, K: c.K, A: c.A });
        },
        magenta: (color, input) => {
            const c = ColorLab.#converter(color, 'CMYK');
            return !c ? null : ColorLab.toHex({ C: c.C, M: input, Y: c.Y, K: c.K, A: c.A });
        },
        yellow: (color, input) => {
            const c = ColorLab.#converter(color, 'CMYK');
            return !c ? null : ColorLab.toHex({ C: c.C, M: c.M, Y: input, K: c.K, A: c.A });
        },
        key: (color, input) => {
            const c = ColorLab.#converter(color, 'CMYK');
            return !c ? null : ColorLab.toHex({ C: c.C, M: c.M, Y: c.Y, K: input, A: c.A });
        },
        value: (color, input) => {
            const c = ColorLab.#converter(color, 'HSV');
            return !c ? null : ColorLab.toHex({ H: c.H, S: c.S, V: input, A: c.A });
        },
    };
    // Shading
    static shading = {
        hue: (color, degrees = 180) => {
            const hsl = ColorLab.#converter(color, 'HSL');
            if (!hsl)
                return null;
            hsl.H = ColorLab.#normalizeHue(hsl.H + degrees);
            return ColorLab.toHex(hsl);
        },
        tint: (color, ratio = 0.5) => {
            const hsl = ColorLab.#converter(color, 'HSL');
            if (!hsl)
                return null;
            hsl.L = Math.round(ColorLab.#clamp(hsl.L + (100 - hsl.L) * ratio, 0, 100));
            return ColorLab.toHex(hsl);
        },
        tone: (color, ratio = 0.5) => {
            const hsl = ColorLab.#converter(color, 'HSL');
            if (!hsl)
                return null;
            hsl.S = Math.round(ColorLab.#clamp(hsl.S * (1 - ratio), 0, 100));
            return ColorLab.toHex(hsl);
        },
        shade: (color, ratio = 0.5) => {
            const hsl = ColorLab.#converter(color, 'HSL');
            if (!hsl)
                return null;
            hsl.L = Math.round(ColorLab.#clamp(hsl.L * (1 - ratio), 0, 100));
            return ColorLab.toHex(hsl);
        },
    };
    // Contrast
    static getContrast(color1, color2) {
        // WCAG constants
        const rWeight = 0.2126;
        const gWeight = 0.7152;
        const bWeight = 0.0722;
        const offset = 0.05;
        // sRGB (0-255) -> linear
        const toLinear = (c) => {
            const n = c / 255;
            return n <= 0.04045
                ? n / 12.92
                : Math.pow((n + 0.055) / 1.055, 2.4);
        };
        const luminance = (color) => {
            const rgb = ColorLab.#toRgbChannels(color);
            if (!rgb)
                return null;
            return rWeight * toLinear(rgb.R) + gWeight * toLinear(rgb.G) + bWeight * toLinear(rgb.B);
        };
        const L1 = luminance(color1);
        const L2 = luminance(color2);
        if (L1 === null || L2 === null)
            return null;
        const ratio = (Math.max(L1, L2) + offset) / (Math.min(L1, L2) + offset);
        return parseFloat(ratio.toFixed(2));
    }
    static getContrastLevel(ratio) {
        // WCAG levels
        const levels = { AAA: 7, AA: 4.5, A: 3 };
        if (ratio >= levels.AAA)
            return 'AAA';
        if (ratio >= levels.AA)
            return 'AA';
        if (ratio >= levels.A)
            return 'A';
        return 'Fail';
    }
    static getBestContrastColor(bgColor) {
        const white = '#FFFFFF';
        const black = '#000000';
        const C1 = ColorLab.getContrast(bgColor, white);
        const C2 = ColorLab.getContrast(bgColor, black);
        if (C1 === null || C2 === null)
            return null;
        return C1 >= C2 ? white : black;
    }
    // Harmonies
    static getHarmonies(color) {
        const hsl = ColorLab.#converter(color, 'HSL');
        if (!hsl)
            return null;
        const { H, S, L, A } = hsl;
        const result = {};
        for (const [name, deltas] of Object.entries(ColorLab.#HARMONIES)) {
            result[name] = deltas.map(d => {
                const newH = ColorLab.#normalizeHue(H + d);
                return ColorLab.toHex({ H: newH, S, L, A });
            });
        }
        return result;
    }
    // Mix
    static mix(color1, color2, ratio = 0.5) {
        const a = ColorLab.#toRgbChannels(color1);
        const b = ColorLab.#toRgbChannels(color2);
        if (!a || !b)
            return null;
        const r = ColorLab.#clamp(ratio, 0, 1);
        const R = Math.round(a.R + (b.R - a.R) * r);
        const G = Math.round(a.G + (b.G - a.G) * r);
        const B = Math.round(a.B + (b.B - a.B) * r);
        const A = parseFloat((a.A + (b.A - a.A) * r).toFixed(2));
        return ColorLab.toHex({ R, G, B, A });
    }
    // Convert
    static convert(from, to, val) {
        const input = ColorLab.#parseTags(from);
        const output = ColorLab.#parseTags(to);
        if (!input || !output)
            return null;
        let obj = null;
        switch (input.structure) {
            case 'array':
                obj = ColorLab.#toArray(val, input.format);
                break;
            case 'object':
            case 'string':
                obj = val;
                break;
        }
        const type = ColorLab.#detectSmart(obj);
        if (type !== input.format)
            return null;
        const result = ColorLab.#converter(obj, output.format);
        if (!result)
            return null;
        if (output.format === 'KEYWORD')
            return result;
        switch (output.structure) {
            case 'array': return Object.values(result);
            case 'object': return result;
            case 'string': return ColorLab.#simplify(result);
        }
    }
}
