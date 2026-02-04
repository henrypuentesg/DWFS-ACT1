// javascript
function analyzeFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const issues = [];
  const fileName = path.basename(file);

  if (/(\s|^)class\s*=/.test(content)) {
    issues.push('❌ Usa `class=` en lugar de `className`');
  }

  // Ignorar hooks, index.js y archivos de configuración
  const shouldHaveCSS = !fileName.includes('hook') &&
                        !fileName.includes('index') &&
                        !fileName.includes('Router') &&
                        /\.jsx?$/.test(file);

  const cssImports = content.match(/import\s+['"].*\.css['"]/g) || [];
  if (cssImports.length === 0 && shouldHaveCSS) {
    issues.push('⚠️ No tiene imports de CSS');
  }

  return { file, issues, cssImports };
}