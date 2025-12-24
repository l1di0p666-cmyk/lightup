export type SchoolConfig = {
  name: string;
  logo: React.FC<React.SVGProps<SVGSVGElement>>;
  contact: {
    address: string;
    phone: string;
    email: string;
  };
  about: {
    summary: string;
    values: {
      title: string;
      description: string;
    }[];
  };
};

export type LmsData = {
  schoolFee: number;
};
