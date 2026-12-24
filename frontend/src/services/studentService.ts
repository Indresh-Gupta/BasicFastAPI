import axios from "axios";
import type { DeleteResponse, Student, StudentInput } from "../types/student";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

export async function getStudents(): Promise<Student[]> {
  const response = await api.get<Student[]>("/students");
  return response.data;
}

export async function getStudentById(id: number): Promise<Student> {
  const response = await api.get<Student>(`/students/${id}`);
  return response.data;
}

export async function createStudent(data: StudentInput): Promise<Student> {
  const response = await api.post<Student>("/students", data);
  return response.data;
}

export async function updateStudent(id: number, data: StudentInput): Promise<Student> {
  const response = await api.put<Student>(`/students/${id}`, data);
  return response.data;
}

export async function deleteStudent(id: number): Promise<DeleteResponse> {
  const response = await api.delete<DeleteResponse>(`/students/${id}`);
  return response.data;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Cannot reach the server. Check that the backend is running.";
    }
    const detail = error.response.data?.detail;
    if (typeof detail === "string") {
      return detail;
    }
    if (error.response.status === 422) {
      return "Please check the form values.";
    }
  }
  return "Something went wrong.";
}