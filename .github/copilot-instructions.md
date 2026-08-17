- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements
    Ask for project type, language, and frameworks if not specified. Skip when already provided.

- [x] Scaffold the Project
    Ensure the previous step is complete. Call the project-setup tool when possible, scaffold in the current directory, and create files manually if no template fits.

- [x] Customize the Project
    Confirm earlier steps are complete, plan any requested modifications, and implement them (skip only for Hello World apps).

- [x] Install Required Extensions
    Only install extensions explicitly requested by the project setup information.

- [x] Compile the Project
    Install missing dependencies, run diagnostics, and consult repo markdown instructions when needed.

- [x] Create and Run Task
    If tasks are required, add them via VS Code tasks.json using the project structure/package.json as reference.

- [x] Launch the Project
    Run the app only after confirmation of the desired target (Android, iOS, Web, etc.).

- [x] Ensure Documentation is Complete
    Confirm README.md and this file reflect the current project and remove obsolete instructions.

## Execution Guidelines
PROGRESS TRACKING:
- Use available tools to manage the above checklist.
- Mark each completed step with a short summary.
- Review the checklist status before starting the next item.

COMMUNICATION RULES:
- Keep explanations concise and avoid unnecessary command output.
- Note skipped steps briefly (for example, "No extensions needed").
- Do not describe the project structure unless asked directly.

DEVELOPMENT RULES:
- Run commands from the current directory unless told otherwise.
- Avoid adding media or external links unless requested.
- Use placeholders only when clearly marked for replacement.
- Use VS Code API tooling exclusively for VS Code extension projects.
- Do not instruct the user to reopen the project; it is already open in VS Code.
- Follow any extra rules provided by project setup info.

FOLDER CREATION RULES:
- Treat the current directory as the project root.
- When running commands that accept a path, pass '.' to ensure the root is used.
- Do not create new folders unless explicitly requested (besides .vscode for tasks).
- If scaffolding complains about the folder name, tell the user to create and reopen the proper folder in VS Code.

EXTENSION INSTALLATION RULES:
- Install only the extensions specified by get_project_setup_info.

PROJECT CONTENT RULES:
- Default to a Hello World implementation if requirements are unclear.
- Avoid introducing links, media, or integrations unless they are required.
- Flag placeholder assets so they can be replaced later.
- Ensure every generated component has a clear purpose within the requested workflow.
- Ask for clarification before adding features that were merely assumed.
- For VS Code extensions, query the VS Code API docs first.

TASK COMPLETION RULES:
- The task is complete when the project scaffolds and compiles with no errors, README.md is accurate, this instruction file exists, and the user knows how to debug/launch the project.
- Always update this checklist before starting a new task.

- Work through each checklist item systematically.
- Keep communication concise and focused.
- Follow development best practices.
