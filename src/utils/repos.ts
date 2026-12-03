export interface RepoPreset {
  id: string;
  name: string;
  owner: string;
  repoName: string;
  url: string;
  language: string;
  testFramework: string;
  buildSystem: string;
  adapterStatus: 'Configured (Pending Verification)' | 'Implemented & Verified';
  verifiedCapabilities: string[];
}

export const REPO_PRESETS: RepoPreset[] = [
  {
    id: 'colinhacks/zod',
    name: 'Zod',
    owner: 'colinhacks',
    repoName: 'zod',
    url: 'https://github.com/colinhacks/zod',
    language: 'TypeScript',
    testFramework: 'Vitest',
    buildSystem: 'pnpm',
    adapterStatus: 'Configured (Pending Verification)',
    verifiedCapabilities: [
      'No verified runtime results recorded in this static site yet',
      'Configured target: TypeScript / Vitest / pnpm',
    ],
  },
  {
    id: 'pallets/click',
    name: 'Click',
    owner: 'pallets',
    repoName: 'click',
    url: 'https://github.com/pallets/click',
    language: 'Python',
    testFramework: 'pytest',
    buildSystem: 'Python',
    adapterStatus: 'Configured (Pending Verification)',
    verifiedCapabilities: [
      'No verified runtime results recorded in this static site yet',
      'Configured target: Python / pytest',
    ],
  },
  {
    id: 'open-source-parsers/jsoncpp',
    name: 'JsonCpp',
    owner: 'open-source-parsers',
    repoName: 'jsoncpp',
    url: 'https://github.com/open-source-parsers/jsoncpp',
    language: 'C++',
    testFramework: 'CTest',
    buildSystem: 'CMake',
    adapterStatus: 'Configured (Pending Verification)',
    verifiedCapabilities: [
      'No verified runtime results recorded in this static site yet',
      'Configured target: C++ / CMake / CTest',
    ],
  },
];
