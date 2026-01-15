MiniDB: In-Memory SQL Engine
MiniDB is a lightweight, in-memory SQL database engine built from scratch using Node.js. It features a custom tokenizer, a command parser, and an execution engine that supports basic SQL operations like creating tables, inserting data with constraint validation, and querying results.

Features
SQL Tokenizer: Handles string normalization (including smart quotes) and breaks commands into digestible tokens.

Schema Enforcement: Supports PRIMARY KEY and UNIQUE constraints during data insertion.

Interactive CLI: Uses a Read-Line interface to provide a real-time database terminal experience.

Data Visualization: Automatically formats query results into clean tables using console.table.

 Architecture
The project is divided into four main layers:

Storage (db): A centralized JavaScript object that holds all table schemas, rows, and indexes.

Tokenizer: Processes raw strings into a standardized array of tokens, ensuring case-insensitivity for commands.

Parsers: Specific functions for CREATE, INSERT, and SELECT that extract table names and data values.

Engine: The "Brain" that validates data integrity (checking for duplicate keys) before committing changes to storage.

Supported Commands
1. Create Table
Defines a new table schema. Supports column names, types, and flags.

SQL

CREATE TABLE users (id INT PRIMARY, email TEXT UNIQUE, name TEXT)
2. Insert Data
Adds a new row to a table. The engine automatically checks for Primary Key and Unique violations.

SQL

INSERT INTO users VALUES (1, "johndoe@example.com", "John")
3. Select Data
Retrieves all records currently stored in a table.

SQL

SELECT * FROM users
Getting Started
Prerequisites
Node.js (Version 12 or higher recommended)

Installation
Clone the repository or copy the files into a local directory.

Ensure you have two files: engine.js (containing the logic) and main.js (the CLI runner).


MiniDB Ready

 ##Future Roadmap
[ ] WHERE Clause: Add filtering logic to SELECT statements.

[ ] Persistence: Save the db object to a .json file so data survives restarts.

[ ] DELETE/UPDATE: Add support for modifying and removing existing records.

[ ] Data Casting: Automatically convert string inputs to Numbers based on the INT schema type.