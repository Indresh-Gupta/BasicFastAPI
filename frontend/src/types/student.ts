export interface StudentInput {
  name: string;
  email: string;
  age: number;
  course: string;
}

export interface Student extends StudentInput {
  id: number;
}

export interface DeleteResponse {
  message: string;
}