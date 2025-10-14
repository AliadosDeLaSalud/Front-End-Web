export const AppColors = {
  white: '#FFFFFF',
  pastelOrange: '#FFCD90',
  warmGray: '#D3C6BE',
  turquoise: '#2FCCC5',
  lightBlue: '#43ADD4',
  aquaGreen: '#20C0C0',
  softBlue: '#6D96E8',
  lilac: '#D194DA',
  pinkStrong: '#DA8DB7',
  pinkLight: '#F7C2D2',
} as const;

export const AppGradients = {
  primary: `linear-gradient(135deg, ${AppColors.turquoise} 0%, ${AppColors.lightBlue} 100%)`,
  secondary: `linear-gradient(135deg, ${AppColors.lilac} 0%, ${AppColors.pinkStrong} 100%)`,
  accent: `linear-gradient(135deg, ${AppColors.aquaGreen} 0%, ${AppColors.softBlue} 100%)`,
  warm: `linear-gradient(135deg, ${AppColors.pastelOrange} 0%, ${AppColors.warmGray} 100%)`,
} as const;
