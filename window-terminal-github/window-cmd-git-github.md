WINDOWS CMD, GIT & GITHUB
A complete beginner-friendly, real-world development guide
Prepared for Charles Velly Nwankwo
Learn to navigate folders, create files, track code changes, publish repositories, and work with branches.
Includes HTML, CSS and JavaScript practice and a guided first Git exercise.
1
CMD, Git & GitHub | Charles Velly Nwankwo
Part 1: What are the terminal, Git and GitHub?
Terminal and Windows CMD
A terminal lets you interact with your computer by typing commands. Windows Command Prompt (CMD)
is one command-line environment. Instead of opening File Explorer and clicking New Folder, you can
type mkdir website. The new folder appears inside your current working directory.
Real-life analogy: A construction manager can point to a task or issue a precise written instruction.
Terminal commands are precise instructions to the computer.
Git
Git is a version control system. It records meaningful checkpoints of your project as commits, lets you
compare versions, and helps you recover from mistakes. For example, if the LIVIAPRO homepage worked
on Monday but a Wednesday change broke it, Git history can help identify and recover the working code.
Analogy: Git is a project time machine, but you choose which checkpoints to save. It does not
automatically commit every edit.
GitHub
GitHub hosts Git repositories online and supports sharing, code reviews, pull requests, and collaboration.
Git runs locally; GitHub provides a remote home for the repository. A GitHub repository is not
automatically a live website.
Tool
Primary purpose
CMD / terminal
Git
Navigate files and run commands
Track and record versions of code
GitHub
VS Code
Host and collaborate on repositories
Edit code and inspect projects
Part 2: Your 11 Windows CMD commands
Assume an example path of C:\Users\Charles. Your actual Windows username and paths may differ. A
backslash separates folders; the prompt shows your current location.
1. cd - Display current directory in CMD
cd
Like checking where you are in a shopping mall. In CMD, cd without arguments prints the current
directory; cd Documents moves into Documents if it exists.
2. dir - List files and folders
dir
dir /b
2
CMD, Git & GitHub | Charles Velly Nwankwo
Like checking a warehouse inventory. dir /b gives a simple name-only list.
3. mkdir papers - Create a folder
mkdir papers
Like creating a school folder for documents. You can also create css, js and images folders for a website.
4. cd papers - Enter an existing folder
cd papers
Like walking from a hallway into a room. The CMD prompt path changes.
5. cd .. - Go to parent folder
cd ..
The two dots mean parent directory. From C:\Projects\Website\js you return to C:\Projects\Website.
6. cls - Clear visible CMD screen
cls
Like wiping a whiteboard. It does not delete files or undo commands.
7. type nul > note.txt - Create or overwrite an empty file
type nul > note.txt
type nul produces no data; > redirects output to the file. WARNING: > overwrites an existing file,
potentially erasing its contents.
8. type note.txt - Display a text file
type note.txt
Like reading a notebook without opening an editor. type index.html shows HTML source.
9. del note.txt - Delete a file
del note.txt
Removes the file, normally without putting it in Recycle Bin. Check the filename carefully.
10. rmdir papers - Remove an empty folder
rmdir papers
Only works on an empty directory. Do not use recursive deletion casually.
11. exit - Close current CMD session
exit
Like leaving the office; the files remain.
3
CMD, Git & GitHub | Charles Velly Nwankwo
Part 3: Five additional developer commands
Command
Example
What it does
echo
ren
echo Hello Charles
ren old.txt new.txt
Print text
Rename a file
copy
move
copy index.html backup.html
move style.css css
Copy a file
Move a file into folder css
code .
code .
Writing to files with echo
echo Hello Charles
echo Welcome to my website > welcome.txt
echo I am learning Git >> welcome.txt
Open current folder in VS Code if launcher is
installed
The > symbol creates or overwrites a file. The >> symbol appends text to the end. Use append when
you want to preserve existing content.
Part 4: Build a real HTML, CSS and JavaScript project
Create a practice project. Run these commands in CMD from a suitable location such as your Documents
directory:
mkdir my-first-git-project
cd my-first-git-project
type nul > index.html
type nul > style.css
type nul > script.js
dir
code .
The last command opens VS Code if the code launcher is available. Paste the following into the three
files and save each file.
4
CMD, Git & GitHub | Charles Velly Nwankwo
index.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Git Project</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Welcome to My Website</h1>
    <button id="helloButton">Click Me</button>
    <script src="script.js"></script>
</body>
</html>
style.css
body {
    background-color: lightblue;
    font-family: Arial, sans-serif;
    text-align: center;
}
h1 {
    color: darkblue;
}
script.js
document.getElementById("helloButton")
    .addEventListener("click", function () {
        alert("Hello Charles!");
    });
