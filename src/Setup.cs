// Bộ cài đặt "Ôn tập Tài chính doanh nghiệp" (@nhuyng2701)
// Gói kèm payload.zip (OnTapTCDN.exe + thư mục app) dưới dạng tài nguyên nhúng.
// - Cài vào %LOCALAPPDATA%\Programs\OnTapTCDN (không cần quyền quản trị)
// - Tạo thư mục dữ liệu trong Documents (mặc định "On tap TCDN")
// - Tạo lối tắt trên Desktop và Start Menu, đăng ký gỡ cài đặt trong Settings › Apps
// Chạy với /uninstall để gỡ (giữ nguyên dữ liệu trong Documents).
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Cài đặt Ôn tập Tài chính doanh nghiệp")]
[assembly: AssemblyProduct("Ôn tập Tài chính doanh nghiệp")]
[assembly: AssemblyCompany("@nhuyng2701")]
[assembly: AssemblyVersion("1.1.0.0")]

static class Setup
{
    const string APP = "Ôn tập Tài chính doanh nghiệp";
    const string KEY = "OnTapTCDN";
    const string EXE = "OnTapTCDN.exe";
    const string VERSION = "1.1";
    static readonly Color NAVY = Color.FromArgb(16, 48, 74), TEAL = Color.FromArgb(27, 110, 120);

    [STAThread]
    static void Main(string[] args)
    {
        Application.EnableVisualStyles();
        bool un = false, silent = false;
        string dir = DefaultInstallDir(), data = DefaultDataDir();
        foreach (string a in args)
        {
            string l = a.ToLowerInvariant();
            if (l == "/uninstall") un = true;
            if (l == "/s" || l == "/silent") silent = true;
            if (l.StartsWith("/dir=")) dir = a.Substring(5).Trim('"');
            if (l.StartsWith("/data=")) data = a.Substring(6).Trim('"');
        }
        if (un) { Uninstall(silent); return; }
        if (silent)
        {
            // Cài không giao diện: OnTapTCDN-Setup.exe /s [/dir=...] [/data=...]; mã thoát 0 = thành công, 2 = thiếu lối tắt, 1 = lỗi
            try { Install(dir, data, true, delegate (int p, string m) { }); Environment.ExitCode = Warning == null ? 0 : 2; if (Warning != null) Console.Error.WriteLine(Warning); }
            catch (Exception ex) { Console.Error.WriteLine(Inner(ex).ToString()); Environment.ExitCode = 1; }
            return;
        }
        Application.Run(new InstallForm());
    }

