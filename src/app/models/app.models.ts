export interface Department {
  id: number;
  name: string;
  description: string;
}

export interface Team {
  id: number;
  name: string;
  department?: Department;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  position: string;
  hireDate: string;
  department?: Department;
  team?: Team;
}

export interface LeaveRequest {
  id: number;
  employee?: Employee;
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  status: string;
  assignedTo?: Employee;
}
