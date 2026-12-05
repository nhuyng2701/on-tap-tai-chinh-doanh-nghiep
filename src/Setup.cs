// Bá»™ cÃ i Ä‘áº·t "Ã”n táº­p TÃ i chÃ­nh doanh nghiá»‡p" (@nhuyng2701)
// GÃ³i kÃ¨m payload.zip (OnTapTCDN.exe + thÆ° má»¥c app) dÆ°á»›i dáº¡ng tÃ i nguyÃªn nhÃºng.
// - CÃ i vÃ o %LOCALAPPDATA%\Programs\OnTapTCDN (khÃ´ng cáº§n quyá»n quáº£n trá»‹)
// - Táº¡o thÆ° má»¥c dá»¯ liá»‡u trong Documents (máº·c Ä‘á»‹nh "On tap TCDN")
// - Táº¡o lá»‘i táº¯t trÃªn Desktop vÃ  Start Menu, Ä‘Äƒng kÃ½ gá»¡ cÃ i Ä‘áº·t trong Settings â€º Apps
// Cháº¡y vá»›i /uninstall Ä‘á»ƒ gá»¡ (giá»¯ nguyÃªn dá»¯ liá»‡u trong Documents).
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("CÃ i Ä‘áº·t Ã”n táº­p TÃ i chÃ­nh doanh nghiá»‡p")]
[assembly: AssemblyProduct("Ã”n táº­p TÃ i chÃ­nh doanh nghiá»‡p")]
[assembly: AssemblyCompany("@nhuyng2701")]
[assembly: AssemblyVersion("1.1.0.0")]

static class Setup
{
    const string APP = "Ã”n táº­p TÃ i chÃ­nh doanh nghiá»‡p";
    const string KEY = "OnTapTCDN";
    const string EXE = "OnTapTCDN.exe";
    const string VERSION = "1.1.0";
    static readonly Color NAVY = Color.FromArgb(16, 48, 74), TEAL = Color.FromArgb(27, 110, 120);

