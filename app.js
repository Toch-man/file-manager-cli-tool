const fs = require("fs");
const path = require("path");

const [, , command, args] = process.argv;

function handleCommand(command, args) {
  switch (command) {
    case "create":
      createFile(args[0], args[1]);
      break;
    case "read":
      readFile(args[0]);
      break;
    case "append":
      appendFile(args[0], args[1]);
      break;
    case "rename":
      rename(args[0], args[1]);
    case "del":
      del(args[0]);
    default:
      break;
  }
}

function createFile(filename, content) {
  if (!filename || content === undefined) {
    console.error("please provide file name and content");
  }
  try {
    fs.writeFile(filename, content);
    console.log(`${filename} created succesfully`);
  } catch (error) {
    console.error(`file not created ${error.message}`);
  }
}

function readFile(filename) {
  if (!filename) {
    console.error("please provide a name of the file");
  }
  try {
    const content = fs.readFile(filename);
    console.log(`content of ${filename}`);
    console.log(content);
  } catch (error) {
    console.error(`error occured ${error.message}`);
  }
}
function appendFile(filename, content) {
  if (!filename || content === undefined) {
    console.error("please provide a filename and content");
  }

  try {
    fs.appendFile(filename, content);
    console.log(`${content} successfully added to file ${filename}`);
  } catch (error) {
    console.error(`error occured ${error.message}`);
  }
}
function rename(oldname, newname) {
  if (!oldname || !newname)
    console.error("please provide the the two file name");
  try {
    fs.rename(oldname, newname);
    console.log(`${oldname} succesfully  renamed to ${newname}`);
  } catch (error) {
    console.error(`error occured ${error.message}`);
  }
}

function del(filename) {
  if (!filename) {
    console.error("please provide the filename");
  }
  try {
    fs.unlink(filename);
    console.log(`${filename} successfully delete`);
  } catch (error) {
    console.error(`error occured ${error.message}`);
  }
}

function showHelp() {
  console.log(`File Manager CLI Tool

Usage:
  node app.js <command> [arguments]

Commands:
  create <filename> <content>    Create a new file with content
  read <filename>                Read and display file content
  append <filename> <content>    Append content to existing file
  rename <oldName> <newName>     Rename a file
  delete <filename>              Delete a file`);
}

if (command) {
  handleCommand(command, args);
} else showHelp();
