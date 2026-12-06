
# N5 - Students API

## Endpoints

### 1. GET /api/students
Returns all students.

### 2. GET /api/students/:id
Returns one student based on the ID.
Returns 404 if the student does not exist.

### 3. POST /api/students
Adds a new student using JSON data.
Returns the new student with status 201.

### 4. PUT /api/students/:id
Updates an existing student based on the ID.

### 5. DELETE /api/students/:id
Removes a student based on the ID.