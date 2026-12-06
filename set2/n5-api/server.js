
const http = require('http');

let students = [
    { id: 1, name: 'Juan Cruz', course: 'BSIT' },
    { id: 2, name: 'Maria Santos', course: 'BSCS' },
    { id: 3, name: 'Pedro Reyes', course: 'BSIT' }
];

function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });
    });
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost:8000');
    const parts = url.pathname.split('/').filter(Boolean);
    const id = Number(parts[2]);

    if (parts[0] !== 'api' || parts[1] !== 'students' ||
        parts.length > 3 || (parts.length === 3 && (!Number.isInteger(id) || id < 1))) {
        return sendJSON(res, 404, { message: 'Page not found' });
    }

    if (req.method === 'GET' && parts.length === 2) {
        return sendJSON(res, 200, students);
    }

    if (req.method === 'GET' && parts.length === 3) {
        const student = students.find(student => student.id === id);

        if (!student) {
            return sendJSON(res, 404, { message: 'Student not found' });
        }

        return sendJSON(res, 200, student);
    }

    if (req.method === 'POST' && parts.length === 2) {
        try {
            const data = await getRequestBody(req);
            const newStudent = {
                id: Math.max(0, ...students.map(student => student.id)) + 1,
                ...data
            };

            students.push(newStudent);

            return sendJSON(res, 201, newStudent);
        } catch (error) {
            return sendJSON(res, 400, { message: 'Invalid JSON' });
        }
    }

    if (req.method === 'PUT' && parts.length === 3) {
        const index = students.findIndex(student => student.id === id);

        if (index === -1) {
            return sendJSON(res, 404, { message: 'Student not found' });
        }

        try {
            const data = await getRequestBody(req);
            students[index] = {
                ...students[index],
                ...data,
                id: students[index].id
            };

            return sendJSON(res, 200, students[index]);
        } catch (error) {
            return sendJSON(res, 400, { message: 'Invalid JSON' });
        }
    }

    if (req.method === 'DELETE' && parts.length === 3) {
        const index = students.findIndex(student => student.id === id);

        if (index === -1) {
            return sendJSON(res, 404, { message: 'Student not found' });
        }

        const deletedStudent = students.splice(index, 1)[0];

        return sendJSON(res, 200, deletedStudent);
    }

    return sendJSON(res, 404, { message: 'Page not found' });
});

server.listen(8000, () => {
    console.log('API server is running at http://localhost:8000');
});