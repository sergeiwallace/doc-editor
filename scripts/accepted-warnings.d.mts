export interface AcceptedWarning {
  message: string;
  claude: string;
  reason: string;
}

export declare const ACCEPTED_WARNINGS: AcceptedWarning[];

export declare function isAcceptedWarning(message: string, claudeVersion: string | undefined): boolean;
