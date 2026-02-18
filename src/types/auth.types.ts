export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignupPayload extends AuthCredentials {
  redirectTo?: string;
}

export interface OnboardingPayload {
  userId: string;
  username: string;
  fullName?: string;
  bio?: string;
  website?: string;
  githubUsername?: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
}
