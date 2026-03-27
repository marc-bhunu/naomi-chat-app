import { SVGProps } from "react";
export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type Category =
    | "ADMISSIONS"
    | "PROGRAMMES"
    | "FEES"
    | "ACADEMIC_CALENDAR"
    | "LIBRARY_SERVICES"
    | "ICT_SUPPORT"
    | "GENERAL_ENQUIRES";

export type UserLoginProps = {
  email: string;
  password: string;
};

export type UserRegisterProps = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: "ADMIN";
};

export type VerifyEmailProps = {
  otp: string;
};

interface User {
  firstName?: string;
  lastName?: string;
  email: string;
  role: string;
  enabled: boolean;
  profile: boolean
}
export type RegisterResponseType = {
  token: string;
  refreshToken: string;
  tokenExpiry: string;
  user: User
};

export type EmailVerificationCodeType = {
  email: string;
  verificationCode: string;
};

export type EmailVerificationResponseType = {
  email: string;
  verified: boolean;
  message: string;
};

export type ErrorResponseType = {
  status: number;
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
};

export type ResendEmailVerificationRequest = {
  email: string;
};

export type ResendEmailVerificationResponse = {
  email: string;
  verified: boolean;
  message: string;
};

export type ForgotPasswordProps = {
  email: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ForgotPasswordResponse = {
  message: string;
};

export type ResetPasswordProps = {
  password: string;
  token?: string;
};

export type ResetPasswordResponse = {
  message: string;
};
export type UserState = {
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  enabled?: boolean;
};

export type UserDecodedState = {
  email: string;
};
export type RefreshTokenResponse = {
  token: string;
};


export interface CreateKnowledgeBaseQuestionRequest {
  category: Category;
  keywords: string;
  question: string;
  response: string;
}

export interface KnowledgeBaseQuestionResponse {
  id: string;
  category: Category;
  keywords: string;
  question: string;
  response: string;
}

export interface  FaqPageResponse {
  content: KnowledgeBaseQuestionResponse[];
  first: boolean;
  last: boolean;
  number: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export type SenderType = "USER" | "BOT";

export interface ChatMessageResponse {
  sender: SenderType;
  content: string;
}

export interface CreateChatMessageRequest {
  sender: SenderType;
  content: string;
}

export interface ChatSessionResponse {
  sessionId: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessageResponse[];
}







