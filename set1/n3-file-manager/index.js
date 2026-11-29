// Name: Dan Justin C. Ferrer
// Section: IV-BSIT-B
// Activity: N3 - File Manager with fs and path
// Date: November 26, 2026

const fs = require('fs');
const path = require('path');

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];

const filesFolder = path.join(__dirname, 'files');
const filePath = fileName ? path.join(filesFolder, fileName) : filesFolder;

if (command === 'create') {
    fs.writeFileSync(filePath, content);
    console.log(`File ${fileName} created successfully.`);
}

else if (command === 'read') {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(data);
    } catch (error) {
        console.log(`Error: File ${fileName} does not exist.`);
    }
}

else if (command === 'update') {
    fs.appendFileSync(filePath, content);
    console.log(`File ${fileName} updated successfully.`);
}

else if (command === 'delete') {
    try {
        fs.unlinkSync(filePath);
        console.log(`File ${fileName} deleted successfully.`);
    } catch (error) {
        console.log(`Error: File ${fileName} does not exist.`);
    }
}

else if (command === 'list') {
    const files = fs.readdirSync(filesFolder);

    files.forEach(file => {
        const fullPath = path.join(filesFolder, file);
        const fileName = path.basename(file);
        const extension = path.extname(file);
        const content = fs.readFileSync(fullPath, 'utf8');

        console.log(`Full Path: ${fullPath}`);
        console.log(`File Name: ${fileName}`);
        console.log(`Extension: ${extension}`);
        console.log(`Contents: ${content}`);
        console.log('--------------------');
    });
}

