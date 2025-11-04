const COLORS = {
  primary: "#0066FF",        // Premium Blue
  secondary: "#1a1a1a",      // Dark Black
  tertiary: "#4D94FF",       // Light Blue
  
  accent: "#0052CC",         // Deep Blue
  highlight: "#CCE5FF",      // Very Light Blue

  gray: "#666666",
  gray2: "#999999",

  white: "#FFFFFF",
  lightWhite: "#F8F9FA",
  black: "#000000",
  darkGray: "#2C2C2C",
};

const FONT = {
  regular: "DMRegular",
  medium: "DMMedium",
  bold: "DMBold",
};

const SIZES = {
  xSmall: 10,
  small: 12,
  medium: 16,
  large: 20,
  xLarge: 24,
  xxLarge: 32,
};

const SHADOWS = {
  small: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5.84,
    elevation: 5,
  },
};

export { COLORS, FONT, SHADOWS, SIZES };

