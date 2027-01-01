# Moves the Edge window with the game to the next screen. With -Look it only shows which screens there are and changes nothing.
param([switch]$Look)

Add-Type @'
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Text;
public static class Win {
  public struct Rect { public int Left, Top, Right, Bottom; }
  [StructLayout(LayoutKind.Sequential)] public struct Info { public int Size; public Rect All, Work; public uint Flags; }
  delegate bool OnWindow(IntPtr window, IntPtr extra);
  delegate bool OnScreen(IntPtr screen, IntPtr dc, ref Rect area, IntPtr extra);
  [DllImport("user32.dll")] static extern bool EnumWindows(OnWindow found, IntPtr extra);
  [DllImport("user32.dll")] static extern bool EnumDisplayMonitors(IntPtr dc, IntPtr clip, OnScreen found, IntPtr extra);
  [DllImport("user32.dll")] static extern bool GetMonitorInfo(IntPtr screen, ref Info info);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr window, StringBuilder text, int most);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr window, out uint process);
  [DllImport("user32.dll")] public static extern IntPtr SetThreadDpiAwarenessContext(IntPtr context);
  [DllImport("user32.dll")] public static extern IntPtr MonitorFromWindow(IntPtr window, uint nearest);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr window, out Rect area);
  [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr window);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr window, int how);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr window, IntPtr after, int x, int y, int width, int height, uint flags);
  public static List<IntPtr> Screens() { var all = new List<IntPtr>(); EnumDisplayMonitors(IntPtr.Zero, IntPtr.Zero, (IntPtr s, IntPtr d, ref Rect r, IntPtr e) => { all.Add(s); return true; }, IntPtr.Zero); return all; }
  public static Info About(IntPtr screen) { var info = new Info(); info.Size = Marshal.SizeOf(typeof(Info)); GetMonitorInfo(screen, ref info); return info; }
  public static Dictionary<IntPtr, string> Windows(HashSet<uint> processes) {
    var all = new Dictionary<IntPtr, string>();
    EnumWindows((w, e) => { uint p; GetWindowThreadProcessId(w, out p); var t = new StringBuilder(300); if (IsWindowVisible(w) && processes.Contains(p) && GetWindowText(w, t, 300) > 0) all[w] = t.ToString(); return true; }, IntPtr.Zero);
    return all;
  }
}
'@
[void][Win]::SetThreadDpiAwarenessContext([IntPtr](-4))          # Real pixels, also when the screens have different zoom

$edge = New-Object 'System.Collections.Generic.HashSet[uint32]'
Get-Process msedge -ErrorAction SilentlyContinue | ForEach-Object { [void]$edge.Add([uint32]$_.Id) }
$game = [Win]::Windows($edge).GetEnumerator() | Where-Object { $_.Value -like 'Project Racing*' } | Select-Object -First 1
$screens = [Win]::Screens()
if (-not $game) { 'The game is not the open tab of any Edge window.'; exit 1 }
$here = [Win]::MonitorFromWindow($game.Key, 2)

for ($i = 0; $i -lt $screens.Count; $i++) {
  $area = [Win]::About($screens[$i]).All
  "Screen $($i + 1): $($area.Right - $area.Left) x $($area.Bottom - $area.Top)$(if ($screens[$i] -eq $here) { ', the game is here' })"
}
if ($Look) { exit 0 }
if ($screens.Count -lt 2) { 'There is only one screen. Connect the other one and choose Extend with Windows + P.'; exit 1 }

$next = $screens[($screens.IndexOf($here) + 1) % $screens.Count]
$from = [Win]::About($here).All; $to = [Win]::About($next).Work; $area = New-Object Win+Rect
[void][Win]::GetWindowRect($game.Key, [ref]$area)
$zoomed = [Win]::IsZoomed($game.Key)
if (-not $zoomed -and $area.Left -le $from.Left -and $area.Top -le $from.Top -and $area.Right -ge $from.Right -and $area.Bottom -ge $from.Bottom) {
  'The game is in full screen. Leave full screen in the pause menu first.'; exit 1
}
if ($zoomed) { [void][Win]::ShowWindow($game.Key, 9) }
[void][Win]::SetWindowPos($game.Key, [IntPtr]::Zero, $to.Left + 40, $to.Top + 40, $to.Right - $to.Left - 80, $to.Bottom - $to.Top - 80, 0x14)
[void][Win]::ShowWindow($game.Key, 3)
if ([Win]::MonitorFromWindow($game.Key, 2) -eq $next) { "Moved the game to screen $($screens.IndexOf($next) + 1)." } else { 'The game did not move.'; exit 1 }
