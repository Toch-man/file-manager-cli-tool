# File Manager CLI Tool

A simple command-line file management tool built with Node.js that performs file system operations.

## Features

- Create files with content
- Read file contents
- Append content to existing files
- Rename files
- Delete files
- Help documentation

## Installation

1. Clone this repository:
   ```bash
   git clone <repo name>
   cd file-manage-cli
   ```

## usage

node app.js <command>[arguments]

## examples

# Create a file

node app.js create notes.txt "This is my first note"

# Read the file

node app.js read notes.txt

# Append content

node app.js append notes.txt "\nThis is an additional line"

# Rename the file

node app.js rename notes.txt mynotes.txt

# Delete the file

node app.js delete mynotes.txt
