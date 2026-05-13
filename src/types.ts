export type EventListItem = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  city: string;
  isVipOnly: boolean;
};

export type EventDetails = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  isVipOnly: boolean;
  hero: {
    image?: string;
    cta?: string;
  };
  location: {
    city: string;
    venue: string;
    address: string;
  };
  organizer: {
    id: string;
    name: string;
    image?: string;
  };
  registration: {
    openDate: string;
    closeDate: string;
    fee: number;
    earlyBirdDiscount: number;
  };
  layout: {
    components: LayoutComponent[];
  };
};

export type LayoutComponent = {
  id: string;
  type: string;
  data: Record<string, any>;
  components: LayoutComponent[];
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  username: string;
  isVip: boolean;
  role: string;
};

export type AuthUser = {
  username: string;
  isVip: boolean;
  role: string;
};