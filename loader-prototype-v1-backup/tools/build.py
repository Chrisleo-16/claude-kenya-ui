"""Inject the Kenya outline paths into tools/index.template.html -> index.html."""
import json, os, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
geo = sys.argv[1] if len(sys.argv) > 1 else "/tmp/ne50.geojson"
paths = json.loads(subprocess.check_output([sys.executable, os.path.join(here, "build-map.py"), geo]))
html = open(os.path.join(here, "index.template.html")).read()
mk = ((37.31 - 33.8) * 60, (5.6 + 0.15) * 60)   # Mount Kenya, 0.15 S 37.31 E
html = (html.replace("__MAIN__", paths[0]).replace("__ISLAND__", paths[1])
            .replace("__MKX__", "%.1f" % mk[0]).replace("__MKY__", "%.1f" % mk[1]))
open(os.path.join(here, "..", "index.html"), "w").write(html)
print("index.html", len(html.encode()), "bytes")
