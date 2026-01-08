# Notes

## Task 1

The intent of the current DB is to have a 1-Many relation between Users and Bookings and a 1-Many relation between Parcs and Bookings. The idea here makes sense from a modelling perspective however the bookings table lacks any constraints to leverage the benefits of a relational DB. The user and parc columns within the bookings table should be foreign keys to their intended tables.

The id field could be set to a UUID type explicitly (although the seed for parcs is a number the FK in bookings is a UUID so I am assuming that all id's should UUID) to leverage the native postgres type.

In combination with the above you can also make the id get auto gen'd to remove the PK control from the app entirely

Users name could be split into first and last names.

Parc could have an address column(s).

The booking date could use one of the native postgres date types.

Comments on the booking could be represented as a string array to better capture a list of comments through the booking lifecycle.

The current api doesn't support it however it seems like a fair assumption to make that people would want to lookup parcs by name so you could add an index here to speed up those queries if they will be used sufficiently. This could also extend to user queries by email etc.

## Task 2

Service oriented architecture aligned around business functions. Service are small units that are narrow in scope, individual teams will likely run multiple small services to provide a full business function.

Deployments and infrastructure paving are done using infrastructure as code and via CI/CD, manual intervention in prod is done as a last resort emergency situation.

Tests running continously within CI/CD on each PR and merge to main branches. Failures are notified to the correct channels.

A range of tests are incorporated at each stage of the SDLC, unit, integration and e2e. Unit tests should also embrace black box testing where possible to avoid excessive mocks as logic bugs are easy to hide there.

Parity between all environments as much as possible to reduce risk when releasing to production.

Config is externalised so one command should be able to pave and deploy all environments with just an env change.

A pull request and peer review process for visibility into changes.

Monitoring and observability are core tenants within a service so that the team knows of issues before customers notice and/or start reporting it. Metrics gathered here can be used for product viability decisions and SLO/SLI targets.

For TypeScript and Node specifically incorporating schemas into the trust boundaries of your service since TypeScript doesn't exist at runtime. Rather than doing basic checks a such as "typeof" or "<" a fully formed schema serves as both excellent requirements documentation and also leverages battle tested validation apis.

## Task 3

```bash
nvm install
nvm use
npm run test:client
```

or

```bash
docker compose exec eurocamp-api npm run test:client
```

I did a small move of some api models to a common libs/model package so I could share dto types for the v1 endpoints between the api and the client as well as moved the types to be based off of zod schemas. In production I would probably look to have the full api interface shared and then implemented by both the controller and the client but wanted to avoid extensive refactors.

Core client code within `libs/client/src/lib/client.ts`.
The tests for this client are within `libs/client/src/lib/client.spec.ts`.

Exponential backoff implemented for potentially recoverable errors.
