export const FONT_SIZES = {
  XXXS: 8,
  XXS: 10,
  XS: 12,
  S: 14,
  M: 16,
  L: 18,
  XL: 20,
  MOBILE_XXL: 22,
  XXL: 24,
  MOBILE_XXXL: 26,
  XXXL: 28,
  HEADING_XL: 30,
  HEADING_XXL: 32,
  HEADING_3XL: 36,
  HEADING_4XL: 40,
  HEADLINE: 42,
  HEADLINE_2: 44,
  HEADLINE_3: 46,
  HEADLINE_4: 48,
  HEADLINE_5: 50,
  HEADLINE_6: 52,
  HEADLINE_7: 54,
  HEADLINE_8: 56,
  HEADLINE_9: 58,
};

interface MyTextProps {
  fontWeight:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
}

interface MyTextProps {
  fontWeight:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
}

export const FONT_WEIGHTS: Record<string, MyTextProps['fontWeight']> = {
  THIN: '100',
  EXTRA_LIGHT: '200',
  LIGHT: '300',
  REGULAR: '400',
  MEDIUM: '500',
  SEMI_BOLD: '600',
  BOLD: '700',
  EXTRA_BOLD: '800',
  BLACK: '900',
  NORMAL: 'normal', // Support for normal
};

export const FONT_FAMILIES = {
  PLUS_JAKARTA_SANS_REGULAR: 'PlusJakartaSansRegular',
  PLUS_JAKARTA_SANS_MEDIUM: 'PlusJakartaSansMedium',
  PLUS_JAKARTA_SANS_SEMI_BOLD: 'PlusJakartaSansSemiBold',
  PLUS_JAKARTA_SANS_BOLD: 'PlusJakartaSansBold',
  PLUS_JAKARTA_SANS_EXTRA_BOLD: 'PlusJakartaSansExtraBold',
  PLUS_JAKARTA_SANS_EXTRA_LIGHT: 'PlusJakartaSansExtraLight',
  PLUS_JAKARTA_SANS_LIGHT: 'PlusJakartaSansLight',

  PLUS_JAKARTA_SANS_BOLD_ITALIC: 'PlusJakartaSansBoldItalic',
  PLUS_JAKARTA_SANS_EXTRA_BOLD_ITALIC: 'PlusJakartaSansExtraBoldItalic',
  PLUS_JAKARTA_SANS_EXTRA_LIGHT_ITALIC: 'PlusJakartaSansExtraLightItalic',
  PLUS_JAKARTA_SANS_ITALIC: 'PlusJakartaSansItalic',
  PLUS_JAKARTA_SANS_LIGHT_ITALIC: 'PlusJakartaSansLightItalic',
  PLUS_JAKARTA_SANS_MEDIUM_ITALIC: 'PlusJakartaSansMediumItalic',
  PLUS_JAKARTA_SANS_SEMI_BOLD_ITALIC: 'PlusJakartaSansSemiBoldItalic',
  PLUS_JAKARTA_SANS_BOLD_ALT: "Plus Jakarta Sans"
};

