
import { FormatAnalysis } from './types';

export const FORMAT_ANALYSIS_DATA: FormatAnalysis[] = [
  {
    formatId: 'format1',
    name: 'Format 1: Standard Key-Value',
    sample: `URL: https://accounts.firefox.com
Username: rayenos123489@gmail.com
Password: rayenos_1234
Application: Browser/Logins/Firefox_4chlf0wj.default-release[c4280953].txt`,
    analysis: "The Python function's `url_username_format` detector and subsequent parsing logic correctly handle this multi-line key-value format. It iteratively finds records separated by delimiters or new 'URL:' lines.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?^Username: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format2',
    name: 'Format 2: SOFT/USER/PASS',
    sample: `SOFT: Opera Default (UNKNOWN VERSION)
URL: https://accounts.google.com/v3/signin/challenge/pwd
USER: rat.canal@gmail.com
PASS: Rat@1937284655`,
    analysis: "The Python function has a specific `detect_soft_url_format` method and parsing block for this format. It correctly identifies keywords like 'SOFT:', 'URL:', 'USER:', and 'PASS:'.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?(?:USER|Username): (?<username>.*?)$.*?(?:PASS|Password): (?<password>.*?)$`,
  },
  {
    formatId: 'format3',
    name: 'Format 3: Empty Values',
    sample: `URL: https://www.roblox.com/
Username: 
Password: 
Application: Browser/Logins/Edge_Default[962a2b2f].txt`,
    analysis: "This is a variation of Format 1. The Python code handles it because the regex and splitting logic will simply capture empty strings for 'Username' and 'Password', which is the correct behavior.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?^Username: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format4',
    name: 'Format 4: Bracketed Software',
    sample: `[SOFTWARE: MACOS]
URL: Auth
Login: creativity_rwanda
Password: `,
    analysis: "The Python function's generic multi-line parser can handle this. It looks for lines starting with 'URL:', 'Login:', and 'Password:' and isn't affected by the preceding '[SOFTWARE: MACOS]' line.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?^(?:Login|Username): (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format5',
    name: 'Format 5: Lowercase Keys',
    sample: `browser: Google Chrome
profile: Default
url: https://fiobit.com/login
login: hoperemera@gmail.com
password: ?`,
    analysis: "The Python code uses `re.IGNORECASE` and `.lower()` in many places, making it resilient to case variations. The generic key-value matching logic for 'url', 'login', 'password' would successfully parse this.",
    isHandled: true,
    regex: `^url: (?<url>.*?)$.*?^login: (?<username>.*?)$.*?^password: (?<password>.*?)$`,
  },
  {
    formatId: 'format6',
    name: 'Format 6: Alternate Keys (Soft)',
    sample: `Soft: Microsoft Edge (Default)
Login: reiza
Password: Ndt15112010,`,
    analysis: "The `soft_url_format` logic in the Python code specifically checks for 'Soft:' (case-insensitive) and the multiline parser handles 'Login:'. However, it lacks a URL. The current python code requires a URL to group credentials, so this might be missed.",
    isHandled: false,
    regex: `^Login: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format7',
    name: 'Format 7: Alternate Keys (Host)',
    sample: `Soft: Google Chrome (Default)
Host: https://accounts.google.com/signin/v2/challenge/pwd
Login: kejarimuarateweh@gmail.com
Password: Tukejaribarut`,
    analysis: "The Python function's generic multiline parser includes 'Host' as a pattern for URLs and 'Login' for usernames. This format would be correctly parsed.",
    isHandled: true,
    regex: `^Host: (?<url>.*?)$.*?^Login: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format8',
    name: 'Format 8: Bracketed Software with URL',
    sample: `[SOFTWARE: Chrome_Default]
URL: https://auth.wetransfer.com/
Login: mugishaalbert829@gmail.com
Password: 0787241149`,
    analysis: "Similar to Format 4, this is handled correctly. The parser identifies the 'URL', 'Login', and 'Password' keys, ignoring the unrelated software line.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?^Login: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format9',
    name: 'Format 9: SOFT/URL/Username',
    sample: `Soft: Google Chrome (Default)
URL: https://www.baixocidade.com.br/login.aspx
Username: kld1001@hotmail.com
Password: 27k02l68d`,
    analysis: "The `detect_soft_url_format` method in the Python code is designed to handle this exact structure, including the 'Username:' key as an alternative to 'USER:'.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?^Username: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
  {
    formatId: 'format10',
    name: 'Format 10: Browser Key, Empty Password',
    sample: `Browser: Edge
URL: https://connect.ubisoft.com/
Username: ahmetcan944a@gmail.com
Password: `,
    analysis: "The Python function's generic multiline parser looks for 'Application|Browser' and would correctly associate the browser. The 'URL', 'Username', and empty 'Password' fields are also handled correctly.",
    isHandled: true,
    regex: `^URL: (?<url>.*?)$.*?^Username: (?<username>.*?)$.*?^Password: (?<password>.*?)$`,
  },
];
