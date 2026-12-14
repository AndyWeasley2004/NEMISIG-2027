import { defineConfig } from 'astro/config';

// Demo deployment: https://andyweasley2004.github.io/NEMISIG-2027/
//
// To move to the official domain (2027.nemisig.net):
//   1. set site to 'https://2027.nemisig.net' and delete the `base` line
//   2. add a file public/CNAME containing: 2027.nemisig.net
export default defineConfig({
  site: 'https://andyweasley2004.github.io',
  base: '/NEMISIG-2027',
});
