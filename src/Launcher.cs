// Ôn tập Tài chính doanh nghiệp – trình khởi chạy cho Windows (@nhuyng2701)
// Chạy một máy chủ web nhỏ trên http://localhost:47321/ phục vụ thư mục "app",
// lưu tài liệu tải lên + kết quả học tập vào Documents\On tap TCDN, rồi mở
// ứng dụng trong cửa sổ Edge/Chrome dạng ứng dụng (không thanh địa chỉ).
// Biên dịch: src\build.bat (.NET Framework 4.x có sẵn trên Windows 10/11).
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Text;
using System.Threading;
using System.Windows.Forms;

[assembly: System.Reflection.AssemblyTitle("Ôn tập Tài chính doanh nghiệp")]
[assembly: System.Reflection.AssemblyProduct("Ôn tập Tài chính doanh nghiệp")]
[assembly: System.Reflection.AssemblyCompany("@nhuyng2701")]
[assembly: System.Reflection.AssemblyVersion("1.1.3.0")]

static class Launcher
{
    const int PORT = 47321;
    const string VERSION = "1.1.3";
    static readonly string BASE = "http://localhost:" + PORT + "/";
    static string appDir, dataDir, myDir, stateFile;
    static NotifyIcon tray;

    [STAThread]
    static void Main(string[] args)
    {
        string exeDir = AppDomain.CurrentDomain.BaseDirectory;
        appDir = Path.Combine(exeDir, "app");
        if (!File.Exists(Path.Combine(appDir, "index.html")))
        {
            string dev = Path.GetFullPath(Path.Combine(exeDir, "..", "app"));
            if (File.Exists(Path.Combine(dev, "index.html"))) appDir = dev;
        }
        if (!File.Exists(Path.Combine(appDir, "index.html")))
        {
            MessageBox.Show("Không tìm thấy thư mục \"app\" bên cạnh chương trình:\n" + appDir + "\n\nHãy cài lại ứng dụng.", "Ôn tập TCDN", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }
        // Thư mục dữ liệu: bộ cài ghi vào data-dir.txt; mặc định Documents\On tap TCDN
        dataDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "On tap TCDN");
        try
        {
            string cfg = Path.Combine(exeDir, "data-dir.txt");
            if (File.Exists(cfg)) { string d = File.ReadAllText(cfg, Encoding.UTF8).Trim(); if (d.Length > 0) dataDir = d; }
        }
        catch { }
        myDir = Path.Combine(dataDir, "Tai lieu cua toi");
        stateFile = Path.Combine(dataDir, "du-lieu.json");
        try { Directory.CreateDirectory(myDir); }
        catch (Exception e) { MessageBox.Show("Không tạo được thư mục dữ liệu:\n" + dataDir + "\n\n" + e.Message, "Ôn tập TCDN", MessageBoxButtons.OK, MessageBoxIcon.Warning); }

        HttpListener http = new HttpListener();
        http.Prefixes.Add(BASE);
        try { http.Start(); }
        catch (HttpListenerException)
        {
            // Ứng dụng đang chạy (cổng đã được dùng): chỉ mở thêm cửa sổ
            if (Ping()) { OpenWindow(); return; }
            MessageBox.Show("Cổng " + PORT + " đang bị chương trình khác sử dụng nên không mở được ứng dụng.", "Ôn tập TCDN", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }
        Thread t = new Thread(delegate () { Serve(http); });
        t.IsBackground = true; t.Start();

        Application.EnableVisualStyles();
        tray = new NotifyIcon();
        try { tray.Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { tray.Icon = SystemIcons.Application; }
        tray.Text = "Ôn tập Tài chính doanh nghiệp";
        ContextMenu menu = new ContextMenu();
        menu.MenuItems.Add("Mở ứng dụng", delegate { OpenWindow(); });
        menu.MenuItems.Add("Mở thư mục dữ liệu", delegate { try { Process.Start("explorer.exe", "\"" + dataDir + "\""); } catch { } });
        menu.MenuItems.Add("-");
        menu.MenuItems.Add("Thoát", delegate { tray.Visible = false; Application.Exit(); });
        tray.ContextMenu = menu;
        tray.DoubleClick += delegate { OpenWindow(); };
        tray.Visible = true;

        // --server: chỉ chạy máy chủ (dùng khi phát triển/kiểm thử), không mở cửa sổ
        Process p = Array.IndexOf(args, "--server") >= 0 ? null : OpenWindow();
        if (p != null)
        {
            // Đóng cửa sổ ứng dụng → tắt máy chủ (trừ khi còn cửa sổ khác dùng cùng hồ sơ)
            Thread w = new Thread(delegate ()
            {
                try { p.WaitForExit(); } catch { }
                // Edge có thể chuyển cửa sổ sang tiến trình khác: chờ đến khi hồ sơ không còn được dùng
                do { Thread.Sleep(2000); } while (ProfileInUse());
                tray.Visible = false; Application.Exit();
            });
            w.IsBackground = true; w.Start();
        }
        Application.Run();
        tray.Visible = false;
        try { http.Stop(); } catch { }
    }

    static string ProfileDir()
    {
        return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "OnTapTCDN", "BrowserProfile");
    }

    static bool ProfileInUse()
    {
        // Edge/Chrome giữ file "lockfile" trong hồ sơ khi còn cửa sổ mở
        string lf = Path.Combine(ProfileDir(), "lockfile");
        if (!File.Exists(lf)) return false;
        try { using (File.Open(lf, FileMode.Open, FileAccess.ReadWrite, FileShare.None)) { } return false; }
        catch { return true; }
    }

    static bool Ping()
    {
        try
        {
            HttpWebRequest r = (HttpWebRequest)WebRequest.Create(BASE + "api/ping");
            r.Timeout = 2000;
            using (WebResponse resp = r.GetResponse()) return true;
        }
        catch { return false; }
    }

    static string FindBrowser()
    {
        string pf86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
        string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
        string la = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        string[] c = {
            Path.Combine(pf86, @"Microsoft\Edge\Application\msedge.exe"),
            Path.Combine(pf, @"Microsoft\Edge\Application\msedge.exe"),
            Path.Combine(pf, @"Google\Chrome\Application\chrome.exe"),
            Path.Combine(pf86, @"Google\Chrome\Application\chrome.exe"),
            Path.Combine(la, @"Google\Chrome\Application\chrome.exe")
        };
        foreach (string s in c) if (File.Exists(s)) return s;
        return null;
    }

    static Process OpenWindow()
    {
        string b = FindBrowser();
        try
        {
            if (b != null)
            {
                string prof = ProfileDir();
                Directory.CreateDirectory(prof);
                ProcessStartInfo si = new ProcessStartInfo(b, "--app=" + BASE + " --user-data-dir=\"" + prof + "\" --no-first-run --no-default-browser-check --window-size=1320,880 --disable-features=Translate");
                si.UseShellExecute = false;
                return Process.Start(si);
            }
            Process.Start(BASE);
        }
        catch (Exception e) { MessageBox.Show("Không mở được trình duyệt: " + e.Message + "\nHãy mở " + BASE + " bằng trình duyệt bất kỳ.", "Ôn tập TCDN"); }
        return null;
    }

    // ===================== Máy chủ web =====================
    static void Serve(HttpListener http)
    {
        while (http.IsListening)
        {
            HttpListenerContext ctx;
            try { ctx = http.GetContext(); } catch { return; }
            ThreadPool.QueueUserWorkItem(delegate (object o) { Handle((HttpListenerContext)o); }, ctx);
        }
    }

    static void Handle(HttpListenerContext ctx)
    {
        HttpListenerRequest rq = ctx.Request; HttpListenerResponse rs = ctx.Response;
        try
        {
            string path = Uri.UnescapeDataString(rq.Url.AbsolutePath);
            string m = rq.HttpMethod.ToUpperInvariant();
            // Chặn trang web lạ gửi lệnh ghi/xóa vào máy chủ cục bộ
            string origin = rq.Headers["Origin"];
            if (m != "GET" && m != "HEAD" && origin != null && origin.TrimEnd('/') != BASE.TrimEnd('/') && origin.TrimEnd('/') != "http://127.0.0.1:" + PORT)
            { rs.StatusCode = 403; rs.Close(); return; }
            rs.AddHeader("Cache-Control", "no-cache");

            if (path == "/api/ping")
            {
                Json(rs, "{\"desktop\":true,\"version\":\"" + VERSION + "\",\"dataDir\":" + Q(dataDir) + ",\"myDir\":" + Q(myDir) + "}");
                return;
            }
            if (path == "/api/state")
            {
                if (m == "PUT")
                {
                    string body; using (StreamReader r = new StreamReader(rq.InputStream, Encoding.UTF8)) body = r.ReadToEnd();
                    if (body.Length > 0 && body[0] == '{')
                    {
                        Directory.CreateDirectory(dataDir);
                        string tmp = stateFile + ".tmp"; File.WriteAllText(tmp, body, new UTF8Encoding(false));
                        if (File.Exists(stateFile)) File.Replace(tmp, stateFile, null); else File.Move(tmp, stateFile);
                    }
                    rs.StatusCode = 204; rs.Close(); return;
                }
                Json(rs, File.Exists(stateFile) ? File.ReadAllText(stateFile, Encoding.UTF8) : "{}");
                return;
            }
            if (path == "/api/my") { MyApi(rq, rs, m); return; }
            if (path.StartsWith("/my/"))
            {
                string f = Safe(myDir, path.Substring(4));
                if (f == null || !File.Exists(f)) { NotFound(rs); return; }
                SendFile(rq, rs, f); return;
            }
            // File tĩnh của ứng dụng
            string rel = path.TrimStart('/');
            if (rel.Length == 0) rel = "index.html";
            string full = Safe(appDir, rel);
            if (full != null && Directory.Exists(full)) full = Path.Combine(full, "index.html");
            if (full == null || !File.Exists(full)) { NotFound(rs); return; }
            SendFile(rq, rs, full);
        }
        catch (Exception e)
        {
            try { rs.StatusCode = 500; byte[] b = Encoding.UTF8.GetBytes(e.Message); rs.OutputStream.Write(b, 0, b.Length); rs.Close(); } catch { }
        }
    }

    // Tài liệu của tôi: Documents\On tap TCDN\Tai lieu cua toi\<chương>\<tên file>
    static void MyApi(HttpListenerRequest rq, HttpListenerResponse rs, string m)
    {
        string scope = Clean(rq.QueryString["scope"] ?? "");
        if (m == "GET")
        {
            string dir = Safe(myDir, scope);
            StringBuilder sb = new StringBuilder("[");
            if (dir != null && scope.Length > 0 && Directory.Exists(dir))
            {
                List<FileInfo> files = new List<FileInfo>(new DirectoryInfo(dir).GetFiles());
                files.Sort(delegate (FileInfo a, FileInfo b) { return a.CreationTimeUtc.CompareTo(b.CreationTimeUtc); });
                foreach (FileInfo fi in files)
                {
                    string ext = fi.Extension.ToLowerInvariant();
                    if (ext != ".pdf" && ext != ".png" && ext != ".jpg" && ext != ".jpeg" && ext != ".gif" && ext != ".webp" && ext != ".heic") continue;
                    if (sb.Length > 1) sb.Append(',');
                    sb.Append("{\"path\":" + Q(scope + "/" + fi.Name) + ",\"name\":" + Q(fi.Name) + ",\"size\":" + fi.Length + "}");
                }
            }
            sb.Append(']'); Json(rs, sb.ToString()); return;
        }
        if (m == "PUT")
        {
            string name = Clean(rq.QueryString["name"] ?? "");
            string dir = Safe(myDir, scope);
            if (scope.Length == 0 || name.Length == 0 || dir == null) { rs.StatusCode = 400; rs.Close(); return; }
            Directory.CreateDirectory(dir);
            string target = Path.Combine(dir, name);
            string stem = Path.GetFileNameWithoutExtension(name), ext = Path.GetExtension(name);
            for (int i = 2; File.Exists(target); i++) target = Path.Combine(dir, stem + " (" + i + ")" + ext);
            using (FileStream fs = File.Create(target)) rq.InputStream.CopyTo(fs);
            rs.StatusCode = 201; rs.Close(); return;
        }
        string p = rq.QueryString["path"] ?? "";
        string f = Safe(myDir, p);
        if (f == null || !File.Exists(f)) { NotFound(rs); return; }
        if (m == "DELETE") { File.Delete(f); rs.StatusCode = 204; rs.Close(); return; }
        if (m == "PATCH")
        {
            string to = Clean(rq.QueryString["to"] ?? "");
            if (to.Length == 0) { rs.StatusCode = 400; rs.Close(); return; }
            if (Path.GetExtension(to).Length == 0) to += Path.GetExtension(f);
            string dest = Path.Combine(Path.GetDirectoryName(f), to);
            if (!File.Exists(dest)) File.Move(f, dest);
            rs.StatusCode = 204; rs.Close(); return;
        }
        rs.StatusCode = 405; rs.Close();
    }

    static string Clean(string s)
    {
        foreach (char c in Path.GetInvalidFileNameChars()) s = s.Replace(c, '-');
        s = s.Trim().Trim('.');
        return s;
    }

    // Ghép đường dẫn và bảo đảm không thoát ra khỏi thư mục gốc
    static string Safe(string root, string rel)
    {
        try
        {
            string r = Path.GetFullPath(root).TrimEnd('\\') + "\\";
            string full = Path.GetFullPath(Path.Combine(root, rel.Replace('/', '\\').TrimStart('\\')));
            if (!(full + "\\").StartsWith(r, StringComparison.OrdinalIgnoreCase) && !full.StartsWith(r, StringComparison.OrdinalIgnoreCase)) return null;
            return full;
        }
        catch { return null; }
    }

    static readonly Dictionary<string, string> MIME = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
        {".html","text/html; charset=utf-8"},{".htm","text/html; charset=utf-8"},{".js","text/javascript; charset=utf-8"},{".mjs","text/javascript; charset=utf-8"},
        {".css","text/css; charset=utf-8"},{".json","application/json; charset=utf-8"},{".webmanifest","application/manifest+json; charset=utf-8"},
        {".png","image/png"},{".jpg","image/jpeg"},{".jpeg","image/jpeg"},{".gif","image/gif"},{".webp","image/webp"},{".heic","image/heic"},{".svg","image/svg+xml"},{".ico","image/x-icon"},
        {".pdf","application/pdf"},{".txt","text/plain; charset=utf-8"},{".woff2","font/woff2"}
    };

