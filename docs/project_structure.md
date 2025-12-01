step 1: 
run npm init command
package.json generator

step 2:
run command npm install
it generates package-lock.json

Explanation: This command installs the dependencies listed in the package.json file and creates a package-lock.json file to lock the versions of installed packages for consistent installs across environments.

step 3:
run command touch index.js
Explanation: This command creates a new JavaScript file where you can write your server code.

step 4:
run  command npm i express 
Explanation: This command installs the Express framework as a dependency in your project, allowing you to use it in your application.

step 5:
run command node index.js
Explanation: This command starts your Node.js server, allowing it to listen for incoming requests.

step 6:
run command npm i dotenv
Explanation: This command installs the dotenv package, which is used to load environment variables from a .env file into process.env, enabling you to manage configuration settings securely.

step 7: run command touch .env
create a .env file
Explanation: This file is used to store environment variables, allowing you to configure your application without hardcoding sensitive information like API keys or database credentials.