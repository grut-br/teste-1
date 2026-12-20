export type SiteContent = {
  identity: {
    name: string;
    description: string;
  };
  home: {
    title: string;
    description: string;
  };
  about?: {
    title: string;
    description: string;
  };
  services?: Array<{
    title: string;
    description: string;
  }>;
  contact?: {
    title: string;
    description: string;
  };
};
