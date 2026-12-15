# temp-redocly-poc

Redocly POC for the ORCID API documentation (doc revamp project). It holds the same
content as the other two POCs, so the platforms can be compared side by side:

| POC | Repo |
| --- | --- |
| GitBook | [cryptalith/temp-gitbook-poc](https://github.com/cryptalith/temp-gitbook-poc) |
| ReadMe | [cryptalith/temp-readme-poc](https://github.com/cryptalith/temp-readme-poc) |
| Redocly | this repo |

Redocly's GitHub app syncs this repo with a Redocly project. A push to `main`
publishes the site, a pull request gets a preview build, and edits made in Redocly's
web editor come back here as commits on a branch and a pull request.

## What's here

| Path | What it is |
| --- | --- |
| `openapi/orcid-member-api.json` | The ORCID Member API v3.0 spec (employment section), byte-for-byte the same file as in the GitBook and ReadMe POCs. Redocly renders it as the API reference, with Try it. |
| `index.md` | Get started with the ORCID Member API. |
| `guides/add-employment.md` | Add an employment, step by step, with an embedded Try it console and a code sample generated from the spec. |
| `sidebars.yaml` | The left navigation. |
| `redocly.yaml` | Project config: the API, navbar, Try it and code-sample languages, lint rules. |

## Work on it locally

```sh
npx @redocly/cli lint          # validate the OpenAPI file
npx @redocly/cli check-config  # validate redocly.yaml
```
