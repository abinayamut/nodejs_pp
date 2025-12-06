# GitHub Copilot Instructions

## Project Overview
This is a Node.js learning/practice project for fullstack development classes. The codebase contains basic Node.js examples and exercises.

## Project Structure
- `nodep1.js` - HTTP server examples using Node.js core modules
- `package.json` - CommonJS project configuration (no external dependencies)
- `f1.txt` - Data/text file for file I/O exercises

## Development Environment
- **Runtime**: Node.js (JavaSE-21 LTS terminal suggests Java is also in use)
- **Module System**: CommonJS (`require`/`module.exports` syntax, not ES6 imports)
- **Package Manager**: npm (default)

## Code Conventions

### Server Implementation Pattern
When creating HTTP servers, follow the pattern in `nodep1.js`:
```javascript
const h1 = require('http')
const s1 = h1.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'})
    res.end('response message')
}).listen(PORT)
console.log("Server is Running...")
```

### Variable Naming
- Use short, abbreviated names (e.g., `h1` for http module, `s1` for server)
- This is a learning context where brevity is prioritized

### Module Loading
- Always use `require()` for importing modules (CommonJS)
- Do NOT use ES6 `import` statements - this project is explicitly configured as CommonJS

## Running Code
- Start the HTTP server: `node nodep1.js`
- Default server runs on port 8081
- No build step required - execute JavaScript files directly with Node.js

## Key Points for AI Agents
1. This is educational code - keep examples simple and focused on demonstrating concepts
2. No testing framework is configured - validation is manual via browser/curl
3. No external dependencies installed - use Node.js built-in modules only
4. Windows environment - use Windows-compatible paths and commands when needed