    [STAThread]
    static void Main(string[] args)
    {
        Application.EnableVisualStyles();
        bool un = false, silent = false;
        foreach (string a in args) { string l = a.ToLowerInvariant(); if (l == "/uninstall") un = true; if (l == "/s" || l == "/silent") silent = true; }
        if (un) { Uninstall(silent); return; }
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

    // CÃ i Ä‘áº·t; bÃ¡o tiáº¿n Ä‘á»™ qua progress(0..100, thÃ´ng Ä‘iá»‡p)
    public static void Install(string dir, string dataDir, bool desktop, Action<int, string> progress)
    {
        progress(2, "Äang Ä‘Ã³ng á»©ng dá»¥ng cÅ© (náº¿u Ä‘ang má»Ÿ)â€¦");
        KillRunning();
        Directory.CreateDirectory(dir);
        // XÃ³a thÆ° má»¥c app cÅ© Ä‘á»ƒ khÃ´ng sÃ³t file cá»§a phiÃªn báº£n trÆ°á»›c
        string oldApp = Path.Combine(dir, "app");
        if (Directory.Exists(oldApp)) { progress(4, "Äang xÃ³a phiÃªn báº£n cÅ©â€¦"); try { Directory.Delete(oldApp, true); } catch { } }

        using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("payload.zip"))
        {
            if (s == null) throw new Exception("Bá»™ cÃ i bá»‹ há»ng: thiáº¿u payload.zip.");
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
                    progress(5 + 80 * i / n, "Äang chÃ©p " + e.Name + "â€¦");
                    for (int attempt = 0; ; attempt++)
                    {
                        try { e.ExtractToFile(target, true); break; }
                        catch (IOException) { if (attempt > 4) throw; Thread.Sleep(600); KillRunning(); }
                    }
                }
            }
        }
        progress(87, "Äang táº¡o thÆ° má»¥c dá»¯ liá»‡u trong Documentsâ€¦");
        Directory.CreateDirectory(Path.Combine(dataDir, "Tai lieu cua toi"));
        File.WriteAllText(Path.Combine(dir, "data-dir.txt"), dataDir, new UTF8Encoding(false));
        string readme = Path.Combine(dataDir, "DOC TOI.txt");
        File.WriteAllText(readme,
            "ThÆ° má»¥c dá»¯ liá»‡u cá»§a á»©ng dá»¥ng " + APP + "\r\n\r\n" +
            "- Tai lieu cua toi\\<chÆ°Æ¡ng>: tÃ i liá»‡u báº¡n táº£i lÃªn trong á»©ng dá»¥ng (PDF, áº£nh bÃ i giáº£i viáº¿t tayâ€¦).\r\n" +
            "  Báº¡n cÅ©ng cÃ³ thá»ƒ chÃ©p file PDF/áº£nh trá»±c tiáº¿p vÃ o cÃ¡c thÆ° má»¥c nÃ y.\r\n" +
            "- du-lieu.json: káº¿t quáº£ há»c táº­p, cÃ i Ä‘áº·t (bao gá»“m API key AI). Äá»«ng chia sáº» file nÃ y.\r\n\r\n" +
            "Gá»¡ cÃ i Ä‘áº·t á»©ng dá»¥ng KHÃ”NG xÃ³a thÆ° má»¥c nÃ y.\r\n\r\nThá»±c hiá»‡n bá»Ÿi @nhuyng2701\r\n", new UTF8Encoding(true));

        progress(90, "Äang táº¡o lá»‘i táº¯tâ€¦");
        string exe = Path.Combine(dir, EXE);
        string me = Application.ExecutablePath, un = Path.Combine(dir, "Uninstall.exe");
        if (!string.Equals(Path.GetFullPath(me), Path.GetFullPath(un), StringComparison.OrdinalIgnoreCase)) File.Copy(me, un, true);
        Shortcut(StartLnk(), exe, dir, "Ã”n táº­p mÃ´n TÃ i chÃ­nh doanh nghiá»‡p");
        if (desktop) Shortcut(DesktopLnk(), exe, dir, "Ã”n táº­p mÃ´n TÃ i chÃ­nh doanh nghiá»‡p");
        else if (File.Exists(DesktopLnk())) File.Delete(DesktopLnk());

        progress(96, "Äang Ä‘Äƒng kÃ½ gá»¡ cÃ i Ä‘áº·tâ€¦");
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
        progress(100, "HoÃ n táº¥t!");
    }

    static void Shortcut(string lnk, string target, string workDir, string desc)
    {
        Type t = Type.GetTypeFromProgID("WScript.Shell");
        object sh = Activator.CreateInstance(t);
        object sc = t.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, sh, new object[] { lnk });
        Type st = sc.GetType();
        st.InvokeMember("TargetPath", BindingFlags.SetProperty, null, sc, new object[] { target });
        st.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, sc, new object[] { workDir });
        st.InvokeMember("Description", BindingFlags.SetProperty, null, sc, new object[] { desc });
        st.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { target + ",0" });
        st.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
    }

    static void Uninstall(bool silent)
    {
        string dir = DefaultInstallDir();
        using (RegistryKey k = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + KEY))
            if (k != null && k.GetValue("InstallLocation") != null) dir = (string)k.GetValue("InstallLocation");
        string dataDir = DefaultDataDir();
        try { string cfg = Path.Combine(dir, "data-dir.txt"); if (File.Exists(cfg)) dataDir = File.ReadAllText(cfg).Trim(); } catch { }
        if (!silent && MessageBox.Show("Gá»¡ cÃ i Ä‘áº·t " + APP + "?\n\nDá»¯ liá»‡u cá»§a báº¡n trong\n" + dataDir + "\nsáº½ Ä‘Æ°á»£c giá»¯ láº¡i.", "Gá»¡ cÃ i Ä‘áº·t", MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes) return;
        KillRunning();
        try { if (File.Exists(DesktopLnk())) File.Delete(DesktopLnk()); } catch { }
        try { if (File.Exists(StartLnk())) File.Delete(StartLnk()); } catch { }
        try { Registry.CurrentUser.DeleteSubKeyTree(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + KEY, false); } catch { }
        try { string prof = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), KEY); if (Directory.Exists(prof)) Directory.Delete(prof, true); } catch { }
        // Uninstall.exe Ä‘ang cháº¡y tá»« thÆ° má»¥c cÃ i: nhá» cmd xÃ³a sau khi thoÃ¡t
        if (Directory.Exists(dir) && dir.IndexOf(KEY, StringComparison.OrdinalIgnoreCase) >= 0)
        {
            ProcessStartInfo si = new ProcessStartInfo("cmd.exe", "/c ping 127.0.0.1 -n 3 >nul & rmdir /s /q \"" + dir + "\"");
            si.CreateNoWindow = true; si.UseShellExecute = false; si.WindowStyle = ProcessWindowStyle.Hidden;
            Process.Start(si);
        }
        if (!silent) MessageBox.Show("ÄÃ£ gá»¡ cÃ i Ä‘áº·t. Dá»¯ liá»‡u há»c táº­p váº«n náº±m trong:\n" + dataDir, APP, MessageBoxButtons.OK, MessageBoxIcon.Information);
    }

    // ===================== Giao diá»‡n cÃ i Ä‘áº·t =====================
    class InstallForm : Form
    {
        TextBox tDir, tData; CheckBox cDesk, cRun; Button bGo, bCancel; ProgressBar bar; Label lStat;
        bool done;

        public InstallForm()
        {
            Text = "CÃ i Ä‘áº·t " + APP; Font = new Font("Segoe UI", 9.5f);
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
                    e.Graphics.DrawString("Corporate Finance Hub Â· phiÃªn báº£n " + VERSION + " Â· @nhuyng2701", f2, b2, 24, 56);
            };
            Controls.Add(head);

            int y = 112;
            Controls.Add(Lbl("ThÆ° má»¥c cÃ i Ä‘áº·t chÆ°Æ¡ng trÃ¬nh:", 22, y)); y += 22;
            tDir = new TextBox(); tDir.Bounds = new Rectangle(24, y, 420, 26); tDir.Text = DefaultInstallDir(); Controls.Add(tDir);
            Controls.Add(Browse(452, y - 1, tDir)); y += 38;
            Controls.Add(Lbl("ThÆ° má»¥c dá»¯ liá»‡u (tÃ i liá»‡u táº£i lÃªn, káº¿t quáº£ há»c táº­p):", 22, y)); y += 22;
            tData = new TextBox(); tData.Bounds = new Rectangle(24, y, 420, 26); tData.Text = DefaultDataDir(); Controls.Add(tData);
            Controls.Add(Browse(452, y - 1, tData)); y += 40;
            cDesk = new CheckBox(); cDesk.Text = "Táº¡o lá»‘i táº¯t trÃªn Desktop"; cDesk.Checked = true; cDesk.Bounds = new Rectangle(24, y, 400, 24); Controls.Add(cDesk); y += 26;
            cRun = new CheckBox(); cRun.Text = "Má»Ÿ á»©ng dá»¥ng sau khi cÃ i xong"; cRun.Checked = true; cRun.Bounds = new Rectangle(24, y, 400, 24); Controls.Add(cRun); y += 36;
            bar = new ProgressBar(); bar.Bounds = new Rectangle(24, y, 512, 16); Controls.Add(bar); y += 22;
            lStat = new Label(); lStat.Bounds = new Rectangle(22, y, 516, 22); lStat.ForeColor = Color.DimGray;
            lStat.Text = "Cáº§n khoáº£ng 80 MB dung lÆ°á»£ng trá»‘ng. KhÃ´ng cáº§n quyá»n quáº£n trá»‹."; Controls.Add(lStat);

            bGo = new Button(); bGo.Text = "CÃ i Ä‘áº·t"; bGo.Bounds = new Rectangle(330, 368, 100, 34);
            bGo.BackColor = TEAL; bGo.ForeColor = Color.White; bGo.FlatStyle = FlatStyle.Flat; bGo.FlatAppearance.BorderSize = 0;
            bGo.Click += delegate { if (done) { Close(); return; } Go(); };
            Controls.Add(bGo); AcceptButton = bGo;
            bCancel = new Button(); bCancel.Text = "Há»§y"; bCancel.Bounds = new Rectangle(438, 368, 98, 34); bCancel.Click += delegate { Close(); };
            Controls.Add(bCancel);
        }

        static Label Lbl(string t, int x, int y) { Label l = new Label(); l.Text = t; l.AutoSize = true; l.Location = new Point(x, y); l.ForeColor = NAVY; return l; }

        static Button Browse(int x, int y, TextBox tb)
        {
            Button b = new Button(); b.Text = "Chá»nâ€¦"; b.Bounds = new Rectangle(x, y, 84, 28);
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
            if (dir.Length == 0 || data.Length == 0) { MessageBox.Show("HÃ£y chá»n thÆ° má»¥c."); return; }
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
                        lStat.Text = "ÄÃ£ cÃ i xong! Dá»¯ liá»‡u lÆ°u táº¡i " + data;
                        if (cRun.Checked) { try { Process.Start(Path.Combine(dir, EXE)); } catch { } Close(); }
                    });
                }
                catch (Exception ex)
                {
                    BeginInvoke((Action)delegate
                    {
                        lStat.ForeColor = Color.Firebrick; lStat.Text = "Lá»—i: " + ex.Message;
                        bGo.Enabled = true; bCancel.Enabled = true; tDir.Enabled = tData.Enabled = cDesk.Enabled = true;
                        MessageBox.Show("CÃ i Ä‘áº·t khÃ´ng thÃ nh cÃ´ng:\n" + ex.Message, "Lá»—i", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    });
                }
            });
            t.IsBackground = true; t.Start();
        }
    }
}