Open index.html in a browser. The heading is styled and clicking the button shows an alert. HTML
supplies structure, CSS appearance, and JavaScript behavior.
Part 5: Start tracking your project with Git
Check Git installation
git --version
If installed, Git prints a version number. If CMD says git is not recognized, install Git for Windows and
reopen the terminal.
Initialize the repository
git init
Creates a hidden .git directory in the project. Think of this as opening a project notebook for version
history.
Inspect changes
git status
5
CMD, Git & GitHub | Charles Velly Nwankwo
Initially, index.html, style.css and script.js may be listed as untracked: Git sees them but they are not yet
staged for a commit.
Stage files
git add index.html
git add .
git add index.html stages one file; git add . stages eligible changes in the current directory and below.
Analogy: placing selected items into a package before sealing it. Check git status first and never stage
secrets, passwords, API keys or customer data.
Configure commit identity
git config --global user.name "Charles Nwankwo"
git config --global user.email "your-github-email@example.com"
Replace the sample email with the address you want recorded in commit metadata. These settings
identify the author; they do not sign you in to GitHub.
Commit the staged work
git commit -m "Create first website"
A commit records the staged snapshot locally. The -m option supplies a message. A useful commit
message explains what changed, like a construction log entry saying "Roof installed."
Review history
git log
git log --oneline
git log displays commits with identifiers, author and message; --oneline produces a compact history.
Part 6: Publish your repository on GitHub
Sign in to GitHub, create a new repository named my-first-git-project, and choose Public or Private. For
this exercise, do not initialize it with a README, .gitignore or license, because your local repository
already has commits.
Connect the remote repository
git remote add origin https://github.com/YOUR-USERNAME/my-first-git-project.git
Replace YOUR-USERNAME with your actual GitHub username and use the repository URL GitHub
provides. origin is the conventional short name for this remote address.
Name the branch and push
git branch -M main
git push -u origin main
git branch -M main renames the current branch main. git push uploads commits to GitHub; -u records
the upstream relationship for later pushes. You may be asked to authenticate. Unsaved or uncommitted
edits are not pushed.
6
CMD, Git & GitHub | Charles Velly Nwankwo
Part 7: Real-life example - update your website
Suppose your website is already on GitHub. Add this line inside the HTML body and save the file:
<p>I am learning full-stack web development.</p>
Then inspect, stage, commit and push the change:
git status
git diff
git add index.html
git commit -m "Add introduction paragraph"
git push
git diff shows unstaged changes. git add selects the HTML change, git commit records it locally, and git
push sends the new commit to GitHub.
Part 8: Branches for safer feature development
Imagine the LIVIAPRO homepage works, but you want to experiment with a shopping cart. Use a
separate branch instead of immediately changing the main line of development.
git switch -c shopping-cart
switch changes branches; -c creates a new branch. After implementing and testing your feature:
git add .
git commit -m "Add shopping cart feature"
git switch main
This returns to main; it does not merge the shopping-cart changes. You can later review and merge
them. Analogy: test a new room design on a separate plan before changing the main house blueprint.
Part 9: Typical developer workflow
• Use the terminal to navigate to the project.
• Use VS Code to edit HTML, CSS, JavaScript or other code.
• Run git status and git diff to inspect changes.
• Stage only intended files with git add.
• Record a meaningful checkpoint with git commit.
• Push committed changes to GitHub with git push.
git status
git diff
git add .
git commit -m "Describe the changes"
git push
7
CMD, Git & GitHub | Charles Velly Nwankwo
Other commands you will learn
Command
Purpose
git clone
git fetch
Copy an existing remote repository locally
Download remote information without integrating it
git pull
git branch
Fetch and integrate remote changes
List local branches
git switch
git merge
Move between branches
Integrate another branch
git restore
git stash
Restore file contents; can discard changes
Temporarily set aside certain uncommitted changes
Part 10: Roadmap toward professional development
Level
Focus
Practical result
1
2
CMD basics
CMD intermediate
Navigate and manage files
Organize development folders
3
4
Git fundamentals
GitHub fundamentals
Record and inspect code versions
Publish and clone repositories
5
6
Branching
Collaboration
Build features separately
Use pull requests and code reviews
7
Professional workflow
Use .gitignore, README, issues, GitHub Actions
As you progress into full-stack and AI engineering, the same tools help you manage Python applications,
backend services, experiments, and team projects.
Part 11: Your first hands-on exercise
Task: Open Windows CMD, type the command below, and press Enter:
git --version
If Git is installed: You will see a version number, such as git version 2.x.x.windows.x. The exact version
varies.
8
CMD, Git & GitHub | Charles Velly Nwankwo
If Git is unavailable: CMD may report that git is not recognized as an internal or external command.
Install Git for Windows before proceeding.
Next step: Record exactly what CMD displays. Then continue with your first Git repository, one safe
command at a time.
Safety reminder: Avoid deleting files or restoring older versions unless you know what will be lost.
Review git status before staging and never commit credentials or sensitive information.
9
CMD, Git & GitHub | Charles Velly Nwankwo