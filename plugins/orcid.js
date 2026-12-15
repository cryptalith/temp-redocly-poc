// Redocly plugin for the ORCID docs POC.
//
// ORCID's /oauth/token endpoint sends no CORS headers, so the browser blocks
// Try it's code-for-token exchange when it goes straight to sandbox.orcid.org.
// API calls already go through Redocly's built-in CORS proxy (/_api/cors/);
// the token exchange doesn't. This decorator points the OAuth tokenUrl at the
// same proxy, at build time only, so openapi/orcid-member-api.json stays
// identical to the one in the GitBook and ReadMe POCs.

const PROXY = 'https://orcid-docs.redocly.app/_api/cors/';

function proxyTokenUrl() {
  return {
    SecurityScheme: {
      leave(scheme) {
        for (const flow of Object.values(scheme.flows || {})) {
          for (const key of ['tokenUrl', 'refreshUrl']) {
            if (flow[key] && !flow[key].startsWith(PROXY)) {
              flow[key] = PROXY + flow[key];
            }
          }
        }
      },
    },
  };
}

module.exports = function orcidPlugin() {
  return {
    id: 'orcid',
    decorators: {
      oas3: {
        'proxy-token-url': proxyTokenUrl,
      },
    },
  };
};
