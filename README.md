# Homepage Project

## Description

This project is a simple, dynamic homepage built using [Eleventy](https://www.11ty.dev/).

## Features

- **Eleventy** for building the static site.
- **Prettier** for code formatting.
- Showcases useful tools for video downloading and log viewing.

## Installation

To get started with the project locally:

1. Clone this repository:
   ```bash
   git clone <your-repository-url>
   ```

2. Navigate into the project directory:
   ```bash
   cd homepage
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Development

To start the development server and view the homepage locally:

```bash
npm start
```

This will run Eleventy and open the homepage in your browser.

## Build

To build the project for production:

```bash
npm run build
```

This will generate a production-ready version of the site in the `prod/` directory.

## Scripts

- `npm start` — Start the local development server with live-reload.
- `npm run build` — Build the site for production.
- `npm run prestart` — Clean the `dist/` directory and run Prettier.
- `npm run prebuild` — Clean the `prod/` and `dist/` directories.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.