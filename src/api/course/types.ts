export type Course = {
  find(arg0: (c: any) => boolean): unknown;
  id: number;
  name: string;
  description: string;
  beginDate: any;
  endDate: any;
  active: boolean;
};

export type Courses = {
  courses: Course;
};
