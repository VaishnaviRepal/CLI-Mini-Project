            //---ASSIGNMENT ---//

//Getting the commander package here for use - two ways using import , require 
const {Command} = require('commander') ;

const fs = require('fs');

//This package is like a class , so we need to declare it's object inorder to use it 
const program = new Command ;

//
const { version } = require('./package.json');

//Defining that obj of commander
program
    .name('CLI created ')
    .description('Creating a CLI as a project/assignment to get to know about commander package ')
    .version(version) ;
    /*
    const { version } = require('./package.json')
    -This tells that from package-> ka obj mai jao -> get the key named 'version'
    -When you "require" it, it becomes an object in your code.
    */
    //Defining version is not compulsory , but is a good practice ; bcz else our tool feels incomplete
    //As if one gets the error , he may look for the -v or -version flag , but not defin it may not show the version 

//Defining a command - command name , args , action(function)
program.command('count_words')
       .argument('<file>' , 'The file path of which the words are to be calculated ')
       .action( (file)=>{
            fs.readFile(file , 'utf-8' , (err , data)=>{
                //this callback func is for counting words of data after reading file 

                //check for err first - return 
                if(err){
                    console.log("There's some error while reading the file " + err.message);
                } 
                else{
                    //count 
                    /*Using .split(' ') can be tricky because multiple spaces or newlines will count as extra "words." Using a Regex like .split(/\s+/) (which stands for "any whitespace") is much more accurate for word counting! */
                    let wordsCount = data.trim().split(/\s+/).length ;
                    console.log('Total words in the file are : ' + wordsCount );
                }
            })
       })

// IMPORTANT: This must be at the end to trigger the logic
program.parse(process.argv);

/* 
1. In the context of Commander.js
When you run a command like node index.js count test.txt, the operating system passes a "raw list" of strings to Node.js. That list looks like this:

['node', '/path/to/index.js', 'count', 'test.txt']

Commander doesn't automatically know what those strings mean. Without parsing, count is just a random word and test.txt is just another random word.

When you call program.parse(process.argv):

It looks at the array: It inspects process.argv (the raw input).

It matches patterns: It sees count and says, "Aha! This matches the .command('count') the developer defined."

It assigns arguments: It sees test.txt and says, "This must be the <file> argument for the count command."

It triggers the action: Once it understands the "sentence," it executes the .action() function you wrote.

2. Why use it this way?
You use program.parse(process.argv) at the very end of your file for two specific reasons:

A. The "Wait for Instructions" Rule
In this code, we are "teaching" the program object what to do:

Line 10: "Your name is CLI."

Line 12: "You have a command called count."

Line 13: "That command needs a file argument."

If you called .parse() at the top of the file, the program would try to run before it knew any of those rules. You have to define the configuration first, and then tell it to parse the input last.

B. It’s the "Start" Button
Without .parse(), your script is just a list of definitions that never gets executed. It’s like writing a recipe but never actually turning on the stove. program.parse() is the moment your CLI actually "wakes up" and looks at what the user typed.

3. What is process.argv?
You might wonder why we pass process.argv into it.

process is a global object in Node.js that provides information about the current running process.

argv stands for Argument Vector (essentially an array of arguments).

By passing this to Commander, you are handing over the "raw transcript" of what the user typed in the terminal so Commander can translate it into actions.

Summary
To Parse: To analyze and break down input.

In Commander: Turning terminal strings into command executions.

The Usage: It must come last so it knows all your commands before it tries to run them.*/