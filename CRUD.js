const fs = require('fs');

// Get the operation from the command line
// Example: node CRUD.js write Apple "Apple keeps doctor away"
const operation = process.argv[2];

if (operation == "write") {

    // Get the filename and content from command-line arguments
    const name = process.argv[3];
    const content = process.argv[4];

    // Create the file path inside the files folder
    const fullName = "files/" + name + ".txt";

    // Create a new file or overwrite existing content (synchronous)
    const data = fs.writeFileSync(fullName, content);

    console.log("File is created", data);

} else if (operation == "read") {

    // Get the filename from the command line
    const name = process.argv[3];
    const fullName = "files/" + name + ".txt";

    // Read file content as readable text (synchronous)
    const data = fs.readFileSync(fullName, "utf-8");

    console.log("File is being read", data);

} else if (operation == "update") {

    // Get the filename and new content from the command line
    const name = process.argv[3];
    const fullName = "files/" + name + ".txt";
    const content = process.argv[4];

    // Add new content at the end of the file on a new line
    const data = fs.appendFileSync(fullName, "\n" + content);

    console.log("File is being updated", data);

} else if (operation == "delete") {

    // Get the filename from the command line
    const name = process.argv[3];
    const fullName = "files/" + name + ".txt";

    // Delete the specified file (synchronous)
    fs.unlinkSync(fullName);

    console.log("File is deleted");

} else {

    // Display this message if the operation is not recognized
    console.log("Operation not found");
}