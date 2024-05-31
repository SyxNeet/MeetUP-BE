// ----------------------------------------------------------------------

export type ITourFilterValue = string | string[] | Date | ITourGuide[] | null;

export type ITourFilters = {
  tourGuides: ITourGuide[];
  destination: string[];
  services: string[];
  startDate: Date | null;
  endDate: Date | null;
};

// ----------------------------------------------------------------------

export type ITourGuide = {
  id: string;
  name: string;
  avatarUrl: string;
  phoneNumber: string;
};

export type ITourBooker = {
  id: string;
  name: string;
  avatarUrl: string;
  guests: number;
};

export type ITourPrice = {
  id?: string | null;
  name: string;
  price: number;
  children: ITourChildren[];
};

export type ITourChildren = {
  number: number;
  price: number;
};

export type ITourInfoOther = {
  what_should_i_bring: string[];
  do_not_bring: string[];
  not_matching: string[];
  knowledge_needs_to_be_equipped: string[];
};

export type ITourItem = {
  id: string;
  name: string;
  description: string;
  content: string;
  highlight: string[]
  prices: ITourPrice[]
  extra_service: Object[]
  max_client: number
  min_client: number
  numberOfDays: number
  numberOfNights: number
  accept_cancel: boolean
  cancel_before_day: number
  destination: string[]
  location_go: string[]
  travel_type: object[]
  images: object[]
  langs: object[]
  utilitiesIncluded: string[]
  exclusionUtility: string[]
  startDay: string[]
  startDayRelay: string[]
  schedules: object[]
  tour_style: string
  QandA: object[]
  infoOther: ITourInfoOther
  status: boolean
  shortVideo: object[]
  vendorId: string
  trip_advisor_url: string
  google_map_url: string
};

export type ITourTableFilters = {
  stock: string[];
  publish: string[];
  limit: number,
  page: number,
  vendorId?: string,
};
