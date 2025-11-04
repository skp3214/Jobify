import { DimensionValue, ImageSourcePropType, ImageStyle, ViewStyle } from 'react-native';

// Screen Header Button Props
export interface ScreenHeaderBtnProps {
  iconUrl: ImageSourcePropType;
  dimension: string;
  handlePress: () => void;
}

// Screen Header Button Styles
export interface ScreenHeaderBtnStyles {
  btnContainer: ViewStyle;
  btnImg: (dimension: string) => ImageStyle;
}

// Font Names
export type FontName = 'DMBold' | 'DMMedium' | 'DMRegular';

// Fonts Object Type
export type FontsType = Record<FontName, number>;

// API Fetch Types
export interface UseFetchParams {
  endpoint: string;
  query: Record<string, string | number>;
}

export interface UseFetchReturn<T> {
  data: T[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

// Job Details Component Props
export interface JobCompanyProps {
  companyLogo: string;
  jobTitle: string;
  companyName: string;
  location: string;
}

export interface JobAboutProps {
  info: string;
}

export interface JobSpecificsProps {
  title: string;
  points: string[];
}

export interface JobFooterProps {
  url: string;
}

export interface JobTabsProps {
  tabs: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export interface TabButtonProps {
  name: string;
  activeTab: string;
  onHandleSearchType: () => void;
}

// Job Tabs Styles
export interface JobTabsStyles {
  container: ViewStyle;
  btn: (name: string, activeTab: string) => ViewStyle;
  btnText: (name: string, activeTab: string) => {
    fontFamily: string;
    fontSize: number;
    color: string;
  };
}

// Job Data Interface
export interface JobData {
  job_id: string;
  employer_logo: string;
  job_title: string;
  job_employment_type: string;
  employer_name?: string;
  job_country?: string;
  job_description?: string;
  job_highlights?: {
    Qualifications?: string[];
    Responsibilities?: string[];
  };
  job_google_link?: string;
}

// Job Card Props
export interface NearbyJobCardProps {
  job: JobData;
  handleNavigate: () => void;
}

export interface PopularJobCardProps {
  item: JobData;
  selectedJob?: string;
  handleCardPress: (item: JobData) => void;
}

// Search Pagination Direction
export type PaginationDirection = 'left' | 'right';

// Welcome Component Props
export interface WelcomeProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  handleClick: () => void;
}

// Welcome Styles
export interface WelcomeStyles {
  container: ViewStyle;
  userName: {
    fontFamily: string;
    fontSize: number;
    color: string;
  };
  welcomeMessage: {
    fontFamily: string;
    fontSize: number;
    color: string;
    marginTop: number;
  };
  searchContainer: ViewStyle;
  searchWrapper: ViewStyle;
  searchInput: {
    fontFamily: string;
    width: DimensionValue;
    height: DimensionValue;
    paddingHorizontal: number;
  };
  searchBtn: ViewStyle;
  searchBtnImage: ImageStyle;
  tabsContainer: ViewStyle;
  tab: (activeJobType: string, item: string) => ViewStyle;
  tabText: (activeJobType: string, item: string) => {
    fontFamily: string;
    color: string;
  };
}

// Popular Job Card Styles
export interface PopularJobCardStyles {
  container: (selectedJob: string | undefined, item: JobData) => ViewStyle;
  logoContainer: (selectedJob: string | undefined, item: JobData) => ViewStyle;
  logoImage: ImageStyle;
  companyName: (selectedJob: string | undefined, item: JobData) => {
    fontSize: number;
    fontFamily: string;
    color: string;
    marginTop: number;
  };
  infoContainer: ViewStyle;
  jobName: (selectedJob: string | undefined, item: JobData) => {
    fontSize: number;
    fontFamily: string;
    color: string;
  };
  infoWrapper: ViewStyle;
  publisher: (selectedJob: string | undefined, item: JobData) => {
    fontSize: number;
    fontFamily: string;
    color: string;
  };
  location: (selectedJob: string | undefined, item: JobData) => {
    fontSize: number;
    fontFamily: string;
    color: string;
  };
}
