import { DimensionValue, ViewStyle } from "react-native";
import { COLORS, FONT, SHADOWS, SIZES } from "../../../../constants";
import { JobData, PopularJobCardStyles } from "../../../../types";

const styles: PopularJobCardStyles = {
  container: (selectedJob: string | undefined, item: JobData): ViewStyle => ({
    width: 250,
    padding: SIZES.xLarge,
    backgroundColor: selectedJob === item.job_id ? COLORS.primary : COLORS.white,
    borderRadius: SIZES.medium,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: selectedJob === item.job_id ? COLORS.primary : COLORS.gray2,
    ...SHADOWS.medium,
    shadowColor: selectedJob === item.job_id ? COLORS.primary : COLORS.gray,
  }),
  logoContainer: (selectedJob: string | undefined, item: JobData): ViewStyle => ({
    width: 50,
    height: 50,
    backgroundColor: selectedJob === item.job_id ? COLORS.white : COLORS.lightWhite,
    borderRadius: SIZES.medium,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.gray2,
  }),
  logoImage: {
    width: "70%" as DimensionValue,
    height: "70%" as DimensionValue,
  },
  companyName: (selectedJob: string | undefined, item: JobData) => ({
    fontSize: SIZES.medium,
    fontFamily: FONT.regular,
    color: selectedJob === item.job_id ? COLORS.white : COLORS.gray,
    marginTop: SIZES.small / 1.5,
  }),
  infoContainer: {
    marginTop: SIZES.large,
  },
  jobName: (selectedJob: string | undefined, item: JobData) => ({
    fontSize: SIZES.large,
    fontFamily: FONT.medium,
    color: selectedJob === item.job_id ? COLORS.white : COLORS.secondary,
  }),
  infoWrapper: {
    flexDirection: "row" as const,
    marginTop: 5,
    justifyContent: "flex-start" as const,
    alignItems: "center" as const,
  },
  publisher: (selectedJob: string | undefined, item: JobData) => ({
    fontSize: SIZES.medium - 2,
    fontFamily: FONT.bold,
    color: selectedJob === item.job_id ? COLORS.white : COLORS.secondary,
  }),
  location: (selectedJob: string | undefined, item: JobData) => ({
    fontSize: SIZES.medium - 2,
    fontFamily: FONT.regular,
    color: selectedJob === item.job_id ? COLORS.lightWhite : COLORS.gray,
  }),
};

export default styles;
