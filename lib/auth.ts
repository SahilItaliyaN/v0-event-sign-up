// Mock user data for authentication
export interface User {
  id: string
  email: string
  password: string
  firstName?: string
  lastName?: string
  role?: "customer" | "organizer"
}

// Mock database
const mockUsers: User[] = [
  {
    id: "1",
    email: "john@example.com",
    password: "password123",
    firstName: "John",
    lastName: "Doe",
    role: "customer",
  },
  {
    id: "2",
    email: "sarah@example.com",
    password: "password456",
    firstName: "Sarah",
    lastName: "Smith",
    role: "organizer",
  },
]

export const findUserByEmail = (email: string): User | undefined => {
  return mockUsers.find((user) => user.email.toLowerCase() === email.toLowerCase())
}

export const validatePassword = (email: string, password: string): boolean => {
  const user = findUserByEmail(email)
  return user ? user.password === password : false
}

export const createUser = (userData: Partial<User>): User => {
  const newUser: User = {
    id: Date.now().toString(),
    email: userData.email!,
    password: userData.password!,
    firstName: userData.firstName,
    lastName: userData.lastName,
    role: userData.role,
  }
  mockUsers.push(newUser)
  return newUser
}
