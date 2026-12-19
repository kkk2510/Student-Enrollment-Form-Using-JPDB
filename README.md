--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Student Enrollment Form Using JPDB
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
A web-based Student Enrollment Form built with **JsonPowerDB (JPDB)** as the micro project for the *Introduction to JsonPowerDB – V2.0* course (login2explore).

## Table of Contents

1. [Description](#description)
2. [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
3. [Illustrations](#illustrations)
4. [Scope of Functionalities](#scope-of-functionalities)
5. [Examples of Use](#examples-of-use)
6. [Project Status](#project-status)
7. [Sources](#sources)
8. [Other Information](#other-information)
9. [Release History](#release-history)

## Description

The form stores and retrieves student records directly from **JsonPowerDB** without any custom backend.

**Database details**

| Item | Value |
|------|-------|
| Database | `SCHOOL` |
| Relation (table) | `Student-Table` |
| Primary key | `Roll-No` (stored as `id`) |

**Form fields**

- Roll-No (Primary Key)
- Full-Name
- Class
- Birth-Date
- Address
- Enrollment-Date

**How it works**

1. On page load, only the **Roll-No** field is enabled; all other fields and the Save / Update / Reset buttons are disabled.
2. When a Roll-No is entered, the app calls JPDB (`GET_BY_KEY`):
   - **Record not found** → the remaining fields are enabled and the **Save** button is activated so a new student can be enrolled.
   - **Record found** → the form is filled with the existing data, Roll-No is locked, and the **Update** button is activated.
3. **Save** validates all fields and inserts a new record (`PUT`).
4. **Update** validates all fields and updates the existing record (`UPDATE` using the saved `rec_no`).
5. **Reset** clears the form and returns it to its initial state.

**Tech stack**

- HTML5, Bootstrap 4.6, jQuery 3.6
- JavaScript
- JsonPowerDB (`jpdb-commons.js`, REST API)

**Project structure**

```
├── index.html   # Form UI
├── index.js     # JPDB integration and form logic
└── README.md
```

## Benefits of using JsonPowerDB

- **No backend code needed** – the frontend talks to the database directly through simple REST API calls.
- **Schema-free JSON storage** – records are stored as JSON documents, so fields can be added or changed easily.
- **Very fast** – built on in-memory indexing, giving high-speed reads and writes.
- **Simple API** – ready-made helpers (`createPUTRequest`, `createGET_BY_KEYRequest`, `createUPDATERecordRequest`) make CRUD operations short and easy.
- **Multi-model support** – supports JSON documents, key-value, RDBMS-style and geospatial data in one database.
- **Lightweight and easy to set up** – works with plain HTML/JS, which makes it great for quick prototypes and learning projects.
- **Scalable and cost-effective** – low resource requirements compared to traditional database stacks.

## Illustrations

Add your screenshots to an `images/` folder in the repository and update the file names below.

| Screen | Screenshot |
|--------|------------|
| Initial form (only Roll-No enabled) | ![Initial form](images/initial-form.png) |
| New student (Save enabled) | ![New student](images/new-student.png) |
| Existing student (Update enabled) | ![Existing student](images/existing-student.png) |

## Scope of Functionalities

- Enter a Roll-No (primary key) to check whether a student already exists in the database.
- **Save** – enroll a new student record in `SCHOOL` / `Student-Table`.
- **Update** – edit the details of an existing student (Roll-No cannot be changed).
- **Reset** – clear the form and return to the initial state.
- **Validation** – every field is required; an alert is shown for any missing value and focus moves to that field.
- **Smart enabling/disabling** of fields and buttons so the user can only perform valid actions.

**Out of scope (for now):** deleting records, searching by name or class, and listing all students.

## Examples of Use

**1. Enroll a new student**

1. Open `index.html` and enter Roll-No `101`.
2. Since the record does not exist, the other fields are enabled.
3. Fill in Full-Name, Class, Birth-Date, Address and Enrollment-Date.
4. Click **Save**. The record is stored and the form resets.

**2. Update an existing student**

1. Enter Roll-No `101` again.
2. The saved details are loaded into the form and Roll-No is locked.
3. Change any field (for example, Address) and click **Update**.

**3. Start over**

- Click **Reset** at any time to clear the form and enter a different Roll-No.

## Project Status

**Completed (v1.0.0)** – Save, Update and Reset work with JsonPowerDB.

Possible future improvements:

- Delete a student record
- Show a success or error message after Save / Update
- Search and list all students
- Move the connection token out of the source code

## Sources

- JsonPowerDB and the *Introduction to JsonPowerDB – V2.0* course – [login2explore.com](https://login2explore.com)
- Bootstrap 4.6 – [getbootstrap.com](https://getbootstrap.com)
- jQuery 3.6 – [jquery.com](https://jquery.com)

## Other Information

- A valid JsonPowerDB **connection token** is required in `index.js` (`connToken`).
- The database `SCHOOL` and relation `Student-Table` are created automatically on the first save.
- An internet connection is needed to load Bootstrap, jQuery and the JsonPowerDB scripts.
- **Run locally:** clone the repository, open `index.html` in a browser, enter a Roll-No and start using the form.
- **Author:** Krishnakant Kag

## Release History

| Version | Date | Description |
|---------|------|-------------|
| v1.0.0 | December 2026 | Initial release: Student Enrollment Form with Save, Update and Reset functionality using JsonPowerDB. |


##
-----------------------------------------------------------------------------------------------------------------------------|
## Additional Information About Project
-----------------------------------------------------------------------------------------------------------------------------|

## Table of Contents

1. [Description](#description)
2. [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
3. [Illustrations](#illustrations)
4. [Scope of Functionalities](#scope-of-functionalities)
5. [Examples of Use](#examples-of-use)
6. [Project Status](#project-status)
7. [Sources](#sources)
8. [Other Information](#other-information)
9. [Release History](#release-history)

## Description

The form stores and retrieves student records directly from **JsonPowerDB** without any custom backend.

**Database details**

| Item | Value |
|------|-------|
| Database | `SCHOOL` |
| Relation (table) | `Student-Table` |
| Primary key | `Roll-No` (stored as `id`) |

**Form fields**

- Roll-No (Primary Key)
- Full-Name
- Class
- Birth-Date
- Address
- Enrollment-Date

**How it works**

1. On page load, only the **Roll-No** field is enabled; all other fields and the Save / Update / Reset buttons are disabled.
2. When a Roll-No is entered, the app calls JPDB (`GET_BY_KEY`):
   - **Record not found** → the remaining fields are enabled and the **Save** button is activated so a new student can be enrolled.
   - **Record found** → the form is filled with the existing data, Roll-No is locked, and the **Update** button is activated.
3. **Save** validates all fields and inserts a new record (`PUT`).
4. **Update** validates all fields and updates the existing record (`UPDATE` using the saved `rec_no`).
5. **Reset** clears the form and returns it to its initial state.

**Tech stack**

- HTML5, Bootstrap 4.6, jQuery 3.6
- JavaScript
- JsonPowerDB (`jpdb-commons.js`, REST API)

**Project structure**

```
├── index.html   # Form UI
├── index.js     # JPDB integration and form logic
└── README.md
```

## Benefits of using JsonPowerDB

- **No backend code needed** – the frontend talks to the database directly through simple REST API calls.
- **Schema-free JSON storage** – records are stored as JSON documents, so fields can be added or changed easily.
- **Very fast** – built on in-memory indexing, giving high-speed reads and writes.
- **Simple API** – ready-made helpers (`createPUTRequest`, `createGET_BY_KEYRequest`, `createUPDATERecordRequest`) make CRUD operations short and easy.
- **Multi-model support** – supports JSON documents, key-value, RDBMS-style and geospatial data in one database.
- **Lightweight and easy to set up** – works with plain HTML/JS, which makes it great for quick prototypes and learning projects.
- **Scalable and cost-effective** – low resource requirements compared to traditional database stacks.

## Illustrations

Add your screenshots to an `images/` folder in the repository and update the file names below.

| Screen | Screenshot |
|--------|------------|
| Initial form (only Roll-No enabled) | ![Initial form](images/initial-form.png) |
| New student (Save enabled) | ![New student](images/new-student.png) |
| Existing student (Update enabled) | ![Existing student](images/existing-student.png) |

## Scope of Functionalities

- Enter a Roll-No (primary key) to check whether a student already exists in the database.
- **Save** – enroll a new student record in `SCHOOL` / `Student-Table`.
- **Update** – edit the details of an existing student (Roll-No cannot be changed).
- **Reset** – clear the form and return to the initial state.
- **Validation** – every field is required; an alert is shown for any missing value and focus moves to that field.
- **Smart enabling/disabling** of fields and buttons so the user can only perform valid actions.

**Out of scope (for now):** deleting records, searching by name or class, and listing all students.

## Examples of Use

**1. Enroll a new student**

1. Open `index.html` and enter Roll-No `101`.
2. Since the record does not exist, the other fields are enabled.
3. Fill in Full-Name, Class, Birth-Date, Address and Enrollment-Date.
4. Click **Save**. The record is stored and the form resets.

**2. Update an existing student**

1. Enter Roll-No `101` again.
2. The saved details are loaded into the form and Roll-No is locked.
3. Change any field (for example, Address) and click **Update**.

**3. Start over**

- Click **Reset** at any time to clear the form and enter a different Roll-No.

## Project Status

**Completed (v1.0.0)** – Save, Update and Reset work with JsonPowerDB.

Possible future improvements:

- Delete a student record
- Show a success or error message after Save / Update
- Search and list all students
- Move the connection token out of the source code

## Sources

- JsonPowerDB and the *Introduction to JsonPowerDB – V2.0* course – [login2explore.com](https://login2explore.com)
- Bootstrap 4.6 – [getbootstrap.com](https://getbootstrap.com)
- jQuery 3.6 – [jquery.com](https://jquery.com)

## Other Information

- A valid JsonPowerDB **connection token** is required in `index.js` (`connToken`).
- The database `SCHOOL` and relation `Student-Table` are created automatically on the first save.
- An internet connection is needed to load Bootstrap, jQuery and the JsonPowerDB scripts.
- **Run locally:** clone the repository, open `index.html` in a browser, enter a Roll-No and start using the form.
- **Author:** Krishnakant Kag

## Release History

| Version | Date | Description |
|---------|------|-------------|
| v1.0.0 | December 2026 | Initial release: Student Enrollment Form with Save, Update and Reset functionality using JsonPowerDB. |



