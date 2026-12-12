import axios from "axios";
import type { Person } from "../types/scheduler";

const API_URL = "http://127.0.0.1:8000";

export const getPeople = async (): Promise<Person[]> => {
  const response = await axios.get(`${API_URL}/people`);
  return response.data;
};

export const createPerson = async (
  person: Omit<Person, "id">
): Promise<Person> => {
  const response = await axios.post(
    `${API_URL}/people`,
    person
  );
  return response.data;
};

export const updatePerson = async (
  id: number,
  person: Omit<Person, "id">
): Promise<Person> => {
  const response = await axios.put(
    `${API_URL}/people/${id}`,
    person
  );
  return response.data;
};

export const deletePerson = async (
  id: number
): Promise<void> => {
  await axios.delete(`${API_URL}/people/${id}`);
};
