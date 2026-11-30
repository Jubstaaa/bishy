# @bishy/emails

React Email templates of the transactional and campaign e-mails Bishy sends through OneSignal, exported as static HTML whose dynamic values are OneSignal Liquid placeholders.

## Getting started

```sh
bun install
bun run --cwd packages/emails dev
```

The preview server of React Email opens on `http://localhost:3010` and shows every template with its `PreviewProps` (sample values, Turkish).

## Usage

```sh
bun run --cwd packages/emails build
```

writes `dist/<template>.html` and `dist/manifest.json`. The backend sends mail with `template_id` and `custom_data` (`EmailService.cs`), so each HTML file is uploaded once to a OneSignal e-mail template and the backend fills it with `custom_data`.

A template is one file in `src/emails/`, named in `kebab-case` because the file name is the template id in `manifest.json` and in the OneSignal upload, with a default component and a Zod `schema` export. The schema is the contract with the backend:

| Schema field            | Meaning                                    | In the HTML                                                                  |
| ----------------------- | ------------------------------------------ | ---------------------------------------------------------------------------- |
| `z.string()`            | A value the backend sends in `custom_data` | `{{ message.custom_data.<key> }}`                                            |
| `z.string().optional()` | A value the backend may leave out          | `{% if message.custom_data.<key> %}...{% else %}...{% endif %}`              |
| `z.enum([...])`         | A switch: language, payment method         | `{% if message.custom_data.<key> == '<value>' %}...{% else %}...{% endif %}` |

The last value of an enum is the fallback of the `else` branch, so `lang` is `['en', 'tr']` and any other language renders Turkish. The build renders the component once per combination of switch values and joins the results with Liquid. `dist/manifest.json` lists, per template, the `placeholders`, the `optionalPlaceholders` and the `selectors` with their values, which is what the backend has to send. Liquid syntax follows the [OneSignal documentation](https://documentation.onesignal.com/docs/en/personalization-api-custom-data).

Brand tokens (colors, fonts, logo, social links, CDN host) are in `src/brand.ts`; the shared pieces are `Layout` (frame, logo, social links, footer), `Notice` (icon, title, one time code, button, details) and `Announcement` (campaign body) in `src/components`.

## Development

```sh
bun run --cwd packages/emails lint
bun run --cwd packages/emails typecheck
bun run --cwd packages/emails test
```

The tests render every template, check that each declared placeholder appears, parse the output with `liquidjs` and resolve every language and method variant with sample data, failing on any tag left over. Images stay on the SendGrid image CDN the old templates used.

## License

MIT, see [LICENSE](../../LICENSE).
