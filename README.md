# BFF-React-Nodejs

A Backend-for-Frontend (BFF) architecture implementation pairing a **React** frontend with a **Node.js + TypeScript** runtime server.

## Project Structure
- `node-runtime/` — Node.js + TypeScript BFF server (`index.ts`, Webpack configs, `tsconfig.json`)
- `react-app/` — React frontend application (ESLint configured)

## Getting Started

### 1. BFF Server (`node-runtime`)
```bash
cd node-runtime
npm install
npm run build
npm start
```

### 2. Frontend (`react-app`)
```bash
cd react-app
npm install
npm run dev
```

## Notes
- Uses the BFF pattern to decouple frontend UI needs from backend services and centralize API aggregation.