    public static string DefaultInstallDir() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", KEY); }
    public static string DefaultDataDir() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "On tap TCDN"); }
    static string DesktopLnk() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), APP + ".lnk"); }
    static string StartLnk() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), APP + ".lnk"); }

    static void KillRunning()
    {
        foreach (Process p in Process.GetProcessesByName(Path.GetFileNameWithoutExtension(EXE)))
        {
            try { p.Kill(); p.WaitForExit(3000); } catch { }
        }
    }

    // Cài đặt; báo tiến độ qua progress(0..100, thông điệp)
    public static void Install(string dir, string dataDir, bool desktop, Action<int, string> progress)
    {
        progress(2, "Đang đóng ứng dụng cũ (nếu đang mở)…");
        KillRunning();
        Directory.CreateDirectory(dir);
        // Xóa thư mục app cũ để không sót file của phiên bản trước
        string oldApp = Path.Combine(dir, "app");
        if (Directory.Exists(oldApp)) { progress(4, "Đang xóa phiên bản cũ…"); try { Directory.Delete(oldApp, true); } catch { } }

        using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("payload.zip"))
        {
            if (s == null) throw new Exception("Bộ cài bị hỏng: thiếu payload.zip.");
            using (ZipArchive z = new ZipArchive(s, ZipArchiveMode.Read))
            {
                int n = z.Entries.Count, i = 0;
                string root = Path.GetFullPath(dir).TrimEnd('\\') + "\\";
                foreach (ZipArchiveEntry e in z.Entries)
                {
                    i++;
                    string target = Path.GetFullPath(Path.Combine(dir, e.FullName.Replace('/', '\\')));
                    if (!target.StartsWith(root, StringComparison.OrdinalIgnoreCase)) continue;
                    if (e.FullName.EndsWith("/")) { Directory.CreateDirectory(target); continue; }
                    Directory.CreateDirectory(Path.GetDirectoryName(target));
                    progress(5 + 80 * i / n, "Đang chép " + e.Name + "…");
                    for (int attempt = 0; ; attempt++)
                    {
                        try { e.ExtractToFile(target, true); break; }
                        catch (IOException) { if (attempt > 4) throw; Thread.Sleep(600); KillRunning(); }
                    }
                }
            }
        }
        progress(87, "Đang tạo thư mục dữ liệu trong Documents…");
        Directory.CreateDirectory(Path.Combine(dataDir, "Tai lieu cua toi"));
        File.WriteAllText(Path.Combine(dir, "data-dir.txt"), dataDir, new UTF8Encoding(false));
        string readme = Path.Combine(dataDir, "DOC TOI.txt");
        File.WriteAllText(readme,
            "Thư mục dữ liệu của ứng dụng " + APP + "\r\n\r\n" +
            "- Tai lieu cua toi\\<chương>: tài liệu bạn tải lên trong ứng dụng (PDF, ảnh bài giải viết tay…).\r\n" +
            "  Bạn cũng có thể chép file PDF/ảnh trực tiếp vào các thư mục này.\r\n" +
            "- du-lieu.json: kết quả học tập, cài đặt (bao gồm API key AI). Đừng chia sẻ file này.\r\n\r\n" +
            "Gỡ cài đặt ứng dụng KHÔNG xóa thư mục này.\r\n\r\nThực hiện bởi @nhuyng2701\r\n", new UTF8Encoding(true));

        progress(90, "Đang tạo lối tắt…");
        string exe = Path.Combine(dir, EXE);
        string me = Application.ExecutablePath, un = Path.Combine(dir, "Uninstall.exe");
        if (!string.Equals(Path.GetFullPath(me), Path.GetFullPath(un), StringComparison.OrdinalIgnoreCase)) File.Copy(me, un, true);
        Warning = TryShortcut(StartLnk(), exe, dir, "Ôn tập môn Tài chính doanh nghiệp");
        if (desktop) { string w = TryShortcut(DesktopLnk(), exe, dir, "Ôn tập môn Tài chính doanh nghiệp"); if (w != null) Warning = Warning == null ? w : Warning + "\n" + w; }
        else { try { if (File.Exists(DesktopLnk())) File.Delete(DesktopLnk()); } catch { } }

        progress(96, "Đang đăng ký gỡ cài đặt…");
        using (RegistryKey k = Registry.CurrentUser.CreateSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + KEY))
        {
            k.SetValue("DisplayName", APP);
            k.SetValue("DisplayVersion", VERSION);
            k.SetValue("Publisher", "@nhuyng2701");
            k.SetValue("DisplayIcon", exe);
            k.SetValue("InstallLocation", dir);
            k.SetValue("UninstallString", "\"" + un + "\" /uninstall");
            k.SetValue("QuietUninstallString", "\"" + un + "\" /uninstall /s");
            k.SetValue("URLInfoAbout", "https://github.com/nhuyng2701/on-tap-tai-chinh-doanh-nghiep");
            k.SetValue("NoModify", 1, RegistryValueKind.DWord);
            k.SetValue("NoRepair", 1, RegistryValueKind.DWord);
            long size = 0; foreach (FileInfo f in new DirectoryInfo(dir).GetFiles("*", SearchOption.AllDirectories)) size += f.Length;
            k.SetValue("EstimatedSize", (int)(size / 1024), RegistryValueKind.DWord);
        }
        progress(100, "Hoàn tất!");
    }

    // Tạo lối tắt bằng IShellLinkW (Unicode). Không dùng WScript.Shell vì nó đổi tên file sang bảng mã ANSI:
    // các chữ như "ậ", "ệ" thành "?" → không lưu được ("Exception has been thrown by the target of an invocation").
    [ComImport, Guid("00021401-0000-0000-C000-000000000046")] class CShellLink { }

    [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("000214F9-0000-0000-C000-000000000046")]
    interface IShellLinkW
    {
        void GetPath([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder f, int cch, IntPtr fd, int flags);
        void GetIDList(out IntPtr ppidl);
        void SetIDList(IntPtr pidl);
        void GetDescription([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int cch);
        void SetDescription([MarshalAs(UnmanagedType.LPWStr)] string s);
        void GetWorkingDirectory([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int cch);
        void SetWorkingDirectory([MarshalAs(UnmanagedType.LPWStr)] string s);
        void GetArguments([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int cch);
        void SetArguments([MarshalAs(UnmanagedType.LPWStr)] string s);
        void GetHotkey(out short k);
        void SetHotkey(short k);
        void GetShowCmd(out int c);
        void SetShowCmd(int c);
        void GetIconLocation([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int cch, out int i);
        void SetIconLocation([MarshalAs(UnmanagedType.LPWStr)] string s, int i);
        void SetRelativePath([MarshalAs(UnmanagedType.LPWStr)] string s, int r);
        void Resolve(IntPtr hwnd, int flags);
        void SetPath([MarshalAs(UnmanagedType.LPWStr)] string s);
    }

    static void Shortcut(string lnk, string target, string workDir, string desc)
    {
        IShellLinkW sl = (IShellLinkW)new CShellLink();
        try
        {
            sl.SetPath(target);
            sl.SetWorkingDirectory(workDir);
            sl.SetDescription(desc);
            sl.SetIconLocation(target, 0);
            Directory.CreateDirectory(Path.GetDirectoryName(lnk));
            ((IPersistFile)sl).Save(lnk, true);
        }
        finally { Marshal.ReleaseComObject(sl); }
    }

    // Lỗi tạo lối tắt không làm hỏng cả quá trình cài; trả về thông báo để hiện cho người dùng
    static string TryShortcut(string lnk, string target, string workDir, string desc)
    {
        try { Shortcut(lnk, target, workDir, desc); return null; }
        catch (Exception ex) { return Path.GetFileName(lnk) + ": " + Inner(ex).Message; }
    }

    public static Exception Inner(Exception ex)
    {
        while ((ex is TargetInvocationException || ex is AggregateException) && ex.InnerException != null) ex = ex.InnerException;
        return ex;
    }

    public static string Warning;

    static void Uninstall(bool silent)
    {
        string dir = DefaultInstallDir();
        using (RegistryKey k = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + KEY))
            if (k != null && k.GetValue("InstallLocation") != null) dir = (string)k.GetValue("InstallLocation");
        string dataDir = DefaultDataDir();
        try { string cfg = Path.Combine(dir, "data-dir.txt"); if (File.Exists(cfg)) dataDir = File.ReadAllText(cfg).Trim(); } catch { }
        if (!silent && MessageBox.Show("Gỡ cài đặt " + APP + "?\n\nDữ liệu của bạn trong\n" + dataDir + "\nsẽ được giữ lại.", "Gỡ cài đặt", MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes) return;
        KillRunning();
        try { if (File.Exists(DesktopLnk())) File.Delete(DesktopLnk()); } catch { }
        try { if (File.Exists(StartLnk())) File.Delete(StartLnk()); } catch { }
        try { Registry.CurrentUser.DeleteSubKeyTree(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + KEY, false); } catch { }
        try { string prof = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), KEY); if (Directory.Exists(prof)) Directory.Delete(prof, true); } catch { }
        // Uninstall.exe đang chạy từ thư mục cài: nhờ cmd xóa sau khi thoát
        if (Directory.Exists(dir) && dir.IndexOf(KEY, StringComparison.OrdinalIgnoreCase) >= 0)
        {
            ProcessStartInfo si = new ProcessStartInfo("cmd.exe", "/c ping 127.0.0.1 -n 3 >nul & rmdir /s /q \"" + dir + "\"");
            si.CreateNoWindow = true; si.UseShellExecute = false; si.WindowStyle = ProcessWindowStyle.Hidden;
            Process.Start(si);
        }
        if (!silent) MessageBox.Show("Đã gỡ cài đặt. Dữ liệu học tập vẫn nằm trong:\n" + dataDir, APP, MessageBoxButtons.OK, MessageBoxIcon.Information);
    }

    // ===================== Giao diện cài đặt =====================
    class InstallForm : Form
    {
        TextBox tDir, tData; CheckBox cDesk, cRun; Button bGo, bCancel; ProgressBar bar; Label lStat;
        bool done;

        public InstallForm()
        {
            Text = "Cài đặt " + APP; Font = new Font("Segoe UI", 9.5f);
            FormBorderStyle = FormBorderStyle.FixedDialog; MaximizeBox = false; StartPosition = FormStartPosition.CenterScreen;
            ClientSize = new Size(560, 420); BackColor = Color.White; AutoScaleMode = AutoScaleMode.Dpi;
            try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }

            Panel head = new Panel(); head.Bounds = new Rectangle(0, 0, 560, 96); head.BackColor = NAVY;
            head.Paint += delegate (object s, PaintEventArgs e)
            {
                using (var br = new System.Drawing.Drawing2D.LinearGradientBrush(head.ClientRectangle, NAVY, TEAL, 0f)) e.Graphics.FillRectangle(br, head.ClientRectangle);
                e.Graphics.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
                e.Graphics.TextRenderingHint = System.Drawing.Text.TextRenderingHint.ClearTypeGridFit;
                using (Font f1 = new Font("Segoe UI Semibold", 16f)) e.Graphics.DrawString(APP, f1, Brushes.White, 22, 18);
                using (Font f2 = new Font("Segoe UI", 9.5f)) using (Brush b2 = new SolidBrush(Color.FromArgb(200, 225, 230)))
                    e.Graphics.DrawString("Corporate Finance Hub · phiên bản " + VERSION + " · @nhuyng2701", f2, b2, 24, 56);
            };
            Controls.Add(head);

            int y = 112;
            Controls.Add(Lbl("Thư mục cài đặt chương trình:", 22, y)); y += 22;
            tDir = new TextBox(); tDir.Bounds = new Rectangle(24, y, 420, 26); tDir.Text = DefaultInstallDir(); Controls.Add(tDir);
            Controls.Add(Browse(452, y - 1, tDir)); y += 38;
            Controls.Add(Lbl("Thư mục dữ liệu (tài liệu tải lên, kết quả học tập):", 22, y)); y += 22;
            tData = new TextBox(); tData.Bounds = new Rectangle(24, y, 420, 26); tData.Text = DefaultDataDir(); Controls.Add(tData);
            Controls.Add(Browse(452, y - 1, tData)); y += 40;
            cDesk = new CheckBox(); cDesk.Text = "Tạo lối tắt trên Desktop"; cDesk.Checked = true; cDesk.Bounds = new Rectangle(24, y, 400, 24); Controls.Add(cDesk); y += 26;
            cRun = new CheckBox(); cRun.Text = "Mở ứng dụng sau khi cài xong"; cRun.Checked = true; cRun.Bounds = new Rectangle(24, y, 400, 24); Controls.Add(cRun); y += 36;
            bar = new ProgressBar(); bar.Bounds = new Rectangle(24, y, 512, 16); Controls.Add(bar); y += 22;
            lStat = new Label(); lStat.Bounds = new Rectangle(22, y, 516, 22); lStat.ForeColor = Color.DimGray;
            lStat.Text = "Cần khoảng 80 MB dung lượng trống. Không cần quyền quản trị."; Controls.Add(lStat);

            bGo = new Button(); bGo.Text = "Cài đặt"; bGo.Bounds = new Rectangle(330, 368, 100, 34);
            bGo.BackColor = TEAL; bGo.ForeColor = Color.White; bGo.FlatStyle = FlatStyle.Flat; bGo.FlatAppearance.BorderSize = 0;
            bGo.Click += delegate { if (done) { Close(); return; } Go(); };
            Controls.Add(bGo); AcceptButton = bGo;
            bCancel = new Button(); bCancel.Text = "Hủy"; bCancel.Bounds = new Rectangle(438, 368, 98, 34); bCancel.Click += delegate { Close(); };
            Controls.Add(bCancel);
        }

        static Label Lbl(string t, int x, int y) { Label l = new Label(); l.Text = t; l.AutoSize = true; l.Location = new Point(x, y); l.ForeColor = NAVY; return l; }

        static Button Browse(int x, int y, TextBox tb)
        {
            Button b = new Button(); b.Text = "Chọn…"; b.Bounds = new Rectangle(x, y, 84, 28);
            b.Click += delegate
            {
                using (FolderBrowserDialog d = new FolderBrowserDialog())
                {
                    d.SelectedPath = Directory.Exists(tb.Text) ? tb.Text : Path.GetDirectoryName(tb.Text);
                    if (d.ShowDialog() == DialogResult.OK)
                    {
                        string leaf = Path.GetFileName(tb.Text.TrimEnd('\\'));
                        tb.Text = Path.GetFileName(d.SelectedPath).Equals(leaf, StringComparison.OrdinalIgnoreCase) ? d.SelectedPath : Path.Combine(d.SelectedPath, leaf);
                    }
                }
            };
            return b;
        }

        void Go()
        {
            string dir = tDir.Text.Trim(), data = tData.Text.Trim();
            if (dir.Length == 0 || data.Length == 0) { MessageBox.Show("Hãy chọn thư mục."); return; }
            bGo.Enabled = false; bCancel.Enabled = false; tDir.Enabled = tData.Enabled = cDesk.Enabled = false;
            bool desk = cDesk.Checked;
            Thread t = new Thread(delegate ()
            {
                try
                {
                    Install(dir, data, desk, delegate (int p, string m) { BeginInvoke((Action)delegate { bar.Value = Math.Max(0, Math.Min(100, p)); lStat.Text = m; }); });
                    BeginInvoke((Action)delegate
                    {
                        done = true; bGo.Text = "Xong"; bGo.Enabled = true; lStat.ForeColor = TEAL;
                        lStat.Text = "Đã cài xong! Dữ liệu lưu tại " + data;
                        if (Warning != null) MessageBox.Show("Ứng dụng đã được cài, nhưng không tạo được lối tắt:\n" + Warning + "\n\nBạn có thể mở trực tiếp:\n" + Path.Combine(dir, EXE), APP, MessageBoxButtons.OK, MessageBoxIcon.Warning);
                        if (cRun.Checked) { try { Process.Start(Path.Combine(dir, EXE)); } catch { } Close(); }
                    });
                }
                catch (Exception ex0)
                {
                    Exception ex = Inner(ex0);
                    BeginInvoke((Action)delegate
                    {
                        lStat.ForeColor = Color.Firebrick; lStat.Text = "Lỗi: " + ex.Message;
                        bGo.Enabled = true; bCancel.Enabled = true; tDir.Enabled = tData.Enabled = cDesk.Enabled = true;
                        MessageBox.Show("Cài đặt không thành công:\n" + ex.Message, "Lỗi", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    });
                }
            });
            t.IsBackground = true; t.SetApartmentState(ApartmentState.STA); t.Start();
        }
    }
}