    static void SendFile(HttpListenerRequest rq, HttpListenerResponse rs, string f)
    {
        string ct; if (!MIME.TryGetValue(Path.GetExtension(f), out ct)) ct = "application/octet-stream";
        rs.ContentType = ct;
        rs.AddHeader("Accept-Ranges", "bytes");
        using (FileStream fs = new FileStream(f, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
        {
            long len = fs.Length, start = 0, end = len - 1;
            string range = rq.Headers["Range"];
            if (range != null && range.StartsWith("bytes=") && len > 0)
            {
                string[] p = range.Substring(6).Split(',')[0].Split('-');
                long a, b;
                if (p[0].Length == 0 && long.TryParse(p[1], out b)) { start = Math.Max(0, len - b); }
                else if (long.TryParse(p[0], out a)) { start = a; if (p.Length > 1 && long.TryParse(p[1], out b)) end = Math.Min(b, len - 1); }
                if (start > end || start >= len) { rs.StatusCode = 416; rs.AddHeader("Content-Range", "bytes */" + len); rs.Close(); return; }
                rs.StatusCode = 206;
                rs.AddHeader("Content-Range", "bytes " + start + "-" + end + "/" + len);
            }
            rs.ContentLength64 = end - start + 1;
            if (rq.HttpMethod == "HEAD") { rs.Close(); return; }
            fs.Seek(start, SeekOrigin.Begin);
            byte[] buf = new byte[65536]; long left = end - start + 1;
            try
            {
                while (left > 0)
                {
                    int n = fs.Read(buf, 0, (int)Math.Min(buf.Length, left)); if (n <= 0) break;
                    rs.OutputStream.Write(buf, 0, n); left -= n;
                }
            }
            catch (HttpListenerException) { } // trình duyệt hủy giữa chừng
        }
        try { rs.Close(); } catch { }
    }

    static void Json(HttpListenerResponse rs, string s)
    {
        byte[] b = Encoding.UTF8.GetBytes(s);
        rs.ContentType = "application/json; charset=utf-8"; rs.ContentLength64 = b.Length;
        rs.OutputStream.Write(b, 0, b.Length); rs.Close();
    }

    static void NotFound(HttpListenerResponse rs) { rs.StatusCode = 404; rs.Close(); }

    static string Q(string s)
    {
        StringBuilder sb = new StringBuilder("\"");
        foreach (char c in s)
        {
            if (c == '"' || c == '\\') sb.Append('\\').Append(c);
            else if (c < 32) sb.Append("\\u").Append(((int)c).ToString("x4"));
            else sb.Append(c);
        }
        return sb.Append('"').ToString();
    }
}
