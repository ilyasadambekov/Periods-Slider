type TimelineEvent = {
  id: number;
  year: number;
  text: string;
};

type TimelinePeriod = {
  id: number;
  from: number;
  to: number;
  category: string;
  events: TimelineEvent[];
};
