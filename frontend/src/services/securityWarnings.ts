import type { CallProtectionSnapshot, WarningCode } from '../types/security'

interface WarningDetails {
  title: string
  message: string
  tone: 'caution' | 'high'
}

export const warningDetails: Record<WarningCode, WarningDetails> = {
  synthetic_voice: {
    title: 'Possible synthetic voice detected',
    message: "The caller's voice shows characteristics associated with AI-generated speech. Verify their identity independently.",
    tone: 'caution',
  },
  sensitive_information: {
    title: 'Sensitive information requested',
    message: 'The caller may be requesting confidential banking information. Do not share your OTP, PIN or password.',
    tone: 'caution',
  },
  urgent_transfer: {
    title: 'Suspicious financial request',
    message: 'The caller appears to be pressuring you to transfer money. Pause and verify the request independently.',
    tone: 'caution',
  },
  account_threat: {
    title: 'Potential impersonation attempt',
    message: 'The caller is using account-related threats to create urgency. Contact the organization through its official support channels.',
    tone: 'caution',
  },
  remote_access: {
    title: 'Remote access request detected',
    message: 'Be cautious about installing applications that allow another person to control your device.',
    tone: 'caution',
  },
  multiple_risks: {
    title: 'High-risk conversation detected',
    message: 'Multiple warning signs have been identified, including possible synthetic speech and suspicious requests. Consider ending the call and verifying the caller independently.',
    tone: 'high',
  },
}

export const unavailableProtection: CallProtectionSnapshot = {
  waitingForSpeech: false,
  voice: null,
  scam: null,
  warnings: [],
}
