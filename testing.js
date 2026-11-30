import fs from 'node:fs'

let input;
fs.readFile('/src/test.html', 'utf8', (err,data) => {
    if (err) {
        console.error(err);
        return;
    }
    input = data
});
