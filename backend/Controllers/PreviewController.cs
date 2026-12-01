using System.IO;
using Microsoft.AspNetCore.Mvc;

namespace KsarApi.Controllers
{
    [ApiController]
    public class PreviewController : ControllerBase
    {
        [HttpGet("/preview")]
        public IActionResult Preview()
        {
            var candidates = new[] {
                Path.Combine(Directory.GetCurrentDirectory(), "backend", "wwwroot", "index.html"),
                Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "index.html"),
                Path.Combine(Directory.GetCurrentDirectory(), "..", "frontend", "public", "index.html")
            };

            foreach (var candidate in candidates)
            {
                if (System.IO.File.Exists(candidate))
                {
                    var bytes = System.IO.File.ReadAllBytes(candidate);
                    return File(bytes, "text/html");
                }
            }

            return NotFound("Preview file not found");
        }
    }
}
