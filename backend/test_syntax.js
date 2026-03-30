const fs = require('fs');
const path = require('path');

const dirsToTest = ['models', 'controllers', 'routes', 'middleware'];

let hasError = false;

dirsToTest.forEach(dir => {
    const fullPath = path.join(__dirname, dir);
    if (fs.existsSync(fullPath)) {
        const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.js'));
        files.forEach(file => {
            try {
                require(`./${dir}/${file}`);
            } catch (err) {
                console.error(`Syntax Error in ${dir}/${file}:`, err.message);
                hasError = true;
            }
        });
    }
});

if (hasError) {
    process.exit(1);
} else {
    console.log('All syntax checks passed!');
    process.exit(0);
}
