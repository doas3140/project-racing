# Other screen

Status: works.

Moves the Edge window with the game to the other screen, for example the TV in another room. Part of the [screen](../screen.md).

## How it works

- Connect the other screen. Windows must be set to Extend (Windows + P)
- Ask Claude to move the game, or run `powershell -ExecutionPolicy Bypass -File src/domain/design/screen/other-screen/move-to-other-screen.ps1`
- Do it again to bring the game back
- The game must be the open tab in Edge, and not in full screen
- Add `-Look` to only see which screens are connected

## Ideas

- A button on the controller that does the same
