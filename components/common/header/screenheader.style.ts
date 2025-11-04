import { DimensionValue, ImageStyle } from "react-native";
import { COLORS, SIZES } from "../../../constants";
import { ScreenHeaderBtnStyles } from "../../../types";

const styles: ScreenHeaderBtnStyles = {
  btnContainer: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.small / 1.25,
    justifyContent: "center",
    alignItems: "center",
  },
  btnImg: (dimension: string): ImageStyle => ({
    width: dimension as DimensionValue,
    height: dimension as DimensionValue,
    borderRadius: SIZES.small / 1.25,
  }),
};

export default styles;
